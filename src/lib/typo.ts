// Typographie française de la v5, appliquée à chaque page par src/middleware.ts.
// Dans le texte seulement (pas dans les attributs, les scripts, les styles ni le titre de l'onglet) : espace fine insécable avant « ? ! ; »,
// espace insécable avant « : » et à l'intérieur des guillemets « ». Une ligne ne commence donc jamais par l'un de ces signes.
// Les contenus s'écrivent avec des espaces normales.

const NNBSP = ' ';
const NBSP = ' ';

function fixText(t: string): string {
  return t
    .replace(/ ([?!;])/g, `${NNBSP}$1`)
    .replace(/ :(?=\s|$)/g, `${NBSP}:`)
    .replaceAll('« ', `«${NBSP}`)
    .replaceAll(' »', `${NBSP}»`);
}

export function typo(html: string): string {
  return html
    .split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<title\b[\s\S]*?<\/title>)/)
    .map((part) => (/^<(script|style|title)\b/.test(part) ? part : part.replace(/>([^<]+)</g, (_, t: string) => `>${fixText(t)}<`)))
    .join('');
}

/** Texte brut d'un fragment HTML, espaces ordinaires (réponses de FAQ pour les données structurées). */
export function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/[\u00a0\u202f]/g, ' ');
}
