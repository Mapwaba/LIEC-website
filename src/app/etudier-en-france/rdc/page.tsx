import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Header from "@/components/Header";
import CtaBannerSection from "@/components/CtaBannerSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Étudier en France depuis la RDC | LIEC Consulting",
  description:
    "Accompagnement structuré pour étudier en France depuis la République démocratique du Congo (Kinshasa, Lubumbashi, Goma) : orientation, Diplôme d'État, dossier Campus France, AVI et préparation visa.",
  alternates: {
    canonical: "https://www.liecconsulting.com/etudier-en-france/rdc",
  },
  openGraph: {
    title: "Étudier en France depuis la RDC | LIEC Consulting",
    description:
      "Préparez votre projet d'études supérieures en France depuis la RDC (Kinshasa, Lubumbashi, Goma) avec l'accompagnement indépendant de LIEC Consulting.",
    url: "https://www.liecconsulting.com/etudier-en-france/rdc",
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
      name: "République démocratique du Congo (RDC)",
      item: "https://www.liecconsulting.com/etudier-en-france/rdc",
    },
  ],
};

export default function EtudierEnFranceRdcPage() {
  const pillars = [
    {
      icon: "description",
      title: "Diplôme d'État & dossier académique",
      body: "Vérification et organisation de vos bulletins scolaires (5e et 6e des humanités), attestation de réussite ou Diplôme d'État (EXETAT), ainsi que vos relevés universitaires LMD si vous candidatez en Licence ou Master.",
    },
    {
      icon: "location_city",
      title: "Suivi depuis Kinshasa, Lubumbashi & Goma",
      body: "Accueil possible à notre bureau de Kinshasa (Gombe) et accompagnement structuré à distance pour les étudiants de Lubumbashi, Goma et des autres provinces de la RDC.",
    },
    {
      icon: "fact_check",
      title: "Procédure Études en France (RDC)",
      body: "Préparation rigoureuse de votre projet d'études, de vos vœux d'établissements et de votre entretien pédagogique dans le respect du calendrier officiel publié par Campus France RDC.",
    },
    {
      icon: "account_balance",
      title: "Financement, AVI & dossier consulaire",
      body: "Aide à la structuration des justificatifs financiers pour les familles congolaises (Attestation de Virement Irrévocable ou garant), réservation de logement et vérification finale avant rendez-vous visa.",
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
              <span className="text-primary font-bold">RDC</span>
            </nav>

            <span className="inline-block px-3.5 py-1.5 rounded-full bg-secondary/10 text-secondary font-label-sm text-xs font-bold uppercase tracking-wider">
              Priorité 1 • République démocratique du Congo
            </span>

            <h1 className="font-display-lg text-display-lg text-primary font-extrabold max-w-4xl leading-tight">
              Étudier en France depuis la <span className="text-secondary">RDC</span> (Kinshasa, Lubumbashi, Goma)
            </h1>

            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
              Vous préparez un projet d&apos;études supérieures en France depuis la République démocratique du Congo ? LIEC Consulting vous accompagne de l&apos;orientation académique à la préparation au départ : choix de filières, constitution du dossier de candidature, préparation à l&apos;entretien, justificatifs financiers (AVI) et logement étudiant.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/demarrer-mon-projet"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-tertiary-fixed text-primary font-label-lg font-bold shadow-sm hover:bg-tertiary-fixed-dim transition-colors"
              >
                <span>Démarrer mon projet depuis la RDC</span>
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
                Les étapes clés d&apos;un dossier depuis la RDC
              </h2>
              <p className="font-body-lg text-on-surface-variant">
                Une préparation anticipée de 8 à 10 mois permet d&apos;aborder chaque échéance avec sérénité et méthode.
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
                Sources officielles &amp; transparence
              </h2>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                LIEC Consulting est un cabinet indépendant de conseil en éducation internationale (bureau à Kinshasa : Bld du 30 Juin, arrêt Sabena / Réf Centre Elite, C/ Gombe, Bâtiment AIHOM, 6e niveau). LIEC n&apos;est affilié ni à Campus France, ni aux consulats, ni aux autorités françaises, et ne garantit ni l&apos;admission dans un établissement ni la délivrance d&apos;un visa étudiant.
              </p>
              <div className="flex flex-wrap gap-4 text-sm font-bold">
                <a
                  href="https://www.rdcongo.campusfrance.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary underline underline-offset-4 hover:opacity-80"
                >
                  Campus France RDC (site officiel)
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
              <Link href="/etudier-en-france/congo-brazzaville" className="text-secondary hover:opacity-80 transition-opacity">
                Voir aussi : Étudier en France depuis le Congo-Brazzaville →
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
