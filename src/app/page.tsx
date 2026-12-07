import type { Metadata } from "next";
import Header from "@/components/Header";
import VisaSuccessBanner from "@/components/VisaSuccessBanner";
import HeroSection from "@/components/HeroSection";
import InternationalAnnouncementSection from "@/components/InternationalAnnouncementSection";
import FeaturesSection from "@/components/FeaturesSection";
import TimelineSection from "@/components/TimelineSection";
import PrepaSection from "@/components/PrepaSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import CtaBannerSection from "@/components/CtaBannerSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "LIEC Consulting — Accompagnement Études en France depuis l'Afrique",
  description:
    "Cabinet indépendant basé à Lyon accompagnant les étudiants africains (RDC, Congo-Brazzaville et autres pays africains) dans leur projet d'études supérieures en France.",
  alternates: {
    canonical: "https://www.liecconsulting.com/",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LIEC — Lyon International Education Consulting",
  alternateName: "LIEC Consulting",
  url: "https://www.liecconsulting.com",
  logo: "https://www.liecconsulting.com/logo_LIEC%20(1).png",
  description:
    "Cabinet indépendant de conseil et d'accompagnement pour les étudiants africains souhaitant poursuivre leurs études supérieures en France.",
  email: "contacts@liecconsulting.com",
  telephone: "+243803615543",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Bld du 30 Juin, arrêt Sabena / Réf Centre Elite, C/ Gombe, Bâtiment AIHOM meubles de maison, 6e niveau",
    addressLocality: "Kinshasa",
    addressCountry: "CD",
  },
  sameAs: [
    "https://www.instagram.com/liecconsulting/",
    "https://www.tiktok.com/@liecconsulting?lang=en",
  ],
  areaServed: [
    "République démocratique du Congo",
    "République du Congo",
    "Afrique",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "LIEC Consulting",
  url: "https://www.liecconsulting.com",
  inLanguage: "fr",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <Header />
      <main className="w-full pt-[116px] sm:pt-[120px] bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          <VisaSuccessBanner />
          <HeroSection />
          <FeaturesSection />
          <InternationalAnnouncementSection />
          <TimelineSection />
          <PrepaSection />
          <TestimonialsSection />
          <FaqSection />
          <CtaBannerSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
