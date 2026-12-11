import type { APIRoute } from 'astro';
import { fill } from '../config';
import text from '../data/llms-full.txt?raw';

// Tout le texte du site en un fichier (texte de la v5). Après une modification de contenu, mettre à jour src/data/llms-full.txt.
export const GET: APIRoute = () => new Response(fill(text), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
