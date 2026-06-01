import { useContext } from 'react';
import { FavoritesContext } from '@/context/favoritesContext';

// accès au contexte des favoris (erreur si utilisé hors du provider)
export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error(
      'useFavorites doit être utilisé dans un FavoritesProvider.',
    );
  }
  return context;
};
