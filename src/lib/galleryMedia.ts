export interface GalleryPhotoItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  date?: string;
}

export interface GalleryVideoItem {
  id: string;
  title: string;
  description?: string;
  duration?: string;
  /** Direct MP4/WebM path (e.g. "/gallery/videos/clip.mp4") OR embed URL (YouTube/Vimeo) */
  src: string;
  type: "upload" | "embed";
  date?: string;
}

/**
 * GALERIE LIEC - Gestion des médias authentiques
 * Les 10 photographies originales sont conservées sans modification dans `public/gallery/photos/`.
 * Les vidéos seront ajoutées lors d'une phase ultérieure.
 */
export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: "liec-photo-01",
    src: encodeURI("/gallery/photos/LIEC Départ étuduante et moment fort en famille.jpeg"),
    alt: "Galerie LIEC - Photographie 1",
  },
  {
    id: "liec-photo-02",
    src: encodeURI("/gallery/photos/LIEC Arrivée étudiante à lyon Ruth.jpeg"),
    alt: "Galerie LIEC - Photographie 2",
  },
  {
    id: "liec-photo-03",
    src: encodeURI("/gallery/photos/LIEC Arrivée et accueil étudiante à lyon Ruth 1.jpeg"),
    alt: "Galerie LIEC - Photographie 3",
  },
  {
    id: "liec-photo-04",
    src: encodeURI("/gallery/photos/LIEC Arrivée étudiante à lyon Therese .jpeg"),
    alt: "Galerie LIEC - Photographie 4",
  },
  {
    id: "liec-photo-05",
    src: encodeURI("/gallery/photos/LIEC Arrivée étudiant à lyon Manasse.jpeg"),
    alt: "Galerie LIEC - Photographie 5",
  },
  {
    id: "liec-photo-06",
    src: encodeURI("/gallery/photos/LIEC Départ étuduante et moment fort en famille Manasse.jpeg"),
    alt: "Galerie LIEC - Photographie 6",
  },
  {
    id: "liec-photo-07",
    src: encodeURI("/gallery/photos/LIEC embarquement étuduant et moment fort de sollitude.jpeg"),
    alt: "Galerie LIEC - Photographie 7",
  },
  {
    id: "liec-photo-08",
    src: encodeURI("/gallery/photos/LIEC Arrivée étuduant à Lyon Jovani.jpeg"),
    alt: "Galerie LIEC - Photographie 8",
  },
  {
    id: "liec-photo-09",
    src: encodeURI("/gallery/photos/LIEC Événements & moments forts promotion 2025-2026.jpeg"),
    alt: "Galerie LIEC - Photographie 9",
  },
  {
    id: "liec-photo-10",
    src: encodeURI("/gallery/photos/LIEC embarquement étuduant et moment fort de sollitude Jovani 2.jpeg"),
    alt: "Galerie LIEC - Photographie 10",
  },
];

export const GALLERY_VIDEOS: GalleryVideoItem[] = [
  {
    id: "liec-video-01",
    title: "Vidéo LIEC 01",
    duration: "00:04",
    src: encodeURI("/gallery/videos/LIEC Départ étudiant Manasse.mp4"),
    type: "upload",
  },
  {
    id: "liec-video-02",
    title: "Vidéo LIEC 02",
    duration: "00:16",
    src: encodeURI("/gallery/videos/LIEC Départ étudiante moment fort de séparation Therese.mp4"),
    type: "upload",
  },
  {
    id: "liec-video-03",
    title: "Vidéo LIEC 03",
    duration: "00:12",
    src: encodeURI("/gallery/videos/LIEC Accueil étudiante Ruth.mp4"),
    type: "upload",
  },
];
