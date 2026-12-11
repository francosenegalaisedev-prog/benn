// Contenus de la v5 testée. Écrivez avec des espaces normales : les espaces insécables avant « : ? ! ; » sont ajoutées
// à la génération par src/middleware.ts.
// Réalisations de l'équipe (photos et vidéos de public/realisations/). medias.js peut les remplacer à la volée depuis
// public/medias.json : voir public/LISEZMOI-MEDIAS.md.

export interface Realisation {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  category: string;
  text: string;
  video?: string;            // vidéo : l'image sert d'affiche
}

/** Ordre de la page Réalisations (« toutes ») ; le pôle audiovisuel en montre les six premières. */
export const REALISATIONS: Realisation[] = [
  {
    id: "saly-vu-du-ciel",
    src: "realisations/saly-vu-du-ciel.webp",
    width: 1280,
    height: 720,
    title: "Saly Niakh Niakhal, vu du ciel",
    category: "Drone",
    text: "Vidéo par drone, 30 secondes.",
    video: "realisations/saly-vu-du-ciel.mp4"
  },
  {
    id: "drone-littoral",
    src: "realisations/drone-littoral.webp",
    width: 1280,
    height: 720,
    title: "Le littoral vu du ciel",
    category: "Drone",
    text: "Prise de vue aérienne par drone."
  },
  {
    id: "tournage-camera",
    src: "realisations/tournage-camera.webp",
    width: 1200,
    height: 1600,
    title: "Tournage d’une visite virtuelle",
    category: "Visite virtuelle",
    text: "Caméra panoramique sur trépied, sur place."
  },
  {
    id: "drone-plage",
    src: "realisations/drone-plage.webp",
    width: 1280,
    height: 720,
    title: "La plage et l’ancienne jetée",
    category: "Drone",
    text: "Prise de vue aérienne par drone."
  },
  {
    id: "tournage-residence",
    src: "realisations/tournage-residence.webp",
    width: 1200,
    height: 1600,
    title: "Tournage dans une résidence",
    category: "Coulisses",
    text: "L’équipe benn prépare une prise de vue."
  },
  {
    id: "pirogues",
    src: "realisations/pirogues.webp",
    width: 1181,
    height: 1200,
    title: "Pirogues sur la plage",
    category: "Photo",
    text: "Photo de la Petite Côte."
  },
  {
    id: "drone-piscine",
    src: "realisations/drone-piscine.webp",
    width: 1280,
    height: 720,
    title: "Piscine et jardin, vue zénithale",
    category: "Drone",
    text: "Prise de vue par drone, à la verticale."
  },
  {
    id: "drone-villas",
    src: "realisations/drone-villas.webp",
    width: 1280,
    height: 720,
    title: "Un quartier de villas, vue zénithale",
    category: "Drone",
    text: "Prise de vue par drone, à la verticale."
  },
  {
    id: "tournage-equipe",
    src: "realisations/tournage-equipe.webp",
    width: 1200,
    height: 1600,
    title: "L’équipe en tournage",
    category: "Coulisses",
    text: "Caméra panoramique et trépied, sur place."
  }
];

/** Sélection et ordre du carrousel de l'accueil. */
export const ACCUEIL: string[] = [
  "saly-vu-du-ciel",
  "tournage-equipe",
  "drone-littoral",
  "tournage-camera",
  "drone-villas",
  "tournage-residence",
  "drone-plage"
];

export function realisation(id: string): Realisation {
  const r = REALISATIONS.find((x) => x.id === id);
  if (!r) throw new Error(`Réalisation inconnue : ${id}`);
  return r;
}
