// Contenus de la v5 testée. Écrivez avec des espaces normales : les espaces insécables avant « : ? ! ; » sont ajoutées
// à la génération par src/middleware.ts.
// Listes de l'accueil. Les textes uniques (titres, accroches) sont dans les composants de src/components/home/.

export interface Item {
  title: string;
  text: string;
}

/** « Le phygital, concrètement » */
export const CONCRET: { pole: number; label: string }[] = [
  {
    pole: 1,
    label: "Marketing"
  },
  {
    pole: 2,
    label: "Contenus"
  },
  {
    pole: 5,
    label: "Sites web et applications"
  },
  {
    pole: 3,
    label: "Identité visuelle"
  },
  {
    pole: 4,
    label: "Supports connectés"
  }
];

/** Atouts du programme grands comptes (accueil et page Grands comptes). */
export const GC_ATOUTS: Item[] = [
  {
    title: "Un interlocuteur dédié",
    text: "Un responsable grands comptes vous suit du premier échange au rapport."
  },
  {
    title: "Une équipe d’experts",
    text: "Du marketing stratégique au marketing opérationnel : nos experts mettent toutes leurs compétences à votre service."
  },
  {
    title: "Production et pose en série",
    text: "Plusieurs sites, une seule charte : l’atelier produit, l’équipe pose."
  },
  {
    title: "Des résultats suivis",
    text: "Chaque support a son lien : vous recevez des rapports clairs."
  }
];

export interface Parcours {
  id: string;
  label: string;
  title: string;
  steps: { pole: number; title: string; text: string }[];
  gain: string;
}

/** « Être présents sur l'ensemble du parcours consommateur » : un onglet par secteur. */
export const PARCOURS: Parcours[] = [
  {
    id: "gc",
    label: "Grands comptes",
    title: "Exemple : une enseigne présente sur plusieurs sites",
    steps: [
      {
        pole: 3,
        title: "Il reconnaît votre marque partout",
        text: "La même charte, d’un site à l’autre."
      },
      {
        pole: 4,
        title: "Votre conseiller lui tend sa carte",
        text: "Un badge NFC : ses coordonnées s’enregistrent d’un geste."
      },
      {
        pole: 5,
        title: "Il scanne : votre site s’ouvre",
        text: "Vos offres, vos agences, vos contacts."
      },
      {
        pole: 1,
        title: "Il voit votre campagne",
        text: "Une campagne sponsorisée, ciblée grâce à l’étude de marché."
      },
      {
        pole: 3,
        title: "Il vous suit sur les réseaux",
        text: "Community management et reporting détaillé."
      },
      {
        pole: 1,
        title: "Vous savez ce qui marche, site par site",
        text: "Chaque support a son lien : demandes et contacts mesurés."
      }
    ],
    gain: "Une même image sur tous vos sites, et des résultats suivis, site par site."
  },
  {
    id: "inst",
    label: "Institutions et ONG",
    title: "Exemple : un visiteur dans les locaux d’une institution",
    steps: [
      {
        pole: 4,
        title: "Un kakémono connecté l’accueille",
        text: "Un QR code : programme, démarches, contacts."
      },
      {
        pole: 5,
        title: "Il scanne : votre site s’ouvre",
        text: "En français, en anglais et en wolof."
      },
      {
        pole: 3,
        title: "Chaque support porte votre identité",
        text: "Logo, charte, documents officiels."
      },
      {
        pole: 2,
        title: "Il entend votre spot à la radio",
        text: "Spots radio et télévisés, avec présentateur."
      },
      {
        pole: 3,
        title: "Il suit vos actions sur les réseaux",
        text: "Photos, vidéos et publications, chaque semaine."
      },
      {
        pole: 1,
        title: "Vous mesurez la portée de vos messages",
        text: "Demandes reçues, par point d’entrée."
      }
    ],
    gain: "Des messages clairs et à votre image, sur le terrain comme en ligne."
  },
  {
    id: "com",
    label: "Restaurants et commerces",
    title: "Exemple : une cliente devant votre boutique",
    steps: [
      {
        pole: 4,
        title: "Elle passe devant votre vitrine",
        text: "Vitrophanie et QR code : vos offres du moment."
      },
      {
        pole: 5,
        title: "Elle scanne : votre boutique en ligne s’ouvre",
        text: "Catalogue, commande WhatsApp, lien Wave."
      },
      {
        pole: 3,
        title: "Elle lit vos avis Google",
        text: "Une page Google Business tenue à jour."
      },
      {
        pole: 3,
        title: "À table ou en boutique, tout lui parle de vous",
        text: "Logo, menus, chevalets, tenues : la même identité."
      },
      {
        pole: 2,
        title: "Le lendemain, elle vous retrouve sur Instagram",
        text: "Photos et vidéos tournées chez vous."
      },
      {
        pole: 1,
        title: "Vous savez ce qui a marché",
        text: "Scans, messages, avis : chaque support a son lien."
      }
    ],
    gain: "Une vitrine reliée à votre boutique en ligne, et des supports dont vous suivez l’effet."
  },
  {
    id: "immo",
    label: "Promoteurs et agences immobilières",
    title: "Exemple : un futur acquéreur devant votre chantier",
    steps: [
      {
        pole: 4,
        title: "Il passe devant votre bâche de chantier",
        text: "Bâche ou panneau « À vendre », avec son QR code."
      },
      {
        pole: 5,
        title: "Il scanne : la page du programme s’ouvre",
        text: "Vue 3D, plans et prise de contact."
      },
      {
        pole: 2,
        title: "Il regarde la vidéo du programme",
        text: "Prises de vue par drone et montage."
      },
      {
        pole: 3,
        title: "Il reconnaît le programme partout",
        text: "Identité du programme, visuels grand format."
      },
      {
        pole: 1,
        title: "Il voit votre campagne",
        text: "Une campagne sponsorisée, ciblée grâce à l’étude de marché."
      },
      {
        pole: 1,
        title: "Vous savez d’où viennent vos contacts",
        text: "Chaque support a son lien : chaque demande est suivie."
      }
    ],
    gain: "Votre programme présenté dès le lancement, et une vue claire de ce qui amène vos contacts."
  },
  {
    id: "hotel",
    label: "Hôtellerie",
    title: "Exemple : un séjour dans un hôtel de la Petite Côte",
    steps: [
      {
        pole: 5,
        title: "Elle découvre l’hôtel sur votre site",
        text: "Chambres, photos, accès et contact."
      },
      {
        pole: 2,
        title: "Elle regarde votre vidéo",
        text: "L’hôtel et la plage, filmés par drone."
      },
      {
        pole: 4,
        title: "Dans sa chambre, un QR code l’accueille",
        text: "Wi-Fi, room service, conciergerie."
      },
      {
        pole: 3,
        title: "Tout lui parle de vous",
        text: "Logo, menus, tenues : la même identité."
      },
      {
        pole: 4,
        title: "Elle laisse un avis Google",
        text: "Une carte NFC à la réception : un geste suffit."
      },
      {
        pole: 1,
        title: "Vous savez ce qui fait revenir vos clients",
        text: "Avis, scans, demandes : chaque support a son lien."
      }
    ],
    gain: "Un accueil connecté, de la découverte à l’avis, à votre image."
  },
  {
    id: "event",
    label: "Événementiel et salons",
    title: "Exemple : un visiteur sur votre stand",
    steps: [
      {
        pole: 4,
        title: "Il repère votre kakémono connecté",
        text: "Un QR code : votre offre en un scan."
      },
      {
        pole: 3,
        title: "Votre stand est à votre image",
        text: "Charte, visuels grand format, tenues de l’équipe."
      },
      {
        pole: 4,
        title: "Votre équipe lui tend sa carte NFC",
        text: "Ses coordonnées s’enregistrent d’un geste."
      },
      {
        pole: 5,
        title: "Il ouvre la page de l’événement",
        text: "Une landing page : programme et prise de contact."
      },
      {
        pole: 2,
        title: "Il vous retrouve en vidéo",
        text: "L’événement filmé, publié sur vos réseaux."
      },
      {
        pole: 1,
        title: "Vous savez ce que le salon vous a apporté",
        text: "Contacts, scans et demandes, support par support."
      }
    ],
    gain: "Des contacts récupérés sur place, et suivis après l’événement."
  }
];

