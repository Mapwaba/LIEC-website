"use client";

import React, { useState } from "react";
import { GALLERY_PHOTOS, GALLERY_VIDEOS } from "@/lib/galleryMedia";
import { getAssetPath } from "@/lib/assets";

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<"photos" | "videos">("photos");

  return (
    <section
      id="galerie"
      aria-labelledby="galerie-liec-heading"
      className="w-full py-space-xl lg:py-24 bg-surface scroll-mt-32"
    >
      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/10 text-secondary font-label-md text-label-md uppercase tracking-wider font-bold mb-space-sm">
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                photo_library
              </span>
              Médiathèque officielle
            </span>
            <h2
              id="galerie-liec-heading"
              className="font-headline-lg text-headline-md sm:text-headline-lg text-primary-container font-extrabold tracking-tight"
            >
              GALERIE LIEC
            </h2>
            <p className="mt-space-sm font-body-lg text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed">
              « Découvrez en images les activités, les événements et les moments forts de LIEC. »
            </p>
          </div>

          {/* Category Switcher */}
          <div
            role="tablist"
            aria-label="Catégories de la Galerie LIEC"
            className="inline-flex p-1.5 rounded-full bg-surface-container border border-primary-container/10 self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "photos"}
              onClick={() => setActiveCategory("photos")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                activeCategory === "photos"
                  ? "bg-primary-container text-surface shadow-sm"
                  : "text-primary-container/75 hover:text-primary-container"
              }`}
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                image
              </span>
              NOS PHOTOS
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "videos"}
              onClick={() => setActiveCategory("videos")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                activeCategory === "videos"
                  ? "bg-primary-container text-surface shadow-sm"
                  : "text-primary-container/75 hover:text-primary-container"
              }`}
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                videocam
              </span>
              NOS VIDÉOS
            </button>
          </div>
        </div>

        {/* NOS PHOTOS */}
        {activeCategory === "photos" && (
          <div role="tabpanel" aria-label="Nos photos">
            {GALLERY_PHOTOS.length > 0 ? (
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                {GALLERY_PHOTOS.map((photo) => (
                  <figure
                    key={photo.id}
                    className="break-inside-avoid overflow-hidden rounded-2xl bg-white border border-primary-container/10 shadow-sm"
                  >
                    <div className="w-full bg-surface-container-low">
                      <img
                        src={getAssetPath(photo.src)}
                        alt={photo.alt}
                        loading="lazy"
                        className="w-full h-auto block"
                      />
                    </div>
                    {(photo.caption || photo.date) && (
                      <figcaption className="p-4">
                        {photo.caption && (
                          <p className="font-body-md text-body-md text-primary-container font-semibold">
                            {photo.caption}
                          </p>
                        )}
                        {photo.date && (
                          <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                            {photo.date}
                          </p>
                        )}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
                {[
                  {
                    title: "Séances d’orientation & ateliers",
                    subtitle: "Photos authentiques LIEC bientôt disponibles",
                  },
                  {
                    title: "Rencontres avec les étudiants & familles",
                    subtitle: "Photos authentiques LIEC bientôt disponibles",
                  },
                  {
                    title: "Événements & moments forts LIEC",
                    subtitle: "Photos authentiques LIEC bientôt disponibles",
                  },
                ].map((placeholder, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border-2 border-dashed border-primary-container/20 bg-white/80 p-8 flex flex-col items-center justify-center text-center min-h-[240px]"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-primary-container/5 text-secondary flex items-center justify-center mb-4">
                      <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                        add_a_photo
                      </span>
                    </div>
                    <h3 className="font-title-md text-base font-bold text-primary-container">
                      {placeholder.title}
                    </h3>
                    <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">
                      {placeholder.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* NOS VIDÉOS */}
        {activeCategory === "videos" && (
          <div role="tabpanel" aria-label="Nos vidéos">
            {GALLERY_VIDEOS.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                {GALLERY_VIDEOS.map((video) => (
                  <article
                    key={video.id}
                    className="overflow-hidden rounded-2xl bg-white border border-primary-container/10 shadow-sm"
                  >
                    <div className="aspect-video w-full bg-primary-container">
                      {video.type === "upload" ? (
                        <video
                          controls
                          preload="metadata"
                          className="w-full h-full object-cover"
                          src={getAssetPath(video.src)}
                        />
                      ) : (
                        <iframe
                          src={video.src}
                          title={video.title}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-title-md text-base font-bold text-primary-container">
                        {video.title}
                      </h3>
                      <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                        {video.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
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
                    className="rounded-2xl border-2 border-dashed border-primary-container/20 bg-white/80 p-10 flex flex-col items-center justify-center text-center min-h-[240px]"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center mb-4">
                      <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                        smart_display
                      </span>
                    </div>
                    <h3 className="font-title-md text-base font-bold text-primary-container">
                      {placeholder.title}
                    </h3>
                    <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">
                      {placeholder.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
