"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide progressive-enhancement scroll-reveal & stagger observer for `.liec-card` elements.
 * - Zero external dependencies; uses native IntersectionObserver + CSS transform/opacity.
 * - Respects `prefers-reduced-motion: reduce` (no hiding or entrance animation).
 * - Cards remain visible by default if JS does not run.
 */
export default function CardMotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = Array.from(document.querySelectorAll<HTMLElement>(".liec-card"));
    if (cards.length === 0) return;

    // Assign subtle sibling stagger (70ms step, capped at 280ms)
    const parentCounters = new WeakMap<Element, number>();
    cards.forEach((card) => {
      const parent = card.parentElement;
      const idx = parent ? parentCounters.get(parent) ?? 0 : 0;
      if (parent) parentCounters.set(parent, idx + 1);
      const delayMs = Math.min(idx * 70, 280);
      card.style.setProperty("--liec-card-delay", `${delayMs}ms`);

      const rect = card.getBoundingClientRect();
      const inInitialViewport = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
      if (inInitialViewport) {
        card.classList.add("liec-card-visible");
      } else {
        card.classList.add("liec-card-pending");
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.remove("liec-card-pending");
            el.classList.add("liec-card-visible");
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    cards.forEach((card) => {
      if (card.classList.contains("liec-card-pending")) {
        observer.observe(card);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
