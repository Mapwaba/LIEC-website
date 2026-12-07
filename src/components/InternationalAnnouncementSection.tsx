import React from "react";

export default function InternationalAnnouncementSection() {
  return (
    <section
      id="nouvelle-opportunite-internationale"
      aria-labelledby="international-announcement-heading"
      className="w-full py-16 lg:py-24 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin">
        <div className="liec-card relative overflow-hidden rounded-[28px] bg-primary-container text-surface border border-tertiary-fixed/25 shadow-[0_24px_60px_rgba(12,35,64,0.16)]">
          {/* Subtle top gold hairline accent */}
          <div aria-hidden="true" className="h-1 w-full bg-gradient-to-r from-secondary via-tertiary-fixed to-secondary" />

          <div className="px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="max-w-3xl mx-auto text-center">
              {/* Small introductory label */}
              <div className="inline-flex items-center gap-3 mb-6">
                <span aria-hidden="true" className="h-px w-8 bg-tertiary-fixed/70" />
                <span className="font-label-md text-[11px] sm:text-xs uppercase tracking-[0.22em] text-tertiary-fixed font-semibold">
                  OPPORTUNITÉ INTERNATIONALE
                </span>
                <span aria-hidden="true" className="h-px w-8 bg-tertiary-fixed/70" />
              </div>

              {/* Main headline */}
              <h2
                id="international-announcement-heading"
                className="font-headline-lg text-2xl sm:text-3xl lg:text-[38px] text-surface font-bold tracking-tight leading-[1.22]"
              >
                UNE NOUVELLE OPPORTUNITÉ D’ÉTUDES À L’INTERNATIONAL SE PRÉPARE !
              </h2>

              {/* Supporting statement */}
              <p className="mt-7 font-title-md text-lg sm:text-xl text-secondary-fixed font-medium leading-relaxed">
                Vous souhaitez poursuivre vos études supérieures entièrement en anglais ?
              </p>

              {/* Main explanatory paragraph */}
              <p className="mt-5 max-w-2xl mx-auto font-body-lg text-base sm:text-[17px] text-surface/85 leading-[1.75]">
                LIEC prépare une nouvelle opportunité internationale destinée aux étudiants
                intéressés par des formations dispensées exclusivement en anglais.
              </p>

              {/* Subtle editorial divider */}
              <div aria-hidden="true" className="my-8 mx-auto h-px w-20 bg-tertiary-fixed/40" />

              {/* Emphasised closing statement */}
              <p className="font-title-lg text-lg sm:text-[21px] text-tertiary-fixed font-semibold tracking-tight leading-snug">
                Une nouvelle destination. De nouvelles perspectives. De nouvelles opportunités.
              </p>

              {/* Final message */}
              <p className="mt-4 font-body-md text-sm sm:text-base text-surface/80">
                Restez connectés ! Plus d’informations très prochainement.
              </p>

              {/* Brand signature */}
              <div className="mt-9 pt-6 border-t border-surface/10">
                <p className="font-label-lg text-xs sm:text-sm uppercase tracking-[0.16em] text-surface font-semibold">
                  LIEC - Construisons ensemble votre avenir.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
