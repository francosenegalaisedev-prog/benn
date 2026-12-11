// Contenus de la v5 testée. Écrivez avec des espaces normales : les espaces insécables avant « : ? ! ; » sont ajoutées
// à la génération par src/middleware.ts.
// Démonstrations : projets et marques fictifs, visuels non contractuels.

export interface Demo {
  id: string;
  title: string;
  text: string;
  sector: string;
  image: { src: string; width: number; height: number };
  preview: string;           // image ouverte par « Voir la démonstration »
  poles: number[];
}

export const DEMOS: Demo[] = [
  {
    id: "rendu-rose-des-sables",
    title: "La Rose des Sables",
    text: "Promoteurs : contractez vos ventes en précommercialisation, en un clic, dès le dépôt de votre permis de construire, grâce à nos solutions connectées. La visite du bien avant l’ouverture du chantier.",
    sector: "Promotion immobilière",
    image: {
      src: "img/rendu-rose-des-sables.webp",
      width: 600,
      height: 863
    },
    preview: "img/bache-3-niveaux.webp",
    poles: [
      2,
      4,
      5
    ]
  },
  {
    id: "rendu-terrasses",
    title: "Les Terrasses du Sahel",
    text: "Le parcours d’un promoteur, du terrain à la remise des clés : bâche de chantier, vues 3D, visite virtuelle.",
    sector: "Promotion immobilière",
    image: {
      src: "img/rendu-terrasses.webp",
      width: 720,
      height: 509
    },
    preview: "img/bache-chantier-qr.webp",
    poles: [
      2,
      4,
      5
    ]
  },
  {
    id: "baobab-suites-identite",
    title: "Baobab Suites",
    text: "Un univers de marque complet : logo, palette, papeterie, cartes NFC avec QR code.",
    sector: "Hôtellerie",
    image: {
      src: "img/baobab-suites-identite.webp",
      width: 1536,
      height: 1024
    },
    preview: "img/baobab-suites-identite.webp",
    poles: [
      3,
      4
    ]
  },
  {
    id: "univers-chez-homard",
    title: "Chez Homard",
    text: "Un univers de marque pour un restaurant de bord de mer : menu, chevalets et stickers QR, réseaux.",
    sector: "Restauration",
    image: {
      src: "img/univers-chez-homard.webp",
      width: 1200,
      height: 442
    },
    preview: "img/univers-chez-homard.webp",
    poles: [
      3,
      4
    ]
  },
  {
    id: "univers-nomad-fit",
    title: "Nomad Fit",
    text: "Un univers de marque pour une salle de sport : identité, textile, contenus.",
    sector: "Sport et bien-être",
    image: {
      src: "img/univers-nomad-fit.webp",
      width: 1200,
      height: 441
    },
    preview: "img/univers-nomad-fit.webp",
    poles: [
      2,
      3
    ]
  },
  {
    id: "univers-senegalais-immo",
    title: "Sénégalais Immo",
    text: "Le panneau « À vendre » connecté : la visite avant la visite, d’un scan.",
    sector: "Immobilier",
    image: {
      src: "img/univers-senegalais-immo.webp",
      width: 1200,
      height: 444
    },
    preview: "img/univers-senegalais-immo.webp",
    poles: [
      2,
      4
    ]
  }
];

export function demo(id: string): Demo {
  const d = DEMOS.find((x) => x.id === id);
  if (!d) throw new Error(`Démonstration inconnue : ${id}`);
  return d;
}
