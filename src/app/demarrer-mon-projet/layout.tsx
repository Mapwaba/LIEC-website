import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Démarrer mon projet d'études en France | LIEC Consulting",
  description:
    "Démarrez votre projet d'études supérieures en France depuis l'Afrique avec l'accompagnement structuré de LIEC Consulting : bilan d'orientation, dossier et calendrier.",
  alternates: {
    canonical: "https://www.liecconsulting.com/demarrer-mon-projet",
  },
};

export default function DemarrerProjetLayout({ children }: { children: React.ReactNode }) {
  return children;
}
