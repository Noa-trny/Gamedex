import { createContext } from 'react';
import type { FavoriteGame } from '@/types';

export interface FavoritesContextValue {
  favorites: FavoriteGame[];
  count: number;
  isFavorite: (id: number) => boolean;
  toggleFavorite: (game: FavoriteGame) => void;
  removeFavorite: (id: number) => void;
  clearFavorites: () => void;
}

// null par défaut pour pouvoir détecter une utilisation hors provider
export const FavoritesContext = createContext<FavoritesContextValue | null>(
  null,
);
