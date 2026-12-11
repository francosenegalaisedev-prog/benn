import type { APIRoute } from 'astro';
import { POLES } from '../data/poles';
import { pageUrl } from '../lib/seo';

const LASTMOD = '2026-12-10';   // date de la dernière mise à jour du contenu : à changer à chaque mise en ligne
const FILES = ['index.html', ...POLES.map((p) => `${p.slug}.html`), 'realisations.html', 'agence.html', 'grands-comptes.html', 'contact.html'];

export const GET: APIRoute = () => {
  const urls = FILES.map((f) => ` <url><loc>${pageUrl(f)}</loc><lastmod>${LASTMOD}</lastmod></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
