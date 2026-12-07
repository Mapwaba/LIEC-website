import { getAssetPath } from "@/lib/assets";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import CardMotionObserver from "@/components/CardMotionObserver";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.liecconsulting.com"),
  title: {
    default: "LIEC Consulting - Accompagnement Études en France depuis l'Afrique",
    template: "%s",
  },
  description:
    "Cabinet indépendant d'accompagnement pour les étudiants africains souhaitant poursuivre leurs études supérieures en France : orientation, candidatures, démarches administratives et préparation au départ.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "LIEC Consulting",
    url: "https://www.liecconsulting.com",
    title: "LIEC Consulting - Accompagnement Études en France depuis l'Afrique",
    description:
      "Accompagnement structuré pour les étudiants africains (RDC, Congo-Brazzaville et autres pays africains) souhaitant étudier en France.",
    images: [
      {
        url: "/logo_LIEC (1).png",
        alt: "LIEC - Lyon International Education Consulting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LIEC Consulting - Étudier en France depuis l'Afrique",
    description:
      "Accompagnement structuré pour les étudiants africains souhaitant préparer leur projet d'études supérieures en France.",
  },
  icons: {
    icon: getAssetPath("/logo_LIEC (1).png"),
    shortcut: getAssetPath("/logo_LIEC (1).png"),
    apple: getAssetPath("/logo_LIEC (1).png"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={montserrat.variable} suppressHydrationWarning>
      <head>
        <link rel="icon" href={getAssetPath("/logo_LIEC (1).png")} type="image/png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${montserrat.className} bg-surface font-body-md text-on-surface antialiased selection:bg-tertiary-fixed selection:text-on-tertiary-fixed font-sans`}
      >
        <CardMotionObserver />
        {children}
      </body>
    </html>
  );
}
