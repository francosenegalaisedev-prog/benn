// Contenus de la v5 testée. Écrivez avec des espaces normales : les espaces insécables avant « : ? ! ; » sont ajoutées
// à la génération par src/middleware.ts.
// Les cinq pôles : une entrée = une page (src/pages/[pole].astro), plus le menu, l'accueil, le pied de page, le devis.
// Ajouter un service dans « services » suffit : la page du pôle, la carte de l'accueil et la liste du devis suivent.

export type PoleNumber = 1 | 2 | 3 | 4 | 5;
/** Formule : E Essentiel, P Pro, X Premium. */
export type Tier = 'E' | 'P' | 'X';

export interface ServiceItem {
  name: string;
  tier?: Tier;
  detail?: string;
  fiche?: boolean;           // bouton « Exemple : notre fiche » (ouvre la fiche LogCard de benn)
}

export interface ServiceCard {
  title: string;
  intro?: string;
  items: ServiceItem[];
  note?: string;
}

export interface FaqItem {
  q: string;
  /** Réponse en HTML (un lien est possible). Le texte sans balises part aussi dans les données structurées FAQPage. */
  a: string;
}

export interface Pole {
  n: PoleNumber;
  slug: string;              // adresse de la page : slug.html
  key: string;               // ancre du devis : contact.html#pole-key
  name: string;
  short: string;             // nom court (étiquettes des parcours et des démonstrations)
  mission: string;
  line: string;
  need: string;              // question posée sur l'accueil et dans le devis
  picture: { src: string; width: number; height: number; alt: string; badge: string };
  intro?: string;            // HTML, au-dessus des prestations
  tiers: boolean;            // affiche la légende des formules
  soon?: string;             // HTML, « Bientôt » sous les prestations
  twoColumns: boolean;
  services: ServiceCard[];
  forWho: { sect: string; who: string; what: string }[];
  measures: string[];
  method: string;            // HTML
  faq: FaqItem[];
  realisations: boolean;     // grille des réalisations dans « Exemples »
  demos: string[];           // identifiants de src/data/demos.ts
}

