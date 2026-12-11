import type { APIRoute } from 'astro';
import { EMAIL, fill } from '../config';
import text from '../data/llms.txt?raw';

// Présentation courte de benn pour les assistants IA (ChatGPT, Claude, Perplexity, Gemini), liée depuis chaque page.
export const GET: APIRoute = () =>
  new Response(fill(text).replace('@@EMAIL@@\n', EMAIL ? `- E-mail : ${EMAIL}\n` : ''), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
