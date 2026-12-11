// Contenus de la v5 testée. Écrivez avec des espaces normales : les espaces insécables avant « : ? ! ; » sont ajoutées
// à la génération par src/middleware.ts.
// Pages Contact et Grands comptes.
import type { FaqItem } from './poles';

export const ETAPES_DEVIS: { title: string; text: string }[] = [
  {
    title: "Vous nous écrivez",
    text: "Sur WhatsApp, par téléphone ou avec le formulaire."
  },
  {
    title: "Nous échangeons",
    text: "Sur place, à l’atelier ou par téléphone, pour comprendre votre besoin."
  },
  {
    title: "Vous recevez un devis écrit",
    text: "Ligne par ligne, délais précisés."
  },
  {
    title: "Nous lançons",
    text: "Acompte de 50 % à la commande, le reste selon le devis."
  }
];

export const ETAPES_GC: { title: string; text: string }[] = [
  {
    title: "Échangez avec un responsable grands comptes",
    text: "Un premier rendez-vous, sur place ou en visio."
  },
  {
    title: "Présentez vos enjeux, vos sites et vos délais",
    text: "Nous partons de votre réalité, site par site."
  },
  {
    title: "Recevez une première orientation de budget",
    text: "Pour décider vite, en toute liberté."
  },
  {
    title: "Puis un devis détaillé, ligne par ligne",
    text: "Chaque support, chaque prestation, chaque délai écrits."
  }
];

export const FAQ_CONTACT: FaqItem[] = [
  {
    q: "Combien coûte un projet ?",
    a: "Chaque projet fait l’objet d’un devis écrit, ligne par ligne, selon votre besoin. Demandez le vôtre, et recevez sur WhatsApp notre liste de prestations 2027."
  },
  {
    q: "Peut-on commencer par un seul service ?",
    a: "Oui. Un logo, une bâche ou une page Google suffit pour commencer ; les autres pôles s’ajoutent quand vous le souhaitez."
  },
  {
    q: "Quels sont les délais ?",
    a: "Ils sont précisés dans chaque devis, à réception complète de vos contenus et de l’acompte."
  },
  {
    q: "Comment se passe le paiement ?",
    a: "Un acompte de 50 % à la commande, le reste en cours de projet et à la livraison, comme indiqué au devis. Par Wave, Orange Money ou virement."
  },
  {
    q: "Où intervenez-vous ?",
    a: "Notre atelier est à Saly Niakh Niakhal. Nous posons sur la Petite Côte ; au-delà, le déplacement est chiffré au devis. Pour le numérique, nous travaillons partout, à distance."
  },
  {
    q: "Vos clients doivent-ils installer une application ?",
    a: "Un scan du QR code, ou le téléphone approché de la puce NFC, suffit : la bonne page s’ouvre aussitôt."
  },
  {
    q: "Utilisez-vous l’intelligence artificielle ?",
    a: "Pour des déclinaisons et certains visuels de projet, toujours signalés « visuel non contractuel ». L’essentiel est tourné sur le terrain, et chaque visage, chaque voix est utilisé avec un accord écrit."
  },
  {
    q: "Et les cartes de visite digitales ?",
    a: "C’est <a href=\"https://logcard.io\" target=\"_blank\" rel=\"noopener\">LogCard</a>, notre marque sœur : cartes de visite digitales et cartes NFC pour vos équipes."
  }
];
