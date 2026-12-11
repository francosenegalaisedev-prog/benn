# benn · site v5 · Astro 7 + Tailwind 4

Site de benn, première agence phygitale au Sénégal (https://benn.sn). Onze pages, mêmes adresses que la v5 testée
(`index.html`, `marketing-phygital.html`, `contact.html`…), rendu identique.

## Démarrer

Node 22.23.4 ou plus récent.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # site statique dans dist/, à déposer tel quel
npm run preview   # sert dist/ pour vérifier le build
```

Hébergement : Vercel (`vercel.json`), Netlify, Apache (`public/.htaccess`, copié dans `dist/`) ou Nginx (kit développeur, dossier `serveur/`).

## Organisation

```
src/
  config.ts              Domaine, téléphone et WhatsApp, e-mail des formulaires, société, messages WhatsApp
  middleware.ts          Typographie française appliquée à chaque page (voir plus bas)
  layouts/BaseLayout.astro   <head> (SEO, partage, JSON-LD), en-tête, <main>, pied de page, scripts
  pages/
    index.astro          Accueil (une section = un composant de components/home/)
    [pole].astro         Les cinq pages de pôle, générées depuis data/poles.ts
    realisations.astro, agence.astro, grands-comptes.astro, contact.astro, 404.astro
    robots.txt.ts, sitemap.xml.ts, llms.txt.ts, llms-full.txt.ts, fiche/index.html.ts
  components/
    layout/              Loader, Header, MobileMenu, Footer, FichePanel, SearchDialog, Lightbox, SiteScripts
    ui/                  Briques communes : SectionHead, PageHero, FaqSection, CtaBand, Steps, ValueList, OutBox, Icon, LogCardBand
    home/                Sections de l'accueil
    pole/                Sections des pages de pôle
    media/               Tuile de réalisation, carte de démonstration
    forms/               Devis, grands comptes, candidature
    dispositifs/         Configurateur « Votre enseigne connectée » (accueil et pôle 4)
    agence/, contact/, grands-comptes/   Blocs propres à une page
    art/                 Logotype SVG, QR codes
  data/                  Tous les contenus : textes, listes, réalisations, SEO
  lib/                   seo.ts (données structurées), typo.ts (typographie)
  styles/
    global.css           Entrée Tailwind : couches, jetons benn (@theme), variantes dark: et light:
    site/                Classes des composants partagés, écrites en Tailwind (@apply), 29 fichiers numérotés
public/
  img/, realisations/, fonts/, fiche/media/   Images, vidéos, polices
  js/                    site.js, v3.js, medias.js, qr.js (scripts du site, servis tels quels)
  medias.json            Remplacement des images et vidéos sans toucher au code (LISEZMOI-MEDIAS.md)
```

## Où changer quoi

| Pour changer… | Fichier |
| --- | --- |
| Domaine, numéro, WhatsApp, e-mail des demandes, envoi des formulaires vers un serveur | `src/config.ts` |
| Textes, prestations, FAQ, images d'un pôle | `src/data/poles.ts` (la page, la carte de l'accueil, le menu et la liste du devis suivent) |
| Listes de l'accueil (parcours, objectifs, métiers, atouts grands comptes) | `src/data/home.ts` |
| Textes uniques d'une section (titres, accroches) | le composant de la section |
| Réalisations (photos, vidéos) et démonstrations | `src/data/realisations.ts`, `src/data/demos.ts`, fichiers dans `public/` |
| Équipe, valeurs, chiffres | `src/data/agence.ts` |
| Titre et description de chaque page | `src/data/seo.ts` |
| Données structurées (agence, services, FAQ) | `src/lib/seo.ts` : les FAQ et les services suivent les données, rien à recopier |
| Menu | `src/data/navigation.ts` (pôles : `src/data/poles.ts`) |
| Date du sitemap | `LASTMOD` dans `src/pages/sitemap.xml.ts` |

## Styles : Tailwind 4

Tout le style du site est écrit en Tailwind 4 (`@tailwindcss/vite`), avec le rendu exact de la v5 :

- **Jetons benn** dans `src/styles/global.css` (`@theme`) : couleurs, police, points de rupture (tableau plus bas).
- **Sections propres à une page** : leurs utilitaires sont dans le composant, par exemple `components/pole/Referencement.astro`,
  `components/home/PolesCarousel.astro`, `components/layout/Footer.astro`.
- **Composants partagés et états du JavaScript** (boutons, pastilles, bandes, en-tête, cartes, carrousels, formulaires,
  fenêtres, animations) : des classes (`.btn`, `.chip`, `.band`, `.hd`…) écrites en utilitaires avec `@apply` dans
  `src/styles/site/`. Un bouton garde ainsi `class="btn"` au lieu de vingt utilitaires répétés sur chaque bouton, et les
  scripts de `public/js/` retrouvent les classes qu'ils posent ou qu'ils lisent.
- 85 % des déclarations sont des utilitaires Tailwind. Restent en CSS, dans les mêmes règles : transitions, transformations,
  animations, dégradés, ombres, variables, `!important`, et quelques raccourcis gardés pour l'exactitude du rendu.

Les fichiers de `src/styles/site/` sont chargés dans l'ordre de leur numéro (`global.css`), qui suit l'ordre de la v5 : à
spécificité égale, une règle plus bas l'emporte. Pour modifier un composant partagé, cherchez sa classe dans
`src/styles/site/` (plusieurs fichiers peuvent la retoucher, du général aux retouches) ; pour une section propre, modifiez
les utilitaires dans son composant. Les utilitaires du balisage passent devant les classes de `site/` (couche `utilities`
après `components`). Pas de « preflight » Tailwind : `site/01-fondations.css` contient la remise à zéro de la v5.
Ne donnez pas à une classe maison le nom d'un utilitaire Tailwind (`hidden`, `fixed`, `grid`…) : Tailwind lit tout le projet
et l'utilitaire, plus fort, s'appliquerait à sa place.

Jetons disponibles (ils suivent le thème clair ou sombre, sans `dark:`) :

| Utilitaires | Couleur |
| --- | --- |
| `bg-fond`, `bg-fond-doux`, `bg-surface` | fonds |
| `text-encre`, `text-encre-douce` | textes |
| `border-filet` | filets et bordures |
| `text-benn-orange`, `bg-benn-ocre`, `…-benn-terracotta`, `…-benn-vert`, `…-benn-indigo` | couleurs de la marque |
| `text-p1` … `text-p5` | couleur d'un pôle |
| `text-pole`, `bg-pole`, `border-pole` | couleur du pôle de la section (attribut `data-p="1…5"` sur un parent) |
| `text-(--creme-fixe)`, `bg-(--encre-fixe)`… | autres variables de la v5, par la syntaxe `(--variable)` de Tailwind |

Police : `font-sans` = Poppins benn. Points de rupture de la v5 : `sm` 560 px, `md` 760 px, `lg` 1040 px (aussi dans les
`@media` de `site/`, par `theme(--breakpoint-md)`). `dark:` et `light:` suivent le thème choisi sur le site (attribut
`data-theme`).

## Typographie

`src/middleware.ts` ajoute à la génération les espaces insécables de la typographie française (avant « : ? ! ; » et dans
les guillemets « »), dans le texte des pages seulement. Écrivez les contenus avec des espaces normales.

## Scripts

`public/js/` contient les scripts de la v5, chargés tels quels (`SiteScripts.astro`) : thème, menu, recherche, carrousels,
formulaires, configurateur, fenêtre des photos. Ce sont des scripts classiques qui partagent `window.BD` (réglages,
`src/data/bd.json` + `src/config.ts`) et `window.BX` (index de la recherche, `src/data/bx.json`) : ne pas les passer en modules.
Ils s'appuient sur les classes et les identifiants du balisage : en changeant un composant, garder les `id`, `data-*` et
classes utilisés par ces scripts.

## Fiche LogCard et QR codes

`/fiche/` est la fiche LogCard de benn (`src/data/fiche.html`, images dans `public/fiche/media/`), ouverte dans le volet
du téléphone et par les QR codes. Les QR codes de `components/art/` pointent vers `https://benn.sn/fiche/` : à régénérer
si le domaine change. Le configurateur, lui, calcule son QR code dans la page (`qr.js`).

## Contrôles faits avant livraison

- Contenu et balisage : chaque page rendue a été comparée à la v5 testée, élément par élément, hors attributs `class` :
  identiques (11 pages, robots.txt, sitemap.xml, llms.txt, llms-full.txt, fiche).
- Styles : CSS compilée par Tailwind 4.3.3, puis styles calculés par le navigateur comparés à ceux de la v5 pour chaque
  élément (et ses `::before`, `::after`) des 11 pages, en thème sombre et clair, à 390 (téléphone tactile compris), 760,
  1020 et 1440 px de large : identiques. Seule la marge du conteneur de la section « phygital » de l'accueil change d'un
  chargement à l'autre, sur la v5 comme ici.
- Captures pixel à pixel des 11 pages, sombre et clair sur ordinateur, sombre sur téléphone : identiques à la v5. Un passage
  a montré un écart d'un ton (5 sur 255) sur les coins arrondis de deux cartes, absent des passages suivants : c'est le
  rendu du navigateur, pas le code.
- `npm install` et `astro build` n'ont pas pu être lancés dans l'environnement de préparation (pas d'accès au registre npm) :
  faites un premier `npm run build` et comparez `dist/` au dossier `site-statique/` du kit avant la mise en ligne.
  Si npm signale un conflit de versions entre Astro et Tailwind : `npm install tailwindcss@latest @tailwindcss/vite@latest`.
