// RÃ©glages du site benn : changez une valeur ici, puis relancez `npm run build`.
// Tout le site suit : liens d'appel et WhatsApp, pied de page, donnÃ©es structurÃ©es, sitemap, llms.txt, fiche LogCard.

/** Adresse du site, sans barre finale. MÃªme valeur que `site` dans astro.config.mjs. */
export const DOMAINE = 'https://benn.sn';

/** NumÃ©ro unique de La Franco-SÃ©nÃ©galaise, pour l'appel et WhatsApp ; les demandes sont ensuite redistribuÃ©es vers les marques. */
export const TEL = '+221 71 187 43 43';
export const TEL_E164 = TEL.replace(/\s+/g, '');        // +221711874343 (donnÃ©es structurÃ©es)
export const TEL_URI = `tel:${TEL_E164}`;               // liens d'appel
export const WA_NUM = TEL_E164.replace('+', '');        // 221711874343 (liens wa.me)

/** Adresse qui reÃ§oit les demandes par e-mail. Vide : le bouton Â« Envoyer par e-mail Â» des formulaires est masquÃ©. */
export const EMAIL = 'contact@lafrancosenegalaise.com';

/** Facultatif : adresse d'un script qui reÃ§oit aussi les formulaires en POST (exemple : serveur/contact.php du kit). Vide : rien n'est envoyÃ©. */
export const FORM_ENDPOINT = '';

/** Clé Web3Forms pour l'envoi direct par e-mail (https://web3forms.com). */
export const WEB3FORMS_KEY = '';

export const SLOGAN = 'PremiÃ¨re agence phygitale au SÃ©nÃ©gal';
export const ADRESSE = 'Saly Niakh Niakhal, Mbour';

/** Fiche LogCard de benn : cible des QR codes (src/pages/fiche/index.html.ts). */
export const FICHE_URL = `${DOMAINE}/fiche/`;
export const LOGCARD_URL = 'https://logcard.io';

/** SociÃ©tÃ© Ã©ditrice (pied de page, page L'agence, donnÃ©es structurÃ©es). */
export const SOCIETE = {
  nom: 'La Franco SÃ©nÃ©galaise',
  forme: 'SAS',
  rccm: 'SN.MBR.2026.B.4000',
  ninea: '013488045',
  siege: 'Niakh Niakhal, Saly, SÃ©nÃ©gal',
};

/** Messages WhatsApp prÃ©remplis. */
export const WA_DEFAUT = 'Bonjour benn, je vous Ã©cris depuis votre site.';
export const WA_GC = 'Bonjour, je vous contacte au sujet du programme grands comptes.';
export const WA_TARIFS = 'Bonjour benn, je souhaite recevoir votre liste de prestations 2027.';

/** Lien WhatsApp avec un message prÃ©rempli (mÃªme encodage que la v5 testÃ©e). */
export function wa(message = WA_DEFAUT): string {
  const text = encodeURIComponent(message)
    .replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase())
    .replace(/%2F/g, '/');
  return `https://wa.me/${WA_NUM}?text=${text}`;
}

/** Remplit les repÃ¨res des donnÃ©es (bx.json, llms, fiche, textes de rÃ©fÃ©rencement) avec les rÃ©glages ci-dessus. */
export function fill(s: string): string {
  return s
    .replaceAll('__DOMAINE__', DOMAINE)
    .replaceAll('__TEL_E164__', TEL_E164)
    .replaceAll('__TEL__', TEL)
    .replaceAll('__WA__', WA_NUM)
    .replaceAll('__EMAIL__', EMAIL);
}
