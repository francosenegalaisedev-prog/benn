// Réglages du site benn : changez une valeur ici, puis relancez `npm run build`.
// Tout le site suit : liens d'appel et WhatsApp, pied de page, données structurées, sitemap, llms.txt, fiche LogCard.

/** Adresse du site, sans barre finale. Même valeur que `site` dans astro.config.mjs. */
export const DOMAINE = 'https://benn.sn';

/** Numéro unique de La Franco-Sénégalaise, pour l'appel et WhatsApp ; les demandes sont ensuite redistribuées vers les marques. */
export const TEL = '+221 71 187 43 43';
export const TEL_E164 = TEL.replace(/\s+/g, '');        // +221711874343 (données structurées)
export const TEL_URI = `tel:${TEL_E164}`;               // liens d'appel
export const WA_NUM = TEL_E164.replace('+', '');        // 221711874343 (liens wa.me)

/** Adresse qui reçoit les demandes par e-mail. Vide : le bouton « Envoyer par e-mail » des formulaires est masqué. */
export const EMAIL = 'contact@lafrancosenegalaise.com';

/** Facultatif : adresse d'un script qui reçoit aussi les formulaires en POST (exemple : serveur/contact.php du kit). Vide : rien n'est envoyé. */
export const FORM_ENDPOINT = '';

/** Cl� Web3Forms pour l'envoi direct par e-mail (https://web3forms.com). */
export const WEB3FORMS_KEY = '';

export const SLOGAN = 'Première agence phygitale au Sénégal';
export const ADRESSE = 'Saly Niakh Niakhal, Mbour';

/** Fiche LogCard de benn : cible des QR codes (src/pages/fiche/index.html.ts). */
export const FICHE_URL = `${DOMAINE}/fiche/`;
export const LOGCARD_URL = 'https://logcard.io';

/** Société éditrice (pied de page, page L'agence, données structurées). */
export const SOCIETE = {
  nom: 'La Franco Sénégalaise',
  forme: 'SAS',
  rccm: 'SN.MBR.2026.B.4000',
  ninea: '013488045',
  siege: 'Niakh Niakhal, Saly, Sénégal',
};

/** Messages WhatsApp préremplis. */
export const WA_DEFAUT = 'Bonjour benn, je vous écris depuis votre site.';
export const WA_GC = 'Bonjour, je vous contacte au sujet du programme grands comptes.';
export const WA_TARIFS = 'Bonjour benn, je souhaite recevoir votre liste de prestations 2027.';

/** Lien WhatsApp avec un message prérempli (même encodage que la v5 testée). */
export function wa(message = WA_DEFAUT): string {
  const text = encodeURIComponent(message)
    .replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase())
    .replace(/%2F/g, '/');
  return `https://wa.me/${WA_NUM}?text=${text}`;
}

/** Remplit les repères des données (bx.json, llms, fiche, textes de référencement) avec les réglages ci-dessus. */
export function fill(s: string): string {
  return s
    .replaceAll('__DOMAINE__', DOMAINE)
    .replaceAll('__TEL_E164__', TEL_E164)
    .replaceAll('__TEL__', TEL)
    .replaceAll('__WA__', WA_NUM)
    .replaceAll('__EMAIL__', EMAIL);
}
