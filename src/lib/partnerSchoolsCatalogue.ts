export interface SchoolProgramme {
  title: string;
  level: string;
  lyonConfirmed: boolean;
}

export interface PartnerSchoolCatalogueItem {
  id: string;
  title: string;
  officialUrl: string;
  programmes: SchoolProgramme[];
}

/**
 * Official programme catalogue for LIEC France Prépa 2027-2028 partner schools in Lyon.
 * Sources: official school websites (ISCOM, MyDigitalSchool, IHECF, IPAC Bachelor Factory,
 * MBway, École Internationale Tunon, ESMES Business School).
 */
export const PARTNER_SCHOOLS_CATALOGUE: PartnerSchoolCatalogueItem[] = [
  {
    id: "iscom",
    title: "1. ISCOM Lyon (Communication, pub & marketing)",
    officialUrl: "https://www.iscom.fr/toutes-les-formations?page=0",
    programmes: [
      { title: "Programme Grande École - 1re & 2e années (Fondamentaux)", level: "Bac+1 / Bac+2", lyonConfirmed: true },
      { title: "BTS Communication", level: "BTS (Bac+2)", lyonConfirmed: false },
      { title: "Bachelor Communication & Marketing (3e année)", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Mastère / MBA Marketing, Stratégies de Marque et Publicité", level: "Bac+4 / Bac+5", lyonConfirmed: true },
      { title: "Mastère / MBA Management de Marque et Stratégie Marketing", level: "Bac+4 / Bac+5", lyonConfirmed: true },
      { title: "Mastère / MBA Événementiel, Influence et Réputation", level: "Bac+4 / Bac+5", lyonConfirmed: true },
      { title: "Mastère / MBA Communication et Marketing Digital", level: "Bac+4 / Bac+5", lyonConfirmed: true },
      { title: "Mastère / MBA Communication Institutionnelle, Publique et Politique", level: "Bac+4 / Bac+5", lyonConfirmed: true },
      { title: "Mastère / MBA Création et Design de Marque", level: "Bac+4 / Bac+5", lyonConfirmed: true },
      { title: "Mastère / MBA International Marketing & Communication", level: "Bac+4 / Bac+5", lyonConfirmed: true },
    ],
  },
  {
    id: "mds",
    title: "2. MyDigitalSchool Lyon (Web dev, digital & UX/UI)",
    officialUrl: "https://www.mydigitalschool.com/formations-multimedia",
    programmes: [
      { title: "BTS SIO (Services Informatiques aux Organisations)", level: "BTS (Bac+2)", lyonConfirmed: true },
      { title: "Bachelor Cycle Web et Multimédia (1re & 2e années)", level: "Bac+1 / Bac+2", lyonConfirmed: true },
      { title: "Bachelor Digital Design", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Marketing Digital", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Chef de Projet Digital", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Création Numérique", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Développeur Web", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Business Developer IT", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Data Analyst & IA", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Cybersécurité et Administrateur Réseau", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "MBA Expert Marketing Digital", level: "MBA (Bac+5)", lyonConfirmed: true },
      { title: "MBA Développeur Full Stack", level: "MBA (Bac+5)", lyonConfirmed: true },
      { title: "MBA Direction Artistique Digitale", level: "MBA (Bac+5)", lyonConfirmed: true },
    ],
  },
  {
    id: "tunon",
    title: "3. École Internationale Tunon (Tourisme & hôtellerie)",
    officialUrl: "https://www.ecole-tunon.com/formations-tourisme-evenementiel-accueil",
    programmes: [
      { title: "BTS Tourisme", level: "BTS (Bac+2)", lyonConfirmed: true },
      { title: "Formation Assistant(e) Tourisme, Hôtellerie, Aérien & Accueil", level: "Bac+2", lyonConfirmed: true },
      { title: "Bachelor RP & Événementiel", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Hôtellerie / Hospitality Management", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Luxe", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Tourisme / International", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "MBA Tunon (Tourisme, Hôtellerie, Événementiel & Management International)", level: "MBA (Bac+5)", lyonConfirmed: true },
    ],
  },
  {
    id: "ihecf",
    title: "4. IHECF Lyon (Comptabilité, audit & finance)",
    officialUrl: "https://www.ihecf.fr/toutes-les-formations",
    programmes: [
      { title: "BTS Comptabilité et Gestion (BTS CG)", level: "BTS (Bac+2)", lyonConfirmed: true },
      { title: "Bachelor Comptabilité, Contrôle de Gestion & Data Controller", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "DCG - Diplôme de Comptabilité et de Gestion", level: "Diplôme d'État (Bac+3)", lyonConfirmed: true },
      { title: "DSCG - Diplôme Supérieur de Comptabilité et de Gestion", level: "Diplôme d'État (Bac+5)", lyonConfirmed: true },
      { title: "MBA Finance", level: "MBA (Bac+5)", lyonConfirmed: true },
    ],
  },
  {
    id: "ipac",
    title: "5. Ipac Bachelor Factory (Commerce & logistique)",
    officialUrl: "https://www.ipacbachelorfactory.com/toutes-nos-formations",
    programmes: [
      { title: "Bachelor Open (1re & 2e années)", level: "Bac+1 / Bac+2", lyonConfirmed: true },
      { title: "Bachelor Commerce, Marketing & Négociation", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Ressources Humaines", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Marketing Communication 360", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Gestion Finance", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Banque & Assurance", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Business International", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Logistique et Transports", level: "Bachelor (Bac+3)", lyonConfirmed: true },
    ],
  },
  {
    id: "mbway",
    title: "6. MBway Lyon (Management & entrepreneuriat)",
    officialUrl: "https://www.mbway.com/toutes-les-formations",
    programmes: [
      { title: "Bachelor Management et Gestion des Entreprises (Open)", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Business International", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Marketing Communication 360°", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Ressources Humaines (RH)", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Gestion et Finance", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Banque et Assurance", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Achat", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Business Manager", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "MBA Management Commerce et Entrepreneuriat", level: "MBA (Bac+5)", lyonConfirmed: true },
      { title: "MBA Ingénierie d'Affaires", level: "MBA (Bac+5)", lyonConfirmed: true },
      { title: "MBA Management de Projets", level: "MBA (Bac+5)", lyonConfirmed: true },
      { title: "MBA Management International Business", level: "MBA (Bac+5)", lyonConfirmed: true },
      { title: "MBA Management des Ressources Humaines / Relations Sociales", level: "MBA (Bac+5)", lyonConfirmed: true },
      { title: "MBA Marketing Communication Globale / Digitale & IA", level: "MBA (Bac+5)", lyonConfirmed: true },
      { title: "MBA Management Gestion et Finance", level: "MBA (Bac+5)", lyonConfirmed: true },
      { title: "MBA Gestion de Patrimoine", level: "MBA (Bac+5)", lyonConfirmed: true },
      { title: "MBA Management des Achats", level: "MBA (Bac+5)", lyonConfirmed: true },
      { title: "MBA Responsabilité Sociétale des Entreprises (RSE)", level: "MBA (Bac+5)", lyonConfirmed: true },
    ],
  },
  {
    id: "esmes",
    title: "7. ESMES Business School Lyon (Management, RSE & tech)",
    officialUrl: "https://esmes-lyon.com/nos-formations/",
    programmes: [
      { title: "Bachelor Management des Ressources Humaines", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Business International", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Marketing Digital et Communication", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Comptabilité et Finance", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Négociation et Relation Client", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Informatique", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Bachelor Entrepreneuriat Social", level: "Bachelor (Bac+3)", lyonConfirmed: true },
      { title: "Master Management, Commerce et Entrepreneuriat", level: "Master (Bac+5)", lyonConfirmed: true },
      { title: "Master Management des Ressources Humaines", level: "Master (Bac+5)", lyonConfirmed: true },
      { title: "Master Responsabilité Sociale des Entreprises (RSE)", level: "Master (Bac+5)", lyonConfirmed: true },
      { title: "Master Finance Conseil", level: "Master (Bac+5)", lyonConfirmed: true },
      { title: "Master Gestion de la Supply Chain", level: "Master (Bac+5)", lyonConfirmed: true },
      { title: "Master Développement Fullstack", level: "Master (Bac+5)", lyonConfirmed: true },
      { title: "Master Management de la Santé", level: "Master (Bac+5)", lyonConfirmed: true },
      { title: "Master Comptabilité", level: "Master (Bac+5)", lyonConfirmed: true },
    ],
  },
];
