import type { Metadata } from "next";
import Header from "@/components/Header";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";
import { getDynamicGalleryMedia } from "@/lib/galleryLoader";

export const metadata: Metadata = {
  title: "Galerie LIEC — Photos & Vidéos | LIEC Consulting",
  description:
    "Découvrez en images et en vidéos les activités, les événements et les moments forts de LIEC.",
};

export default function GaleriePage() {
  const { photos, videos } = getDynamicGalleryMedia();

  return (
    <>
      <Header />
      <main className="w-full pt-[116px] sm:pt-[120px] bg-[#060e1c] min-h-screen">
        <GallerySection photos={photos} videos={videos} />
      </main>
      <Footer />
    </>
  );
}
