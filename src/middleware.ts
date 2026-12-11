import { defineMiddleware } from 'astro:middleware';
import { typo } from './lib/typo';

// Passe chaque page générée par la typographie française (src/lib/typo.ts), comme le générateur de la v5.
// Les fichiers texte (robots.txt, sitemap.xml, llms.txt) et la fiche LogCard (/fiche/) ne sont pas touchés.
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const type = response.headers.get('content-type') ?? '';
  if ((type && !type.includes('text/html')) || context.url.pathname.startsWith('/fiche/')) return response;
  const html = await response.text();
  return new Response(typo(html), { status: response.status, statusText: response.statusText, headers: response.headers });
});
