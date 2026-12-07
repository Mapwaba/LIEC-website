import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Header from "@/components/Header";
import CtaBannerSection from "@/components/CtaBannerSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Étudier en France depuis le Congo-Brazzaville | LIEC Consulting",
  description:
    "Accompagnement structuré pour étudier en France depuis la République du Congo (Brazzaville, Pointe-Noire) : Baccalauréat congolais, candidatures, Campus France, financement AVI et préparation au départ.",
  alternates: {
    canonical: "https://www.liecconsulting.com/etudier-en-france/congo-brazzaville",
  },
  openGraph: {
    title: "Étudier en France depuis le Congo-Brazzaville | LIEC Consulting",
    description:
      "Préparez votre projet d'études supérieures en France depuis Brazzaville ou Pointe-Noire avec l'accompagnement indépendant de LIEC Consulting.",
    url: "https://www.liecconsulting.com/etudier-en-france/congo-brazzaville",
    type: "website",
    locale: "fr_FR",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Accueil",
      item: "https://www.liecconsulting.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Étudier en France",
      item: "https://www.liecconsulting.com/etudier-en-france",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "République du Congo (Congo-Brazzaville)",
      item: "https://www.liecconsulting.com/etudier-en-france/congo-brazzaville",
    },
  ],
};

export default function EtudierEnFranceCongoBrazzavillePage() {
  const pillars = [
    {
      icon: "school",
      title: "Baccalauréat congolais & parcours LMD",
      body: "Analyse de vos bulletins de lycée, attestation ou diplôme du Baccalauréat congolais, et relevés universitaires LMD afin d'identifier des formations françaises cohérentes avec votre profil.",
    },
    {
      icon: "public",
      title: "Accompagnement depuis Brazzaville & Pointe-Noire",
      body: "Suivi personnalisé à distance pour les étudiants et familles de Brazzaville, Pointe-Noire et de l'ensemble de la République du Congo, avec points d'avancement réguliers.",
    },
    {
      icon: "assignment_turned_in",
      title: "Candidatures & procédure Études en France",
      body: "Structuration de votre projet d'études, rédaction soignée de vos motivations et entraînement à l'entretien pédagogique selon les exigences officielles de Campus France Congo.",
    },
    {
      icon: "verified_user",
      title: "Dossier financier (AVI), logement & visa",
      body: "Organisation des justificatifs de ressources (AVI ou garant), préparation de l'attestation d'hébergement et vérification complète du dossier avant votre démarche consulaire.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Header />
      <main className="w-full pt-[116px] sm:pt-[120px] bg-surface min-h-screen">
        {/* HERO */}
        <section className="w-full py-space-xl lg:py-24 border-b border-surface-container">
          <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin space-y-6">
            <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-on-surface-variant">
              <Link href="/" className="hover:text-secondary transition-colors">Accueil</Link>
              <span>/</span>
              <Link href="/etudier-en-france" className="hover:text-secondary transition-colors">Étudier en France</Link>
              <span>/</span>
              <span className="text-primary font-bold">Congo-Brazzaville</span>
            </nav>

            <span className="inline-block px-3.5 py-1.5 rounded-full bg-secondary/10 text-secondary font-label-sm text-xs font-bold uppercase tracking-wider">
              Priorité 2 • République du Congo
            </span>

            <h1 className="font-display-lg text-display-lg text-primary font-extrabold max-w-4xl leading-tight">
              Étudier en France depuis le <span className="text-secondary">Congo-Brazzaville</span> (Brazzaville, Pointe-Noire)
            </h1>

            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
              Vous êtes étudiant en République du Congo et souhaitez poursuivre vos études supérieures en France ? LIEC Consulting vous accompagne étape par étape : orientation académique, candidatures, préparation de votre dossier administratif, justificatifs financiers et préparation au départ.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/demarrer-mon-projet"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-tertiary-fixed text-primary font-label-lg font-bold shadow-sm hover:bg-tertiary-fixed-dim transition-colors"
              >
                <span>Démarrer mon projet depuis le Congo</span>
                <span className="material-symbols-outlined notranslate text-lg" translate="no">arrow_forward</span>
              </Link>
              <Link
                href="/nos-services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-primary/20 bg-surface text-primary font-label-lg font-bold hover:border-secondary transition-colors"
              >
                <span>Découvrir nos services</span>
              </Link>
            </div>
          </div>
        </section>

        {/* PILLARS */}
        <section className="w-full py-space-xl lg:py-20 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin space-y-10">
            <div className="max-w-3xl space-y-2">
              <h2 className="font-headline-xl text-headline-xl text-primary font-bold">
                Préparer votre projet depuis Brazzaville ou Pointe-Noire
              </h2>
              <p className="font-body-lg text-on-surface-variant">
                Un calendrier structuré 8 à 10 mois avant la rentrée vous aide à réunir chaque pièce dans les délais.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pillars.map((item) => (
                <article
                  key={item.title}
                  className="liec-card rounded-2xl bg-surface p-6 border border-surface-container space-y-3"
                >
                  <div className="h-10 w-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined notranslate text-xl" translate="no">{item.icon}</span>
                  </div>
                  <h3 className="font-headline-sm text-lg font-bold text-primary">{item.title}</h3>
                  <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* OFFICIAL SOURCES & INDEPENDENT DISCLAIMER */}
        <section className="w-full py-space-xl lg:py-16 bg-surface border-t border-surface-container">
          <div className="max-w-5xl mx-auto px-margin-mobile lg:px-margin space-y-6">
            <div className="rounded-2xl border border-surface-container bg-surface-container-low p-6 sm:p-8 space-y-4">
              <h2 className="font-headline-sm text-lg font-bold text-primary">
                Sources officielles &amp; indépendance
              </h2>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                LIEC Consulting est un cabinet privé indépendant. Nous ne sommes affiliés ni à Campus France, ni aux autorités consulaires françaises, et nous ne garantissons ni l&apos;admission dans un établissement ni l&apos;obtention d&apos;un visa étudiant. Pour les règles officielles à jour, consultez toujours les portails institutionnels ci-dessous.
              </p>
              <div className="flex flex-wrap gap-4 text-sm font-bold">
                <a
                  href="https://www.congo.campusfrance.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary underline underline-offset-4 hover:opacity-80"
                >
                  Campus France Congo (site officiel)
                </a>
                <a
                  href="https://france-visas.gouv.fr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary underline underline-offset-4 hover:opacity-80"
                >
                  France-Visas (portail officiel)
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-sm font-bold">
              <Link href="/etudier-en-france" className="text-primary hover:text-secondary transition-colors">
                ← Retour au guide Afrique → France
              </Link>
              <Link href="/etudier-en-france/rdc" className="text-secondary hover:opacity-80 transition-opacity">
                Voir aussi : Étudier en France depuis la RDC →
              </Link>
            </div>
          </div>
        </section>

        <CtaBannerSection />
      </main>
      <Footer />
    </>
  );
}
