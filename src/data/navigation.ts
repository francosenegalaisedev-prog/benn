// Menu principal (en-tête et menu mobile). « page » est la valeur de data-page sur <main> : l'entrée de la page ouverte
// reçoit aria-current="page". Les pôles viennent de src/data/poles.ts.

export const NAV: { href: string; label: string; page: string }[] = [
  { href: 'agence.html', label: 'L’agence', page: 'agence' },
  { href: 'grands-comptes.html', label: 'Grands comptes', page: 'gc' },
  { href: 'realisations.html', label: 'Réalisations', page: 'realisations' },
  { href: 'contact.html', label: 'Contact', page: 'contact' },
];
