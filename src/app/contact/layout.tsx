import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | LIEC Consulting - Études en France depuis l'Afrique",
  description:
    "Contactez l'équipe LIEC Consulting (Lyon & Kinshasa) pour toute question relative à votre orientation, candidature ou projet d'études supérieures en France.",
  alternates: {
    canonical: "https://www.liecconsulting.com/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