export const POLES: Pole[] = [
  {
    n: 1,
    slug: "marketing-phygital",
    key: "mkt",
    name: "Marketing phygital",
    short: "Marketing phygital",
    mission: "Attirer, convertir et fidéliser, sur tous les canaux.",
    line: "Faire venir, faire acheter, faire revenir, et savoir ce qui marche.",
    need: "Une stratégie phygitale ?",
    picture: {
      src: "img/telephone-projet-soir.webp",
      width: 1000,
      height: 914,
      alt: "Un téléphone affiche la page d’un programme immobilier devant son chantier, au coucher du soleil",
      badge: "Visuel non contractuel"
    },
    tiers: false,
    twoColumns: true,
    services: [
      {
        title: "Marketing stratégique",
        items: [
          {
            name: "Étude du besoin"
          },
          {
            name: "Étude de marché"
          },
          {
            name: "Analyse terrain"
          },
          {
            name: "Business model"
          },
          {
            name: "Plan d’action"
          },
          {
            name: "Campagnes sponsorisées"
          }
        ]
      },
      {
        title: "Marketing opérationnel",
        intro: "La mise en œuvre, avec tous nos pôles, du marketing stratégique défini au préalable.",
        items: [
          {
            name: "Audiovisuel",
            detail: "Photo, vidéo, drone, spots radio et télévision…"
          },
          {
            name: "Charte graphique et création digitale",
            detail: "Logo, charte, visuels petit et grand format, objets…"
          },
          {
            name: "Réseaux sociaux",
            detail: "Community management, page Google Business…"
          },
          {
            name: "Dispositifs phygitaux",
            detail: "Stickers et cartes NFC, bâches, kakémonos, enseignes connectées…"
          },
          {
            name: "Développement informatique",
            detail: "Landing page, site vitrine, site marchand, application, IA et chatbot…"
          }
        ]
      }
    ],
    forWho: [
      {
        sect: "gc",
        who: "Grands comptes",
        what: "Plan d’action multi-sites, campagnes sponsorisées"
      },
      {
        sect: "inst",
        who: "Institutions et ONG",
        what: "Étude du besoin, plan d’action"
      },
      {
        sect: "com",
        who: "Restaurants et commerces",
        what: "Analyse terrain, campagnes sponsorisées"
      },
      {
        sect: "immo",
        who: "Promoteurs et agences immobilières",
        what: "Étude de marché avant le lancement d’un programme"
      }
    ],
    measures: [
      "Demandes reçues et point d’entrée",
      "Coût de chaque contact",
      "Clients fidélisés"
    ],
    method: "Dans notre méthode, ce pôle porte l’étape <b>1 · Stratégie</b> : nous définissons avec vous la cible, le besoin et le plan d’actions.",
    faq: [
      {
        q: "Comment le budget publicitaire est-il géré ?",
        a: "Il est réglé à part de notre prestation, et vous recevez un rapport sur son utilisation."
      },
      {
        q: "Comment démarre le marketing stratégique ?",
        a: "Par un rendez-vous : nous étudions votre besoin, puis vous recevez un devis écrit."
      },
      {
        q: "Comment savoir ce qui marche ?",
        a: "Chaque support a son lien : scans, messages et demandes sont suivis, support par support."
      }
    ],
    realisations: false,
    demos: []
  },
  {
    n: 2,
    slug: "audiovisuel",
    key: "av",
    name: "Audiovisuel",
    short: "Audiovisuel",
    mission: "Faire connaître, valoriser et diffuser vos messages.",
    line: "Photo, vidéo, drone, radio et télévision : des images qui donnent envie.",
    need: "Des contenus et des réseaux ?",
    picture: {
      src: "realisations/drone-littoral.webp",
      width: 1280,
      height: 720,
      alt: "Le littoral vu du ciel",
      badge: ""
    },
    tiers: true,
    twoColumns: true,
    services: [
      {
        title: "Photo et vidéo",
        intro: "Des images qui donnent envie",
        items: [
          {
            name: "Shooting produit / e-commerce",
            tier: "E",
            detail: "En studio ou sur place · Éclairage inclus · 10 à 20 photos retouchées · Haute définition"
          },
          {
            name: "Shooting corporate / marque",
            tier: "P",
            detail: "Demi-journée sur place · Locaux, équipe, ambiance · 20 à 50 photos retouchées"
          },
          {
            name: "Spot publicitaire / vidéo corporate",
            tier: "X",
            detail: "Script, tournage multi-plans · Habillage, sous-titres · Montage final"
          }
        ]
      },
      {
        title: "Radio et télévision",
        items: [
          {
            name: "Spots radio et télévisés",
            detail: "Écriture, voix off et réalisation · Diffusion"
          },
          {
            name: "Présentateur, présentatrice",
            detail: "Pour vos spots, vidéos et événements"
          }
        ]
      }
    ],
    forWho: [
      {
        sect: "gc",
        who: "Grands comptes",
        what: "Shooting corporate, vidéo corporate"
      },
      {
        sect: "inst",
        who: "Institutions et ONG",
        what: "Spots radio et télévisés, présentateur"
      },
      {
        sect: "com",
        who: "Restaurants et commerces",
        what: "Shooting produit"
      },
      {
        sect: "immo",
        who: "Promoteurs et agences immobilières",
        what: "Vidéo du programme, prises de vue par drone"
      }
    ],
    measures: [
      "Portée et engagement",
      "Fichiers livrés, prêts à l’emploi",
      "Délais créatifs suivis"
    ],
    method: "Dans notre méthode, ce pôle porte l’étape <b>5 · Activation</b> : nous lançons, filmons et diffusons : réseaux, vidéo, radio et télévision.",
    faq: [
      {
        q: "En quelles langues tournez-vous ?",
        a: "En français, en wolof ou en anglais, avec présentateurs et voix off."
      },
      {
        q: "Le drone est-il autorisé ?",
        a: "Les prises de vue par drone se font avec les autorisations nécessaires, demandées avant le tournage."
      },
      {
        q: "Utilisez-vous l’intelligence artificielle ?",
        a: "Pour des déclinaisons et certains visuels de projet, toujours signalés « visuel non contractuel ». L’essentiel est tourné sur le terrain, et chaque visage, chaque voix est utilisé avec un accord écrit."
      }
    ],
    realisations: true,
    demos: [
      "rendu-rose-des-sables",
      "rendu-terrasses",
      "univers-nomad-fit",
      "univers-senegalais-immo"
    ]
  },
  {
    n: 3,
    slug: "communication",
    key: "com",
    name: "Communication et community management",
    short: "Communication",
    mission: "Créer une marque cohérente et reconnaissable.",
    line: "Logo et charte graphique, création digitale, objets et textile, réseaux sociaux et page Google Business : une marque qu’on reconnaît partout.",
    need: "Une identité à créer ?",
    picture: {
      src: "img/creation-logo.webp",
      width: 1536,
      height: 1024,
      alt: "Une main dessine des pistes de logo, entre nuancier, échantillons et planche d’ambiance",
      badge: "Visuel non contractuel"
    },
    tiers: true,
    twoColumns: false,
    services: [
      {
        title: "Logo et charte graphique",
        intro: "Une identité qui se reconnaît",
        items: [
          {
            name: "Logo",
            tier: "E",
            detail: "Votre logo professionnel"
          },
          {
            name: "Identité",
            tier: "P",
            detail: "Logo et typographie · Brief · Variante du logo · Palette de couleurs"
          },
          {
            name: "Charte complète",
            tier: "X",
            detail: "Identité de marque · Supports print · Supports digitaux"
          }
        ]
      },
      {
        title: "Création digitale",
        intro: "Menus et visuels à destination numérique et physique",
        items: [
          {
            name: "Visuel petit format",
            detail: "Flyer, A4, affiche…"
          },
          {
            name: "Visuel grand format",
            detail: "Bâche, panneau, kakémono, vitrine…"
          }
        ]
      },
      {
        title: "Community management",
        intro: "Vos réseaux, tenus chaque semaine",
        items: [
          {
            name: "CM Contenu client",
            tier: "E",
            detail: "Ouverture des comptes Facebook, Instagram, TikTok · 2 semaines de publications et contenus"
          },
          {
            name: "CM Visibilité",
            tier: "P",
            detail: "Tous vos réseaux gérés · Calendrier éditorial · Suivi régulier, photo et vidéo"
          },
          {
            name: "CM Grands comptes et institutions",
            tier: "X",
            detail: "Stratégie complète · Tournage chaque semaine · Gestion des publicités · Reporting détaillé"
          }
        ],
        note: "Engagement 3 mois, budget publicitaire à votre charge."
      },
      {
        title: "Page Google Business",
        items: [
          {
            name: "Création et optimisation"
          },
          {
            name: "Google Maps et recherche Google"
          }
        ]
      },
      {
        title: "Objets et textile",
        intro: "Votre logo sur mugs, tenues et casquettes",
        items: [
          {
            name: "Mug personnalisé"
          },
          {
            name: "Mug réactif",
            detail: "Impression par sublimation"
          },
          {
            name: "T-shirt"
          },
          {
            name: "Polo"
          },
          {
            name: "Casquette"
          }
        ]
      }
    ],
    forWho: [
      {
        sect: "gc",
        who: "Grands comptes",
        what: "Charte complète, community management et reporting détaillé"
      },
      {
        sect: "inst",
        who: "Institutions et ONG",
        what: "Logo et charte, supports print et digitaux"
      },
      {
        sect: "com",
        who: "Restaurants et commerces",
        what: "Logo, flyers et affiches, page Google Business"
      },
      {
        sect: "immo",
        who: "Promoteurs et agences immobilières",
        what: "Identité du programme, visuels grand format"
      }
    ],
    measures: [
      "Charte respectée sur chaque support",
      "Abonnés gagnés",
      "Demandes venues des réseaux"
    ],
    method: "Dans notre méthode, ce pôle porte l’étape <b>2 · Conception</b> : nous concevons l’univers de marque, les supports et les écrans.",
    faq: [
      {
        q: "Pouvez-vous moderniser un logo existant ?",
        a: "Oui : nous partons de votre logo et de son histoire, puis nous vous proposons des pistes."
      },
      {
        q: "Comment le textile est-il marqué ?",
        a: "En sérigraphie ou en transfert, selon la quantité et le support."
      },
      {
        q: "Que recevez-vous à la fin ?",
        a: "Vos fichiers, prêts pour l’impression et pour l’écran ; avec la charte complète, les règles pour bien les utiliser."
      },
      {
        q: "Faut-il un engagement pour le community management ?",
        a: "Oui, trois mois, avec un budget publicitaire à votre charge."
      }
    ],
    realisations: false,
    demos: [
      "baobab-suites-identite",
      "univers-chez-homard",
      "univers-nomad-fit"
    ]
  },
  {
    n: 4,
    slug: "dispositifs-phygitaux",
    key: "disp",
    name: "Dispositifs phygitaux",
    short: "Dispositifs phygitaux",
    mission: "Connecter vos espaces physiques à vos services digitaux.",
    line: "Stickers et cartes NFC, chevalets, bâches, kakémonos, enseignes et objets connectés : vos supports ouvrent vos contenus, d’un simple scan.",
    need: "Un dispositif connecté ?",
    picture: {
      src: "img/atelier-supports.webp",
      width: 1536,
      height: 1024,
      alt: "Des supports connectés sur une table d’atelier, un téléphone les scanne",
      badge: "Visuel non contractuel"
    },
    intro: "<span><b>Encodage par notre équipe</b> : un QR code qui envoie vers l’URL ou le site web de votre choix.</span>",
    tiers: false,
    soon: "<b>Bientôt :</b> bornes et tablettes tactiles connectées, pour vos accueils et vos points de vente.",
    twoColumns: false,
    services: [
      {
        title: "Supports connectés",
        intro: "En sticker ou en carte NFC",
        items: [
          {
            name: "Avis Google",
            detail: "Vos clients laissent un avis depuis leur téléphone"
          },
          {
            name: "Wifi",
            detail: "Vos clients se connectent depuis leur téléphone"
          }
        ]
      },
      {
        title: "Impression grand format",
        items: [
          {
            name: "Bâche connectée",
            fiche: true
          },
          {
            name: "Kakémono connecté"
          },
          {
            name: "Enseigne connectée",
            detail: "Support vinyle",
            fiche: true
          },
          {
            name: "Panneau connecté",
            detail: "Panneau d’accueil ou « À vendre »"
          }
        ]
      },
      {
        title: "Objets connectés",
        intro: "Des supports connectés à votre image",
        items: [
          {
            name: "Mug personnalisé connecté"
          },
          {
            name: "Mug réactif connecté",
            detail: "Impression par sublimation"
          },
          {
            name: "T-shirt connecté"
          },
          {
            name: "Polo connecté"
          },
          {
            name: "Casquette connectée"
          }
        ]
      },
      {
        title: "Chevalets et stickers QR",
        intro: "Sur les tables, au comptoir, en vitrine : le client scanne, la page s’ouvre.",
        items: [
          {
            name: "Chevalets de table",
            detail: "Menu, avis Google, Wi-Fi, WhatsApp"
          },
          {
            name: "Stickers de table et de porte"
          },
          {
            name: "Vitrophanie"
          }
        ]
      },
      {
        title: "Supports d’accueil et de service",
        intro: "Wi-Fi, room service, conciergerie : les questions de vos clients ont leur réponse sur place.",
        items: [
          {
            name: "Panneau Wi-Fi et services"
          },
          {
            name: "Room service et conciergerie"
          },
          {
            name: "Suivez-nous sur les réseaux"
          }
        ],
        note: "En français, en anglais et en wolof."
      },
      {
        title: "Impression et encodage à l’atelier",
        intro: "Vos supports sont produits, encodés et testés chez nous avant la pose.",
        items: [
          {
            name: "Impression de vos supports"
          },
          {
            name: "Encodage NFC des supports"
          },
          {
            name: "Test de chaque QR code"
          },
          {
            name: "Pose sur place"
          }
        ]
      }
    ],
    forWho: [
      {
        sect: "gc",
        who: "Grands comptes",
        what: "Badges et cartes NFC pour vos équipes"
      },
      {
        sect: "inst",
        who: "Institutions et ONG",
        what: "Kakémonos et panneaux d’accueil connectés"
      },
      {
        sect: "com",
        who: "Restaurants et commerces",
        what: "Chevalets de table : menu, avis Google, Wi-Fi"
      },
      {
        sect: "immo",
        who: "Promoteurs et agences immobilières",
        what: "Bâche de chantier connectée : vue 3D du projet"
      }
    ],
    measures: [
      "Supports posés et testés",
      "Scans, support par support",
      "Avis et messages reçus"
    ],
    method: "Dans notre méthode, ce pôle porte l’étape <b>4 · Déploiement</b> : nous produisons, encodons, testons et posons vos supports sur place.",
    faq: [
      {
        q: "Vos clients doivent-ils installer une application ?",
        a: "Un scan du QR code, ou le téléphone approché de la puce NFC, suffit : la bonne page s’ouvre aussitôt."
      },
      {
        q: "Que se passe-t-il si mon menu ou mes prix changent ?",
        a: "Le support reste, le contenu évolue : le QR code renvoie vers une page que nous mettons à jour, et votre support imprimé continue de servir."
      },
      {
        q: "Posez-vous en dehors de la Petite Côte ?",
        a: "Oui. Au-delà de la Petite Côte, le déplacement est chiffré au devis."
      }
    ],
    realisations: false,
    demos: [
      "rendu-terrasses",
      "baobab-suites-identite",
      "univers-chez-homard",
      "univers-senegalais-immo"
    ]
  },
  {
    n: 5,
    slug: "developpement-informatique",
    key: "dev",
    name: "Développement informatique",
    short: "Développement informatique",
    mission: "Construire, intégrer et sécuriser vos outils numériques.",
    line: "Landing pages, sites vitrines, sites marchands, applications web et mobiles, IA, chatbots et référencement : des outils rapides, simples, à vous.",
    need: "Un site ou une application ?",
    picture: {
      src: "img/chantier-application.webp",
      width: 1536,
      height: 1024,
      alt: "Un téléphone affiche l’application d’un programme immobilier devant la bâche à QR code du chantier",
      badge: "Visuel non contractuel"
    },
    tiers: true,
    twoColumns: false,
    services: [
      {
        title: "Landing page",
        intro: "Votre site professionnel",
        items: [
          {
            name: "Landing Express",
            tier: "E",
            detail: "Modèle métier, 5 sections · Vos textes et photos · WhatsApp, appel, formulaire"
          },
          {
            name: "Landing Sur mesure",
            tier: "X",
            detail: "Sur mesure, création complète · Maquette dédiée · Test de 2 versions"
          }
        ]
      },
      {
        title: "Site vitrine",
        intro: "Votre entreprise, ouverte 24 h/24",
        items: [
          {
            name: "Vitrine Express",
            tier: "E",
            detail: "5 pages sur modèle · Vos contenus · E-mails pro, Google Maps"
          },
          {
            name: "Vitrine Sur mesure",
            tier: "X",
            detail: "Sur mesure, création complète · 12 pages sur mesure · Français, anglais et wolof"
          }
        ]
      },
      {
        title: "Site marchand",
        intro: "Vendre en ligne, encaisser en Wave et Orange Money",
        items: [
          {
            name: "Boutique Express",
            tier: "E",
            detail: "30 produits saisis · Commande WhatsApp, lien Wave · Suivi des commandes"
          },
          {
            name: "Boutique Sur mesure",
            tier: "X",
            detail: "Sur mesure, création complète · Comptes clients, prix pros · Click and collect, stock · Back-office métier"
          }
        ],
        note: "Sites : nom de domaine, hébergement et suivi mensuel en option."
      },
      {
        title: "Application",
        items: [
          {
            name: "Application web",
            detail: "Votre outil métier sur ordinateur et sur téléphone · Back-office"
          },
          {
            name: "Application mobile",
            detail: "Android et iPhone"
          }
        ]
      },
      {
        title: "Développement IA et chatbot",
        intro: "Des assistants qui répondent à vos clients",
        items: [
          {
            name: "Chatbot",
            detail: "Sur votre site : il répond aux questions fréquentes de vos clients, à toute heure"
          },
          {
            name: "Développement IA",
            detail: "Des outils d’intelligence artificielle sur mesure, intégrés à vos applications"
          }
        ]
      },
      {
        title: "Référencement SEO et GEO",
        intro: "Être trouvé sur Google et par les IA",
        items: [
          {
            name: "SEO",
            detail: "Les mots-clés de votre métier, des pages rapides, le suivi de vos positions sur Google"
          },
          {
            name: "GEO",
            detail: "Des contenus clairs et des données structurées, que ChatGPT, Gemini ou Perplexity peuvent citer"
          }
        ]
      }
    ],
    forWho: [
      {
        sect: "gc",
        who: "Grands comptes",
        what: "Application web et back-office métier"
      },
      {
        sect: "inst",
        who: "Institutions et ONG",
        what: "Site vitrine bilingue, français et anglais"
      },
      {
        sect: "com",
        who: "Restaurants et commerces",
        what: "Site marchand, commande WhatsApp, lien Wave"
      },
      {
        sect: "immo",
        who: "Promoteurs et agences immobilières",
        what: "Landing page de programme"
      }
    ],
    measures: [
      "Disponibilité du site",
      "Visites et demandes",
      "Délais de livraison suivis",
      "Positions sur Google et citations par les IA"
    ],
    method: "Dans notre méthode, ce pôle porte l’étape <b>3 · Développement</b> : nous développons, intégrons et sécurisons vos outils : site, boutique, application.",
    faq: [
      {
        q: "Comment sont gérés le nom de domaine et l’hébergement ?",
        a: "Ils sont chiffrés à part, dans votre devis. Un suivi mensuel couvre les mises à jour et les sauvegardes."
      },
      {
        q: "Peut-on encaisser par Wave ?",
        a: "Oui : commande sur WhatsApp et lien Wave sur nos boutiques en ligne."
      },
      {
        q: "Mon site peut-il être en anglais ?",
        a: "Oui : nos sites vitrines se font en français, en anglais et en wolof."
      }
    ],
    realisations: false,
    demos: [
      "rendu-rose-des-sables",
      "rendu-terrasses"
    ]
  }
];

export function pole(n: number): Pole {
  return POLES[n - 1];
}
