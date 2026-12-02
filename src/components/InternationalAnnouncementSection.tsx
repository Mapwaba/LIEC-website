import React from "react";

export default function InternationalAnnouncementSection() {
  return (
    <section
      id="nouvelle-opportunite-internationale"
      aria-labelledby="international-announcement-heading"
      className="w-full py-space-xl lg:py-20 bg-primary-container text-surface relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-secondary/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-tertiary-fixed/15 blur-3xl"
      />

      <div className="relative max-w-5xl mx-auto px-margin-mobile lg:px-margin">
        <div className="rounded-3xl bg-primary/50 border border-tertiary-fixed/30 p-8 sm:p-10 lg:p-12 shadow-xl text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-tertiary-fixed/15 text-tertiary-fixed border border-tertiary-fixed/30 font-label-md text-xs uppercase tracking-widest font-bold mb-6">
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              public
            </span>
            Annonce officielle
          </span>

          <h2
            id="international-announcement-heading"
            className="font-headline-lg text-2xl sm:text-3xl lg:text-4xl text-surface font-extrabold tracking-tight leading-tight"
          >
            UNE NOUVELLE OPPORTUNITÉ D’ÉTUDES À L’INTERNATIONAL SE PRÉPARE !
          </h2>

          <div className="mt-6 max-w-3xl mx-auto space-y-4 font-body-lg text-base sm:text-lg text-surface-variant leading-relaxed">
            <p className="text-surface font-medium">
              Vous souhaitez poursuivre vos études supérieures entièrement en anglais ?
            </p>
            <p>
              LIEC prépare une nouvelle opportunité internationale destinée aux étudiants
              intéressés par des formations dispensées exclusivement en anglais.
            </p>
            <p className="text-tertiary-fixed font-bold text-lg sm:text-xl pt-2">
              Une nouvelle destination. De nouvelles perspectives. De nouvelles opportunités.
            </p>
            <p>
              Restez connectés ! Plus d’informations très prochainement.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-surface/15">
            <p className="font-title-md text-base sm:text-lg font-extrabold text-secondary-fixed tracking-wide">
              LIEC — Construisons ensemble votre avenir.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