/** « À chaque objectif, une solution » : site.js associe objectif et métier (window.BD). */
export const OBJECTIFS: { id: string; label: string }[] = [
  {
    id: "marque",
    label: "Lancer ou moderniser ma marque"
  },
  {
    id: "lieu",
    label: "Équiper mon lieu ou mon chantier"
  },
  {
    id: "vendre",
    label: "Vendre en ligne"
  },
  {
    id: "boutique",
    label: "Attirer plus de clients sur place"
  },
  {
    id: "trouve",
    label: "Être trouvé sur Google et sur téléphone"
  },
  {
    id: "trafic",
    label: "Améliorer mon trafic et mon référencement"
  },
  {
    id: "reseaux",
    label: "Animer mes réseaux sociaux"
  }
];
export const METIERS: { id: string; type: string; label: string }[] = [
  {
    id: "services",
    type: "entreprise",
    label: "Entreprises"
  },
  {
    id: "institution",
    type: "institution",
    label: "Institutions"
  },
  {
    id: "promoteur",
    type: "entreprise",
    label: "Promoteurs immobiliers"
  },
  {
    id: "agence",
    type: "entreprise",
    label: "Agences immobilières"
  },
  {
    id: "resto",
    type: "entreprise",
    label: "Restaurants et cafés"
  },
  {
    id: "hotel",
    type: "entreprise",
    label: "Hôtels et résidences"
  },
  {
    id: "commerce",
    type: "entreprise",
    label: "Commerces et boutiques"
  },
  {
    id: "tourisme",
    type: "entreprise",
    label: "Tourisme et loisirs"
  }
];

/** « Pourquoi benn » */
export const POURQUOI: Item[] = [
  {
    title: "Un seul interlocuteur",
    text: "De la stratégie à l’opérationnel : vous nous partagez votre vision, nous la construisons avec vous."
  },
  {
    title: "Une équipe d’experts multicompétences",
    text: "Vos supports sont imprimés, encodés… de la création digitale à la pose sur votre point de vente."
  },
  {
    title: "Des supports mesurables",
    text: "Chaque QR code a son lien : vous savez lequel amène des clients."
  }
];
