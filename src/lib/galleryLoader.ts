import fs from "fs";
import path from "path";
import {
  GALLERY_PHOTOS,
  GALLERY_VIDEOS,
  type GalleryPhotoItem,
  type GalleryVideoItem,
} from "./galleryMedia";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const VIDEO_EXTENSIONS = new Set([".mp4", ".webm", ".mov"]);

/**
 * Dynamically discovers all photo and video files in `public/gallery/photos/`
 * and `public/gallery/videos/` at build time, preserving the curated metadata
 * of existing entries while automatically including any newly uploaded files.
 */
export function getDynamicGalleryMedia(): {
  photos: GalleryPhotoItem[];
  videos: GalleryVideoItem[];
} {
  const photosDir = path.join(process.cwd(), "public", "gallery", "photos");
  const videosDir = path.join(process.cwd(), "public", "gallery", "videos");

  const photos: GalleryPhotoItem[] = [...GALLERY_PHOTOS];
  const knownPhotoSrcs = new Set(photos.map((p) => p.src));

  if (fs.existsSync(photosDir)) {
    const files = fs
      .readdirSync(photosDir)
      .filter((f) => IMAGE_EXTENSIONS.has(path.extname(f).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, "fr"));

    for (const file of files) {
      const encoded = encodeURI(`/gallery/photos/${file}`);
      if (knownPhotoSrcs.has(encoded)) continue;
      knownPhotoSrcs.add(encoded);
      const nextNum = photos.length + 1;
      photos.push({
        id: `liec-photo-${String(nextNum).padStart(2, "0")}`,
        src: encoded,
        alt: `Galerie LIEC - ${path.parse(file).name}`,
      });
    }
  }

  const videos: GalleryVideoItem[] = [...GALLERY_VIDEOS];
  const knownVideoSrcs = new Set(videos.map((v) => v.src));

  if (fs.existsSync(videosDir)) {
    const files = fs
      .readdirSync(videosDir)
      .filter((f) => VIDEO_EXTENSIONS.has(path.extname(f).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, "fr"));

    for (const file of files) {
      const encoded = encodeURI(`/gallery/videos/${file}`);
      if (knownVideoSrcs.has(encoded)) continue;
      knownVideoSrcs.add(encoded);
      const nextNum = videos.length + 1;
      videos.push({
        id: `liec-video-${String(nextNum).padStart(2, "0")}`,
        title: `Vidéo LIEC ${String(nextNum).padStart(2, "0")}`,
        src: encoded,
        type: "upload",
      });
    }
  }

  return { photos, videos };
}
