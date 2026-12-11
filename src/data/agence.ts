// Contenus de la v5 testée. Écrivez avec des espaces normales : les espaces insécables avant « : ? ! ; » sont ajoutées
// à la génération par src/middleware.ts.
// Page L'agence.

export const VALEURS: { title: string; text: string }[] = [
  {
    title: "Intégrité",
    text: "Un devis écrit, ligne par ligne, avant de démarrer. Ce qui change en cours de route est écrit aussi."
  },
  {
    title: "Innovation",
    text: "Nous testons avant de proposer : chaque support connecté est essayé à l’atelier, chaque QR code avant la pose."
  },
  {
    title: "Respect",
    text: "Des explications claires, en français, en wolof ou en anglais. Chaque visage, chaque voix utilisés avec un accord écrit."
  },
  {
    title: "Excellence",
    text: "Le même soin du kakémono à l’application : une charte respectée sur chaque support, des fichiers propres."
  },
  {
    title: "Confidentialité",
    text: "Vos données, vos fichiers et vos méthodes restent entre nous. Vos clients restent les vôtres."
  },
  {
    title: "Esprit d’équipe",
    text: "Le graphiste, le développeur, le photographe et le poseur se parlent avant de vous parler."
  }
];

export const EQUIPE: { name: string; role: string }[] = [
  {
    name: "William Seidman",
    role: "Président"
  },
  {
    name: "Manuel de Lima",
    role: "Directeur général"
  },
  {
    name: "Philippe Mapolin",
    role: "Directeur commercial"
  },
  {
    name: "Dougoutigui Coulibaly",
    role: "Directeur recherche et développement"
  },
  {
    name: "Julien Tiget",
    role: "Directeur communication et marketing"
  },
  {
    name: "Codou Ndiane",
    role: "Directrice administrative"
  },
  {
    name: "Mouhamed Bassirou Khouma",
    role: "Directeur informatique"
  },
  {
    name: "Sambou Sarr",
    role: "Responsable informatique"
  },
  {
    name: "Ousmann Ka",
    role: "Responsable informatique et IA"
  },
  {
    name: "Cheikh Diop",
    role: "Responsable audiovisuel et graphique"
  },
  {
    name: "Papa Ndiankou",
    role: "Responsable supports physiques"
  }
];

/** Chiffres animés par site.js : de « from » à « to », « decimals » décimales, puis « suffix ». */
export const CHIFFRES: { value: string; from: string; to: string; decimals: string; suffix: string; text: string; source: string }[] = [
  {
    value: "96 %",
    to: "96",
    from: "0",
    decimals: "0",
    suffix: " %",
    text: "des abonnements Internet au Sénégal sont mobiles.",
    source: "Source : ARTP, décembre 2025"
  },
  {
    value: "97 %",
    to: "97",
    from: "0",
    decimals: "0",
    suffix: " %",
    text: "de la population est couverte par la 4G.",
    source: "Source : GSMA, rapport Sénégal, décembre 2025"
  },
  {
    value: "28,4 %",
    to: "28.4",
    from: "0",
    decimals: "1",
    suffix: " %",
    text: "des entreprises ont un site web, alors que 89,6 % sont connectées à Internet.",
    source: "Source : ANSD et ARTP, enquête ENTICS 2024"
  },
  {
    value: "2034",
    to: "2034",
    from: "2025",
    decimals: "0",
    suffix: "",
    text: "Horizon du New Deal technologique, la stratégie numérique nationale lancée le 24 février 2025.",
    source: "Source : Primature du Sénégal"
  }
];
