export interface GalleryPhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  date?: string;
}

export interface GalleryVideoItem {
  id: string;
  title: string;
  description: string;
  /** Direct MP4/WebM path (e.g. "/gallery/videos/clip.mp4") OR embed URL (YouTube/Vimeo) */
  src: string;
  type: "upload" | "embed";
  date?: string;
}

/**
 * GALERIE LIEC — Gestion des médias authentiques
 * Pour ajouter des photos : déposez les fichiers dans `public/gallery/photos/` puis ajoutez une entrée ci-dessous.
 * Pour ajouter des vidéos : déposez un fichier MP4 dans `public/gallery/videos/` (type: "upload")
 * ou renseignez une URL d'intégration YouTube/Vimeo (type: "embed").
 */
export const GALLERY_PHOTOS: GalleryPhotoItem[] = [];

export const GALLERY_VIDEOS: GalleryVideoItem[] = [];
