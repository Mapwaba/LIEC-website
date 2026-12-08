import crypto from 'crypto';
import { getVercelOidcToken } from '@vercel/oidc';
import { NextRequest, NextResponse } from 'next/server';
import { sendNotificationEmail } from '@/lib/mailer';

const LIEC_HEAVN_URL = (
  process.env.LIEC_HEAVN_API_URL ||
  process.env.DASHBOARD_API_URL ||
  'https://workspace.liecconsulting.com'
).replace(/\/$/, '');

async function postToWorkspaceWithRetry(
  rawBody: string,
  secret: string
): Promise<{ ok: boolean; status: number; data: Record<string, any> }> {
  let lastError = 'Workspace unreachable';
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const ts = String(Math.floor(Date.now() / 1000));
      const signature = crypto
        .createHmac('sha256', secret)
        .update(`${ts}.${rawBody}`)
        .digest('hex');

      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'x-liec-intake-timestamp': ts,
        'x-liec-intake-signature': signature,
      };
      // Preview-to-Preview Vercel Trusted Sources (short-lived OIDC token; HMAC remains mandatory)
      if (process.env.VERCEL_ENV === 'preview') {
        try {
          const oidcToken = await getVercelOidcToken();
          if (oidcToken) {
            headers['x-vercel-trusted-oidc-idp-token'] = oidcToken;
          }
        } catch {
          // Safe fallback in local/non-OIDC environments; HMAC remains enforced
        }
      }
      const bypassSecret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET?.trim();
      if (bypassSecret && !headers['x-vercel-trusted-oidc-idp-token']) {
        headers['x-vercel-protection-bypass'] = bypassSecret;
      }

      const res = await fetch(`${LIEC_HEAVN_URL}/api/public-intake`, {
        method: 'POST',
        headers,
        body: rawBody,
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok) {
        return { ok: true, status: res.status, data };
      }
      // Do not retry 4xx validation/auth errors
      if (res.status >= 400 && res.status < 500) {
        return { ok: false, status: res.status, data };
      }
      lastError = data?.error || `HTTP ${res.status}`;
    } catch (err: any) {
      lastError = err?.message || 'Network error';
    }
    if (attempt === 1) {
      await new Promise((r) => setTimeout(r, 600));
    }
  }
  return { ok: false, status: 503, data: { error: lastError } };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const fullName = String(body.full_name || body.nom_complet || body.fullName || '').trim();
    const email = String(body.email || body.adresse_email || '').trim().toLowerCase();
    const phone = String(body.phone || body.telephone || '').trim();

    if (!fullName) {
      return NextResponse.json(
        { error: 'Le nom complet de l’étudiant est obligatoire.' },
        { status: 400 }
      );
    }
    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Une adresse e-mail valide est obligatoire.' },
        { status: 400 }
      );
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 8 || phoneDigits.length > 14) {
      return NextResponse.json(
        { error: 'Le numéro de téléphone / WhatsApp doit contenir entre 8 et 14 chiffres.' },
        { status: 400 }
      );
    }

    const parentPhone = String(body.parent_phone || body.telephone_parent || '').trim();
    if (parentPhone && parentPhone.replace(/\D/g, '').length > 14) {
      return NextResponse.json(
        { error: 'Le numéro de téléphone du parent ne peut pas dépasser 14 chiffres.' },
        { status: 400 }
      );
    }

    const secret = process.env.PUBLICLIEC_INTAKE_SECRET?.trim();
    if (!secret) {
      console.error('[PREPA ENROLLMENT] PUBLICLIEC_INTAKE_SECRET is not configured.');
      return NextResponse.json(
        { error: 'Service d’inscription temporairement indisponible. Veuillez réessayer ultérieurement.' },
        { status: 503 }
      );
    }

    const countryName =
      body.country_name ||
      (body.country && String(body.country).includes('Brazza') ? 'Congo-Brazzaville' : 'RDC');
    const program = String(
      body.program || body.ecole_partenaire || 'LIEC - France Prépa (2027–2028)'
    ).trim();

    // Deterministic idempotency key (per email + program + 10-minute bucket) prevents double-submit duplicates
    const tenMinBucket = Math.floor(Date.now() / (10 * 60 * 1000));
    const idempotencyKey =
      String(body.idempotency_key || '').trim() ||
      crypto
        .createHash('sha256')
        .update(`${email}|${program}|${tenMinBucket}`)
        .digest('hex')
        .slice(0, 48);

    const payload = {
      full_name: fullName,
      email,
      phone,
      country_name: countryName,
      city: String(body.city || body.ville_origine || '').trim(),
      destination: String(body.destination || 'Lyon (Exclusivement)').trim(),
      parent_full_name: String(body.parent_full_name || body.parent_name || '').trim(),
      parent_phone: parentPhone,
      graduation_year: String(body.graduation_year || body.annee_diplome || '').trim(),
      current_activity: String(body.current_activity || body.activite_actuelle || '').trim(),
      final_year_university: String(body.final_year_university || body.derniere_annee_univ || '').trim(),
      program,
      budget_range: String(body.budget_range || body.budget_annuel || 'Non renseigné').trim(),
      idempotency_key: idempotencyKey,
    };

    const rawBody = JSON.stringify(payload);
    const workspaceResult = await postToWorkspaceWithRetry(rawBody, secret);

    if (!workspaceResult.ok) {
      // Operational failure alert ONLY (no sensitive applicant PII exposed in routine emails)
      const alertRecipient = process.env.NOTIFICATION_EMAIL || 'bmapwabantoro@liecconsulting.com';
      await sendNotificationEmail({
        to: alertRecipient,
        subject: `[LIEC INTAKE FAILURE] Échec transmission candidature (${idempotencyKey.slice(0, 10)})`,
        text: `Échec de transmission vers LIEC Heav’n /api/public-intake.\nClé d'idempotence : ${idempotencyKey}\nStatut HTTP : ${workspaceResult.status}\nErreur : ${workspaceResult.data?.error || 'Inconnue'}\nAction requise : Vérifier la disponibilité du Workspace.`,
        html: `<p><strong>Alerte technique — Échec transmission Public Portal Intake</strong></p><p>Clé : <code>${idempotencyKey}</code> | Statut : <code>${workspaceResult.status}</code></p><p>Erreur : ${workspaceResult.data?.error || 'Inconnue'}</p>`,
      }).catch(() => {});

      return NextResponse.json(
        {
          error:
            workspaceResult.status === 400
              ? workspaceResult.data?.error || 'Données de candidature invalides.'
              : 'Impossible d’enregistrer votre candidature pour le moment. Veuillez réessayer dans quelques instants.',
        },
        { status: workspaceResult.status === 400 ? 400 : 503 }
      );
    }

    // Success: Workspace confirmed database persistence.
    // Per LIEC business policy, NO automatic applicant qualification email is sent on form submission.
    return NextResponse.json({
      success: true,
      ok: true,
      ref: workspaceResult.data.ref,
      duplicate: Boolean(workspaceResult.data.duplicate),
    });
  } catch (err: any) {
    console.error('[PREPA ENROLLMENT] Unexpected error:', err?.message || err);
    return NextResponse.json(
      { error: 'Une erreur interne est survenue. Veuillez réessayer.' },
      { status: 500 }
    );
  }
}
