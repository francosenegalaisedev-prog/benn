import type { APIRoute } from 'astro';
import { fill } from '../../config';
import page from '../../data/fiche.html?raw';

// La fiche LogCard de benn (exemple affiché dans le téléphone, cible des QR codes), avec le numéro et le domaine de src/config.ts.
// Ses images sont dans public/fiche/media/.
export const GET: APIRoute = () => new Response(fill(page), { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
