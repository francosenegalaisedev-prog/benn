// Données structurées schema.org (JSON-LD) : construites depuis la config et les données, donc toujours à jour.
// Chaque page assemble les blocs qui la concernent et les passe à BaseLayout (prop « jsonld »).
import { DOMAINE, EMAIL, SLOGAN, SOCIETE, TEL_E164 } from '../config';
import type { FaqItem, Pole } from '../data/poles';
import { POLES } from '../data/poles';
import { stripTags } from './typo';

type Node = Record<string, unknown>;
const ID = `${DOMAINE}/#benn`;
const SENEGAL = { '@type': 'Country', name: 'Sénégal' };

export function pageUrl(file: string): string {
  return file === 'index.html' ? `${DOMAINE}/` : `${DOMAINE}/${file}`;
}

/** L'agence (sur toutes les pages). */
export function organisation(): Node {
  const contact: Node = {
    '@type': 'ContactPoint',
    telephone: TEL_E164,
    contactType: 'customer service',
    areaServed: 'SN',
    availableLanguage: ['fr', 'wo', 'en'],
  };
  if (EMAIL) contact.email = EMAIL;
  const org: Node = {
    '@type': 'ProfessionalService',
    '@id': ID,
    name: 'benn',
    url: `${DOMAINE}/`,
    logo: `${DOMAINE}/img/benn-icone.png`,
    image: `${DOMAINE}/img/benn-partage.jpg`,
    slogan: SLOGAN,
    description:
      'Agence de communication phygitale à Saly, au Sénégal : marketing phygital, audiovisuel, communication et community management, dispositifs phygitaux, développement informatique et référencement SEO et GEO.',
    telephone: TEL_E164,
    contactPoint: [contact],
    knowsLanguage: ['fr', 'wo', 'en'],
    areaServed: SENEGAL,
    address: { '@type': 'PostalAddress', streetAddress: 'Niakh Niakhal', addressLocality: 'Saly', addressRegion: 'Mbour', addressCountry: 'SN' },
    knowsAbout: [
      'Marketing phygital',
      'Communication',
      'Community management',
      'Audiovisuel',
      'Prises de vue par drone',
      'Identité visuelle',
      'Supports à QR code',
      'Création de sites web',
      'Applications web et mobiles',
      'Chatbots',
      'Référencement naturel (SEO)',
      'Référencement dans les IA (GEO)',
    ],
    parentOrganization: {
      '@type': 'Organization',
      name: `${SOCIETE.nom} ${SOCIETE.forme}`,
      identifier: [
        { '@type': 'PropertyValue', propertyID: 'RCCM', value: SOCIETE.rccm },
        { '@type': 'PropertyValue', propertyID: 'NINEA', value: SOCIETE.ninea },
      ],
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Les cinq pôles de benn',
      itemListElement: POLES.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.name, url: pageUrl(`${p.slug}.html`) } })),
    },
  };
  if (EMAIL) org.email = EMAIL;
  return org;
}

/** Le site (accueil). */
export function siteWeb(): Node {
  return { '@type': 'WebSite', '@id': `${DOMAINE}/#site`, name: 'benn', url: `${DOMAINE}/`, inLanguage: 'fr-SN', publisher: { '@id': ID } };
}

/** Fil d'Ariane et service d'une page de pôle. */
export function poleNodes(p: Pole): Node[] {
  const url = pageUrl(`${p.slug}.html`);
  return [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${DOMAINE}/` },
        { '@type': 'ListItem', position: 2, name: 'Nos pôles', item: `${DOMAINE}/#poles` },
        { '@type': 'ListItem', position: 3, name: p.name, item: url },
      ],
    },
    { '@type': 'Service', name: p.name, description: p.mission, url, provider: { '@id': ID }, areaServed: SENEGAL },
  ];
}

/** Service « Référencement SEO et GEO » (page Développement informatique, section #referencement). */
export function serviceReferencement(): Node {
  return {
    '@type': 'Service',
    name: 'Référencement SEO et GEO',
    serviceType: 'Référencement naturel (SEO) et référencement dans les IA (GEO)',
    description:
      'Être trouvé sur Google et par les IA : mots-clés du métier, pages rapides, suivi des positions, contenus clairs et données structurées.',
    url: pageUrl('developpement-informatique.html#referencement'),
    provider: { '@id': ID },
    areaServed: SENEGAL,
  };
}

/** Questions fréquentes affichées sur la page. */
export function faqPage(faq: FaqItem[]): Node {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) } })),
  };
}
