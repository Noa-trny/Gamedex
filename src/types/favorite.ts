import type { Game } from './game';

// ce qu'on garde d'un jeu en favori : juste de quoi afficher une carte
export type FavoriteGame = Pick<
  Game,
  | 'id'
  | 'slug'
  | 'name'
  | 'background_image'
  | 'released'
  | 'rating'
  | 'metacritic'
  | 'platforms'
  | 'genres'
>;
