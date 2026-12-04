"use client";

import React, { useEffect, useRef, useState } from "react";

interface StepItem {
  number: string;
  title: string;
  description: string;
  icon: string;
  badge?: string;
}

const LINE_1_STEPS: StepItem[] = [
  {
    number: "01",
    icon: "app_registration",
    title: "Inscription au programme",
    description: "Ouverture du dossier étudiant",
    badge: "Dossier initial",
  },
  {
    number: "02",
    icon: "payments",
    title: "Premier paiement & engagement",
    description: "Formalisation de l’engagement",
    badge: "Engagement validé",
  },
  {
    number: "03",
    icon: "school",
    title: "Préparation académique & entretiens",
    description: "Construire un projet d'étude solide",
    badge: "Méthodologie",
  },
  {
    number: "04",
    icon: "send",
    title: "Candidatures établissements français",
    description: "Rechercher une admission",
    badge: "Vœux soumis",
  },
  {
    number: "05",
    icon: "verified",
    title: "Confirmation de l’inscription",
    description: "Finaliser formalités établissement",
    badge: "Admission reçue",
  },
];

const LINE_2_STEPS: StepItem[] = [
  {
    number: "06",
    icon: "folder_shared",
    title: "Création dossier Campus France",
    description: "Préparer et soumettre le dossier",
    badge: "Études en France",
  },
  {
    number: "07",
    icon: "account_balance",
    title: "Financement et AVI",
    description: "Constituer justificatifs financiers",
    badge: "Garantie financière",
  },
  {
    number: "08",
    icon: "apartment",
    title: "Réservation logement étudiant",
    description: "Préparer justificatif d’hébergement",
    badge: "Attestation logement",
  },
  {
    number: "09",
    icon: "forum",
    title: "Entretien Campus France",
    description: "Présenter et défendre son projet",
    badge: "Entretien réussi",
  },
  {
    number: "10",
    icon: "checklist",
    title: "Vérification documents requis",
    description: "Préparer un dossier complet",
    badge: "Contrôle rigoureux",
  },
  {
    number: "11",
    icon: "flight_takeoff",
    title: "Entretien consulaire & Visa",
    description: "Finaliser la demande de visa étudiant",
    badge: "Visa en poche",
  },
];

