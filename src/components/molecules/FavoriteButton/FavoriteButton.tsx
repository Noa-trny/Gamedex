import type { MouseEvent } from 'react';
import { IconButton } from '@/components/atoms';
import { useFavorites } from '@/hooks/useFavorites';
import type { FavoriteGame } from '@/types';

interface FavoriteButtonProps {
  game: FavoriteGame;
  className?: string;
}

const HeartIcon = ({ filled }: { filled: boolean }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="2"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

export const FavoriteButton = ({ game, className }: FavoriteButtonProps) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(game.id);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    // la carte est dans un lien : on empêche la navigation au clic sur le coeur
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(game);
  };

  return (
    <IconButton
      label={
        active
          ? `Retirer « ${game.name} » des favoris`
          : `Ajouter « ${game.name} » aux favoris`
      }
      active={active}
      className={className}
      onClick={handleClick}
      data-testid="favorite-button"
    >
      <HeartIcon filled={active} />
    </IconButton>
  );
};
