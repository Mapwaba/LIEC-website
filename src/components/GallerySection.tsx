"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  GALLERY_PHOTOS,
  GALLERY_VIDEOS,
  type GalleryPhotoItem,
  type GalleryVideoItem,
} from "@/lib/galleryMedia";
import { getAssetPath } from "@/lib/assets";

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

interface GallerySectionProps {
  photos?: GalleryPhotoItem[];
  videos?: GalleryVideoItem[];
}

export default function GallerySection({
  photos = GALLERY_PHOTOS,
  videos = GALLERY_VIDEOS,
}: GallerySectionProps = {}) {
  const [activeCategory, setActiveCategory] = useState<"photos" | "videos">("photos");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Refs for 60fps zero-rerender spatial grid animation
  const stageRef = useRef<HTMLDivElement | null>(null);
  const trackRow1Ref = useRef<HTMLDivElement | null>(null);
  const trackRow2Ref = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const animState = useRef({
    offset1: 0,
    offset2: 0,
    velX: 0,
    isDragging: false,
    dragStartX: 0,
    dragLastX: 0,
    dragMoved: 0,
    hovering: false,
    pointerRatioX: 0,
    pointerRatioY: 0,
  });

  // Touch swipe state for lightbox
  const lightboxTouchStartX = useRef<number | null>(null);

  // Respect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Split photos into 2 balanced cinematic rows, duplicated for seamless infinite loop
  const splitIndex = Math.ceil(photos.length / 2);
  const row1Photos = photos.slice(0, splitIndex);
  const row2Photos = photos.slice(splitIndex);

  // Continuous GPU-accelerated infinite drift + drag inertia (zero React re-renders per frame)
  useEffect(() => {
    if (activeCategory !== "photos" || photos.length === 0) return;

    let rafId = 0;
    const tick = () => {
      const s = animState.current;
      const r1 = trackRow1Ref.current;
      const r2 = trackRow2Ref.current;

      if (r1 && r2) {
        const half1 = r1.scrollWidth / 2;
        const half2 = r2.scrollWidth / 2;

        if (!s.isDragging) {
          // Smooth inertia decay
          s.velX *= 0.93;
          if (Math.abs(s.velX) < 0.02) s.velX = 0;

          // Gentle ambient drift unless reduced-motion or lightbox open
          const drift = reducedMotion || lightboxIndex !== null ? 0 : s.hovering ? 0.18 : 0.45;
          s.offset1 -= drift - s.velX;
          s.offset2 += drift * 0.85 + s.velX * 0.85;
        }

        // Seamless infinite wrap
        if (half1 > 0) {
          if (s.offset1 <= -half1) s.offset1 += half1;
          if (s.offset1 > 0) s.offset1 -= half1;
        }
        if (half2 > 0) {
          if (s.offset2 <= -half2) s.offset2 += half2;
          if (s.offset2 > 0) s.offset2 -= half2;
        }

        const parallaxX = reducedMotion ? 0 : s.pointerRatioX * 14;
        const parallaxY = reducedMotion ? 0 : s.pointerRatioY * 8;

        r1.style.transform = `translate3d(${(s.offset1 + parallaxX).toFixed(2)}px, ${parallaxY.toFixed(2)}px, 0)`;
        r2.style.transform = `translate3d(${(s.offset2 - parallaxX * 0.8).toFixed(2)}px, ${(-parallaxY * 0.8).toFixed(2)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeCategory, reducedMotion, lightboxIndex]);

  // Pointer drag & parallax handlers on stage
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    const s = animState.current;
    s.isDragging = true;
    s.dragStartX = e.clientX;
    s.dragLastX = e.clientX;
    s.dragMoved = 0;
    s.velX = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = animState.current;
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect && rect.width > 0 && rect.height > 0) {
      s.pointerRatioX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      s.pointerRatioY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    }
    if (!s.isDragging) return;
    const dx = e.clientX - s.dragLastX;
    s.dragLastX = e.clientX;
    s.dragMoved += Math.abs(dx);
    s.offset1 += dx;
    s.offset2 += dx * 0.85;
    s.velX = dx * 0.65;
  };

  const handlePointerUp = () => {
    animState.current.isDragging = false;
  };

  // Lightbox navigation
  const openLightbox = useCallback((photoIndex: number) => {
    if (animState.current.dragMoved > 8) return;
    setLightboxIndex(photoIndex);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, []);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, []);

  // Keyboard navigation & focus management for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, goPrev, goNext]);

  const activePhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;
  const activeVideo = activeVideoIndex !== null ? videos[activeVideoIndex] : null;

  const goPrevVideo = useCallback(() => {
    setActiveVideoIndex((prev) =>
      prev === null ? null : (prev - 1 + videos.length) % videos.length
    );
  }, []);

  const goNextVideo = useCallback(() => {
    setActiveVideoIndex((prev) =>
      prev === null ? null : (prev + 1) % videos.length
    );
  }, []);

  // Keyboard navigation for full-screen video player modal
  useEffect(() => {
    if (activeVideoIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideoIndex(null);
      else if (e.key === "ArrowLeft") goPrevVideo();
      else if (e.key === "ArrowRight") goNextVideo();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeVideoIndex, goPrevVideo, goNextVideo]);

  return (
    <section
      id="galerie"
      aria-labelledby="galerie-liec-heading"
      className="w-full py-20 lg:py-28 bg-[#060e1c] text-surface scroll-mt-32 overflow-hidden relative"
    >
      {/* Subtle architectural top hairline */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-tertiary-fixed/35 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="h-px w-8 bg-tertiary-fixed/70" />
              <span className="font-label-md text-[11px] uppercase tracking-[0.22em] text-tertiary-fixed font-semibold">
                Archives visuelles
              </span>
            </div>
            <h2
              id="galerie-liec-heading"
              className="font-headline-lg text-3xl sm:text-4xl lg:text-[42px] text-surface font-bold tracking-tight leading-tight"
            >
              GALERIE LIEC
            </h2>
            <p className="mt-4 font-body-lg text-base sm:text-lg text-surface/75 leading-relaxed">
              « Découvrez en images les activités, les événements et les moments forts de LIEC. »
            </p>
          </div>

          {/* Category Switcher */}
          <div
            role="tablist"
            aria-label="Catégories de la Galerie LIEC"
            className="inline-flex p-1 rounded-full bg-white/5 border border-white/10 self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "photos"}
              onClick={() => setActiveCategory("photos")}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wider transition-all ${
                activeCategory === "photos"
                  ? "bg-tertiary-fixed text-primary-container shadow-sm"
                  : "text-surface/70 hover:text-surface"
              }`}
            >
              NOS PHOTOS ({pad2(photos.length)})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "videos"}
              onClick={() => setActiveCategory("videos")}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wider transition-all ${
                activeCategory === "videos"
                  ? "bg-tertiary-fixed text-primary-container shadow-sm"
                  : "text-surface/70 hover:text-surface"
              }`}
            >
              NOS VIDÉOS ({pad2(videos.length)})
            </button>
          </div>
        </div>
      </div>

      {/* NOS PHOTOS - Immersive Spatial Infinite Grid */}
      {activeCategory === "photos" && (
        <div role="tabpanel" aria-label="Nos photos">
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerEnter={() => {
              animState.current.hovering = true;
            }}
            onPointerLeave={() => {
              animState.current.hovering = false;
              animState.current.isDragging = false;
              animState.current.pointerRatioX = 0;
              animState.current.pointerRatioY = 0;
            }}
            className="relative w-full select-none cursor-grab active:cursor-grabbing py-4 space-y-6 lg:space-y-8 overflow-hidden"
            style={{ touchAction: "pan-y" }}
          >
            {/* Subtle edge vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#060e1c] to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#060e1c] to-transparent z-10"
            />

            {/* Row 1 */}
            <div
              ref={trackRow1Ref}
              className="flex items-center gap-5 sm:gap-7 will-change-transform w-max"
            >
              {[...row1Photos, ...row1Photos].map((photo, idx) => {
                const realIdx = idx % row1Photos.length;
                return (
                  <button
                    key={`r1-${photo.id}-${idx}`}
                    type="button"
                    onClick={() => openLightbox(realIdx)}
                    aria-label={`Ouvrir ${photo.alt} en plein écran`}
                    className="group relative shrink-0 w-[260px] sm:w-[340px] lg:w-[400px] bg-[#0b172a] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-tertiary-fixed transition-opacity duration-300 hover:opacity-100"
                  >
                    <img
                      src={getAssetPath(photo.src)}
                      alt={photo.alt}
                      loading="lazy"
                      draggable={false}
                      className="w-full h-auto max-h-[300px] sm:max-h-[360px] object-contain mx-auto block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#060e1c]/80 text-tertiary-fixed text-[11px] font-mono tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
                      {pad2(realIdx + 1)} / {pad2(photos.length)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Row 2 (opposite direction for spatial depth) */}
            <div
              ref={trackRow2Ref}
              className="flex items-center gap-5 sm:gap-7 will-change-transform w-max"
            >
              {[...row2Photos, ...row2Photos].map((photo, idx) => {
                const realIdx = splitIndex + (idx % row2Photos.length);
                return (
                  <button
                    key={`r2-${photo.id}-${idx}`}
                    type="button"
                    onClick={() => openLightbox(realIdx)}
                    aria-label={`Ouvrir ${photo.alt} en plein écran`}
                    className="group relative shrink-0 w-[260px] sm:w-[340px] lg:w-[400px] bg-[#0b172a] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-tertiary-fixed transition-opacity duration-300 hover:opacity-100"
                  >
                    <img
                      src={getAssetPath(photo.src)}
                      alt={photo.alt}
                      loading="lazy"
                      draggable={false}
                      className="w-full h-auto max-h-[300px] sm:max-h-[360px] object-contain mx-auto block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#060e1c]/80 text-tertiary-fixed text-[11px] font-mono tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
                      {pad2(realIdx + 1)} / {pad2(photos.length)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-surface/55">
            <span>Glissez pour explorer la galerie • Cliquez sur une photographie pour l’ouvrir en plein écran</span>
            <span className="font-mono tracking-widest text-tertiary-fixed/80">
              {pad2(photos.length)} PHOTOGRAPHIES AUTHENTIQUES
            </span>
          </div>
        </div>
      )}

      {/* NOS VIDÉOS - Wandergates-Inspired Cinematic Video Portfolio */}
      {activeCategory === "videos" && (
        <div role="tabpanel" aria-label="Nos vidéos" className="max-w-7xl mx-auto px-margin-mobile lg:px-margin">
          {videos.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                {videos.map((video, idx) => (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setActiveVideoIndex(idx)}
                    aria-label={`Lire ${video.title} en plein écran`}
                    className="group relative flex flex-col text-left bg-[#0b172a] border border-white/10 hover:border-tertiary-fixed/50 overflow-hidden transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-tertiary-fixed"
                  >
                    <div className="relative w-full aspect-[4/5] bg-[#040914] flex items-center justify-center overflow-hidden">
                      <video
                        src={`${getAssetPath(video.src)}#t=0.5`}
                        preload="metadata"
                        muted
                        playsInline
                        loop
                        onMouseEnter={(e) => {
                          if (!reducedMotion) e.currentTarget.play().catch(() => {});
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.pause();
                        }}
                        className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                      {/* Centered Play Overlay */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors"
                      >
                        <span className="w-14 h-14 rounded-full bg-[#060e1c]/80 border border-tertiary-fixed/60 text-tertiary-fixed flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <span className="material-symbols-outlined text-3xl ml-0.5">play_arrow</span>
                        </span>
                      </span>
                      {/* Top Index & Duration */}
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#060e1c]/80 text-tertiary-fixed text-[11px] font-mono tracking-widest">
                        {pad2(idx + 1)} / {pad2(videos.length)}
                      </span>
                      {video.duration && (
                        <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#060e1c]/85 text-surface/90 text-[11px] font-mono tracking-wider">
                          {video.duration}
                        </span>
                      )}
                    </div>
                    <div className="p-5 flex items-center justify-between gap-3 border-t border-white/10">
                      <span className="font-title-md text-sm sm:text-base font-bold text-surface tracking-wide">
                        {video.title}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.18em] text-tertiary-fixed font-semibold">
                        Regarder →
                      </span>
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-surface/55">
                <span>Survolez pour prévisualiser • Cliquez sur une vidéo pour l’ouvrir en plein écran</span>
                <span className="font-mono tracking-widest text-tertiary-fixed/80">
                  {pad2(videos.length)} VIDÉOS AUTHENTIQUES
                </span>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Présentation des programmes & accompagnement",
                  subtitle: "Vidéos officielles LIEC bientôt disponibles",
                },
                {
                  title: "Retours d’expérience & événements LIEC",
                  subtitle: "Vidéos officielles LIEC bientôt disponibles",
                },
              ].map((placeholder, idx) => (
                <div
                  key={idx}
                  className="border border-dashed border-white/15 bg-white/[0.03] p-10 flex flex-col items-center justify-center text-center min-h-[240px]"
                >
                  <div className="w-12 h-12 rounded-full bg-tertiary-fixed/10 text-tertiary-fixed flex items-center justify-center mb-4">
                    <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                      smart_display
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-surface">{placeholder.title}</h3>
                  <p className="mt-2 text-sm text-surface/65">{placeholder.subtitle}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* FULL-SCREEN IMMERSIVE IMAGE VIEWER / LIGHTBOX */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visionneuse - ${activePhoto.alt}`}
          className="fixed inset-0 z-[100] bg-[#040914]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
          onTouchStart={(e) => {
            lightboxTouchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (lightboxTouchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? lightboxTouchStartX.current;
            const delta = endX - lightboxTouchStartX.current;
            lightboxTouchStartX.current = null;
            if (delta > 45) goPrev();
            else if (delta < -45) goNext();
          }}
        >
          {/* Top Bar: Counter + Close */}
          <div className="flex items-center justify-between w-full max-w-6xl mx-auto">
            <span
              data-testid="lightbox-counter"
              className="font-mono text-xs sm:text-sm tracking-[0.2em] text-tertiary-fixed font-semibold"
            >
              {pad2(lightboxIndex + 1)} / {pad2(photos.length)}
            </span>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Fermer la visionneuse"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-surface text-xs font-bold tracking-wider transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-tertiary-fixed"
            >
              <span>FERMER</span>
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {/* Main Image Area */}
          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            {/* Previous Button (Desktop side) */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Photographie précédente"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-tertiary-fixed hover:text-primary-container text-surface transition-all absolute left-0 lg:left-4 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-tertiary-fixed"
            >
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                chevron_left
              </span>
            </button>

            <img
              key={activePhoto.id}
              src={getAssetPath(activePhoto.src)}
              alt={activePhoto.alt}
              className="max-h-[74vh] sm:max-h-[80vh] max-w-full sm:max-w-[82vw] w-auto h-auto object-contain select-none"
            />

            {/* Next Button (Desktop side) */}
            <button
              type="button"
              onClick={goNext}
              aria-label="Photographie suivante"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-tertiary-fixed hover:text-primary-container text-surface transition-all absolute right-0 lg:right-4 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-tertiary-fixed"
            >
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>

          {/* Mobile Controls Bar (unobstructive, below image) */}
          <div className="flex sm:hidden items-center justify-center gap-6 pb-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Photographie précédente"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/10 active:bg-tertiary-fixed active:text-primary-container text-surface text-xs font-bold tracking-wider"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                chevron_left
              </span>
              Précédente
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Photographie suivante"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/10 active:bg-tertiary-fixed active:text-primary-container text-surface text-xs font-bold tracking-wider"
            >
              Suivante
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </div>
      )}
      {/* FULL-SCREEN CINEMATIC VIDEO PLAYER MODAL */}
      {activeVideo && activeVideoIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Lecteur vidéo - ${activeVideo.title}`}
          className="fixed inset-0 z-[100] bg-[#040914]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveVideoIndex(null);
          }}
        >
          <div className="flex items-center justify-between w-full max-w-6xl mx-auto">
            <span className="font-mono text-xs sm:text-sm tracking-[0.2em] text-tertiary-fixed font-semibold">
              {pad2(activeVideoIndex + 1)} / {pad2(videos.length)} - {activeVideo.title}
            </span>
            <button
              type="button"
              onClick={() => setActiveVideoIndex(null)}
              aria-label="Fermer le lecteur vidéo"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-surface text-xs font-bold tracking-wider transition-colors"
            >
              <span>FERMER</span>
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            <button
              type="button"
              onClick={goPrevVideo}
              aria-label="Vidéo précédente"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-tertiary-fixed hover:text-primary-container text-surface transition-all absolute left-0 lg:left-4 z-10"
            >
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                chevron_left
              </span>
            </button>

            <video
              key={activeVideo.id}
              src={getAssetPath(activeVideo.src)}
              controls
              autoPlay
              playsInline
              className="max-h-[76vh] max-w-full sm:max-w-[82vw] w-auto h-auto object-contain bg-black"
            />

            <button
              type="button"
              onClick={goNextVideo}
              aria-label="Vidéo suivante"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-tertiary-fixed hover:text-primary-container text-surface transition-all absolute right-0 lg:right-4 z-10"
            >
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>

          <div className="flex sm:hidden items-center justify-center gap-6 pb-2">
            <button
              type="button"
              onClick={goPrevVideo}
              aria-label="Vidéo précédente"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/10 text-surface text-xs font-bold tracking-wider"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">chevron_left</span>
              Précédente
            </button>
            <button
              type="button"
              onClick={goNextVideo}
              aria-label="Vidéo suivante"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/10 text-surface text-xs font-bold tracking-wider"
            >
              Suivante
              <span className="material-symbols-outlined text-lg" aria-hidden="true">chevron_right</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
