// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://benn.sn',     // même adresse que DOMAINE dans src/config.ts
  build: { format: 'file' },   // pages publiées en contact.html, agence.html… : mêmes adresses que la v5
  compressHTML: true,          // Astro 7 passe par défaut à 'jsx' ; on garde la compression HTML classique (rendu de la v5)
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
