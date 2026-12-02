import Header from "@/components/Header";
import VisaSuccessBanner from "@/components/VisaSuccessBanner";
import HeroSection from "@/components/HeroSection";
import InternationalAnnouncementSection from "@/components/InternationalAnnouncementSection";
import FeaturesSection from "@/components/FeaturesSection";
import TimelineSection from "@/components/TimelineSection";
import PrepaSection from "@/components/PrepaSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import GallerySection from "@/components/GallerySection";
import FaqSection from "@/components/FaqSection";
import CtaBannerSection from "@/components/CtaBannerSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="w-full pt-[116px] sm:pt-[120px] bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          <VisaSuccessBanner />
          <HeroSection />
          <InternationalAnnouncementSection />
          <FeaturesSection />
          <TimelineSection />
          <PrepaSection />
          <TestimonialsSection />
          <GallerySection />
          <FaqSection />
          <CtaBannerSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
