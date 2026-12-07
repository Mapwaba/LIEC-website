import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos de LIEC Consulting | Accompagnement Études en France",
  description:
    "Découvrez LIEC (Lyon International Education Consulting), cabinet indépendant basé à Lyon accompagnant les étudiants africains (RDC, Congo-Brazzaville et Afrique) dans leur projet d'études en France.",
  alternates: {
    canonical: "https://www.liecconsulting.com/a-propos",
  },
};

export default function AProposLayout({ children }: { children: React.ReactNode }) {
  return children;
}