export default function TimelineSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const phase1Ref = useRef<HTMLDivElement | null>(null);
  const phase2Ref = useRef<HTMLDivElement | null>(null);
  const phase1TrackRef = useRef<HTMLDivElement | null>(null);
  const phase2TrackRef = useRef<HTMLDivElement | null>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [phase1Visible, setPhase1Visible] = useState(true);
  const [phase2Visible, setPhase2Visible] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMqChange);

    if (mq.matches) {
      setHeaderVisible(true);
      setPhase1Visible(true);
      setPhase2Visible(true);
      return () => mq.removeEventListener("change", onMqChange);
    }

    // Progressive enhancement: only hide below-fold elements for entrance animation
    const isBelowFold = (el: Element | null) => {
      if (!el) return false;
      return el.getBoundingClientRect().top > window.innerHeight * 0.92;
    };

    if (isBelowFold(headerRef.current)) setHeaderVisible(false);
    if (isBelowFold(phase1Ref.current)) setPhase1Visible(false);
    if (isBelowFold(phase2Ref.current)) setPhase2Visible(false);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (entry.target === headerRef.current) setHeaderVisible(true);
          if (entry.target === phase1Ref.current) setPhase1Visible(true);
          if (entry.target === phase2Ref.current) setPhase2Visible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    if (headerRef.current) observer.observe(headerRef.current);
    if (phase1Ref.current) observer.observe(phase1Ref.current);
    if (phase2Ref.current) observer.observe(phase2Ref.current);

    // Moderate Wandergates-inspired scroll-linked counter-movement between Phase 1 & Phase 2 (20-30px target, desktop only, zero re-renders)
    let rafId = 0;
    const updateScrollParallax = () => {
      rafId = 0;
      if (window.innerWidth < 1024 || !sectionRef.current) {
        if (phase1TrackRef.current) phase1TrackRef.current.style.transform = "";
        if (phase2TrackRef.current) phase2TrackRef.current.style.transform = "";
        return;
      }
      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = Math.max(-1, Math.min(1, (vh * 0.5 - (rect.top + rect.height * 0.5)) / (vh * 0.85)));
      const shiftX1 = (progress * 26).toFixed(2);
      const shiftY1 = (-progress * 8).toFixed(2);
      const shiftX2 = (-progress * 26).toFixed(2);
      const shiftY2 = (progress * 8).toFixed(2);
      if (phase1TrackRef.current) {
        phase1TrackRef.current.style.transform = `translate3d(${shiftX1}px, ${shiftY1}px, 0)`;
      }
      if (phase2TrackRef.current) {
        phase2TrackRef.current.style.transform = `translate3d(${shiftX2}px, ${shiftY2}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScrollParallax);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    updateScrollParallax();

    return () => {
      mq.removeEventListener("change", onMqChange);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const renderCard = (step: StepItem, idx: number, isVisible: boolean) => {
    const xOffset = idx % 2 === 0 ? -22 : 22;
    const delayMs = idx * 105;

    return (
      <div
        key={step.number}
        data-timeline-card={step.number}
        style={
          reducedMotion
            ? undefined
            : {
                opacity: isVisible ? 1 : 0,
                transform: isVisible
                  ? "translate3d(0, 0, 0) scale(1)"
                  : `translate3d(${xOffset}px, 28px, 0) scale(0.95)`,
                transition:
                  "opacity 680ms cubic-bezier(0.22, 1, 0.36, 1), transform 680ms cubic-bezier(0.22, 1, 0.36, 1)",
                transitionDelay: isVisible ? `${delayMs}ms` : "0ms",
              }
        }
        className="shrink-0 w-[80vw] max-w-[295px] md:w-auto md:max-w-none snap-start flex"
      >
        <article className="group relative flex flex-col justify-between w-full p-4 sm:p-5 rounded-2xl bg-surface-container-low shadow-sm hover:shadow-[0_20px_40px_-12px_rgba(12,35,64,0.18)] md:hover:-translate-y-[6px] md:hover:scale-[1.02] border border-transparent hover:border-secondary/45 transition-all duration-300 ease-out">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-display-lg text-2xl lg:text-3xl text-secondary/30 group-hover:text-secondary group-hover:translate-x-0.5 font-black leading-none transition-all duration-300">
                {step.number}
              </span>
              <div className="h-9 w-9 rounded-full bg-surface-container-lowest shadow-sm flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-surface group-hover:scale-110 group-hover:-rotate-6 group-hover:-translate-y-0.5 transition-all duration-300">
                <span className="material-symbols-outlined notranslate text-lg" translate="no">
                  {step.icon}
                </span>
              </div>
            </div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-secondary mb-1">
              Étape {step.number}
            </div>
            <h3 className="font-headline-sm text-sm sm:text-base font-bold text-primary mb-1.5 leading-snug">
              {step.title}
            </h3>
            <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              {step.description}
            </p>
          </div>

          <div className="mt-3 pt-2.5 border-t border-surface-container-high/60 inline-flex items-center gap-1 font-label-sm text-[11px] text-secondary font-semibold">
            <span className="material-symbols-outlined notranslate text-xs" translate="no">
              check_circle
            </span>
            <span>{step.badge}</span>
          </div>
        </article>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="etudier-en-france"
      className="w-full bg-surface py-space-xl lg:py-24 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl"
        >
          <div className="max-w-2xl">
            <span
              style={
                reducedMotion
                  ? undefined
                  : {
                      opacity: headerVisible ? 1 : 0,
                      transform: headerVisible ? "translate3d(0,0,0)" : "translate3d(0,14px,0)",
                      transition: "opacity 500ms ease, transform 500ms cubic-bezier(0.22,1,0.36,1)",
                    }
              }
              className="inline-block font-label-md text-label-md uppercase tracking-wider text-secondary font-bold mb-space-xs"
            >
              Calendrier &amp; Jalons
            </span>
            <h2
              style={
                reducedMotion
                  ? undefined
                  : {
                      opacity: headerVisible ? 1 : 0,
                      transform: headerVisible ? "translate3d(0,0,0)" : "translate3d(0,18px,0)",
                      transition: "opacity 560ms ease 80ms, transform 560ms cubic-bezier(0.22,1,0.36,1) 80ms",
                    }
              }
              className="font-headline-xl text-headline-xl text-primary font-bold"
            >
              Ton parcours vers les études en France
            </h2>
            <p
              style={
                reducedMotion
                  ? undefined
                  : {
                      opacity: headerVisible ? 1 : 0,
                      transform: headerVisible ? "translate3d(0,0,0)" : "translate3d(0,16px,0)",
                      transition: "opacity 560ms ease 150ms, transform 560ms cubic-bezier(0.22,1,0.36,1) 150ms",
                    }
              }
              className="font-body-lg text-body-lg text-on-surface-variant mt-space-xs"
            >
              11 étapes claires et structurées pour concrétiser ton projet sans improvisation.
            </p>
          </div>
          <div
            style={
              reducedMotion
                ? undefined
                : {
                    opacity: headerVisible ? 1 : 0,
                    transform: headerVisible ? "translate3d(0,0,0)" : "translate3d(0,14px,0)",
                    transition: "opacity 560ms ease 220ms, transform 560ms cubic-bezier(0.22,1,0.36,1) 220ms",
                  }
            }
            className="mt-space-md md:mt-0 flex items-center gap-space-sm text-on-surface-variant font-label-md text-label-md"
          >
            <span className="material-symbols-outlined notranslate text-secondary" translate="no">
              schedule
            </span>
            <span>Anticipation recommandée : 8 à 10 mois</span>
          </div>
        </div>

        {/* Timeline Layout en 2 phases */}
        <div className="flex flex-col gap-8 lg:gap-10">
          {/* Ligne 1 : Étapes 01 à 05 */}
          <div ref={phase1Ref}>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-secondary"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  Ligne 1 • Phase Admissions &amp; Candidatures (Étapes 01 à 05)
                </span>
              </div>
              <span className="md:hidden text-[11px] font-semibold text-secondary">
                Glisser →
              </span>
            </div>
            <div
              ref={phase1TrackRef}
              className="flex md:grid md:grid-cols-3 xl:grid-cols-5 gap-3.5 md:gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 md:pb-0 -mx-margin-mobile px-margin-mobile md:mx-0 md:px-0 will-change-transform transition-transform duration-150 ease-out"
            >
              {LINE_1_STEPS.map((step, idx) => renderCard(step, idx, phase1Visible))}
            </div>
          </div>

          {/* Ligne 2 : Étapes 06 à 11 */}
          <div ref={phase2Ref}>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-secondary"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  Ligne 2 • Phase Campus France, Financement &amp; Visa (Étapes 06 à 11)
                </span>
              </div>
              <span className="md:hidden text-[11px] font-semibold text-secondary">
                Glisser →
              </span>
            </div>
            <div
              ref={phase2TrackRef}
              className="flex md:grid md:grid-cols-3 xl:grid-cols-6 gap-3.5 md:gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 md:pb-0 -mx-margin-mobile px-margin-mobile md:mx-0 md:px-0 will-change-transform transition-transform duration-150 ease-out"
            >
              {LINE_2_STEPS.map((step, idx) => renderCard(step, idx, phase2Visible))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
