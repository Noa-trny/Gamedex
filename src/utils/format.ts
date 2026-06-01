// formate une date ISO en date française lisible
export const formatReleaseDate = (iso: string | null): string => {
  if (!iso) return 'Date inconnue';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Date inconnue';
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
};

// convertit le pourcentage RAWG ("42.50") en nombre borné entre 0 et 100
export const parsePercent = (value: string): number => {
  const parsed = Number.parseFloat(value);
  if (Number.isNaN(parsed)) return 0;
  return Math.min(100, Math.max(0, parsed));
};

// couleur du badge selon le score Metacritic
export const metacriticTone = (
  score: number,
): 'good' | 'medium' | 'bad' => {
  if (score >= 75) return 'good';
  if (score >= 50) return 'medium';
  return 'bad';
};

// noms de plateformes sans doublons
export const uniquePlatformNames = (
  slots: { platform: { name: string } }[] | null | undefined,
): string[] => {
  if (!slots) return [];
  return [...new Set(slots.map((slot) => slot.platform.name))];
};
