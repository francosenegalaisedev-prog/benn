import type { APIRoute } from 'astro';
import { DOMAINE } from '../config';

// Une seule règle pour tous les robots, moteurs de recherche et assistants IA compris.
export const GET: APIRoute = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${DOMAINE}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
