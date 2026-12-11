// Formules des prestations (pastilles des pages Communication et Développement informatique).
import type { Tier } from './poles';

export const FORMULES: Record<Tier, { label: string; text: string }> = {
  E: { label: 'Essentiel', text: 'vous fournissez, on met en forme' },
  P: { label: 'Pro', text: 'nous créons pour vous' },
  X: { label: 'Premium', text: 'sur mesure, avec suivi' },
};
