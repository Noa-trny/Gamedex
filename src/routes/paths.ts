// chemins centralisés pour éviter les chaînes en dur un peu partout
export const paths = {
  home: '/',
  games: '/games',
  gameDetails: (id: number | string = ':id') => `/games/${id}`,
  publisher: (id: number | string = ':id') => `/publisher/${id}`,
  favorites: '/favorites',
} as const;
