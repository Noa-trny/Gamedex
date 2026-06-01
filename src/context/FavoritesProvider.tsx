import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { toast } from 'react-toastify';
import { FavoritesContext, type FavoritesContextValue } from './favoritesContext';
import { STORAGE_KEYS, storage } from '@/utils/storage';
import type { FavoriteGame } from '@/types';

interface FavoritesProviderProps {
  children: ReactNode;
}

// garde les favoris en state et les recopie dans le localStorage,
// pour qu'ils persistent entre les sessions
export const FavoritesProvider = ({ children }: FavoritesProviderProps) => {
  // on lit le localStorage une seule fois au montage
  const [favorites, setFavorites] = useState<FavoriteGame[]>(() =>
    storage.get<FavoriteGame[]>(STORAGE_KEYS.favorites, []),
  );

  // à chaque changement, on resynchronise le localStorage
  useEffect(() => {
    storage.set(STORAGE_KEYS.favorites, favorites);
  }, [favorites]);

  const isFavorite = useCallback(
    (id: number) => favorites.some((game) => game.id === id),
    [favorites],
  );

  const toggleFavorite = useCallback(
    (game: FavoriteGame) => {
      const alreadyFavorite = favorites.some((g) => g.id === game.id);
      if (alreadyFavorite) {
        setFavorites((current) => current.filter((g) => g.id !== game.id));
        toast.info(`"${game.name}" retiré des favoris`);
      } else {
        setFavorites((current) => [game, ...current]);
        toast.success(`"${game.name}" ajouté aux favoris`);
      }
    },
    [favorites],
  );

  const removeFavorite = useCallback((id: number) => {
    setFavorites((current) => current.filter((g) => g.id !== id));
  }, []);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    toast.info('Liste de favoris vidée');
  }, []);

  const value = useMemo<FavoritesContextValue>(
    () => ({
      favorites,
      count: favorites.length,
      isFavorite,
      toggleFavorite,
      removeFavorite,
      clearFavorites,
    }),
    [favorites, isFavorite, toggleFavorite, removeFavorite, clearFavorites],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};
