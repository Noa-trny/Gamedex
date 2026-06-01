import { rawgService } from '@/api/rawgService';
import { useAsync } from './useAsync';
import type { Achievement, GameDetails, GameTrailer } from '@/types';

export interface GameDetailsBundle {
  details: GameDetails;
  achievements: Achievement[];
  trailers: GameTrailer[];
}

// charge les détails du jeu + ses succès + ses trailers en parallèle
export const useGameDetails = (id: string | undefined) =>
  useAsync<GameDetailsBundle>(async () => {
    if (!id) throw new Error('Identifiant de jeu manquant.');

    // succès et trailers optionnels : on tolère leur absence (liste vide)
    const [details, achievements, trailers] = await Promise.all([
      rawgService.getGameDetails(id),
      rawgService.getGameAchievements(id).catch(() => ({ results: [] })),
      rawgService.getGameTrailers(id).catch(() => ({ results: [] })),
    ]);

    return {
      details,
      achievements: achievements.results,
      trailers: trailers.results,
    };
  }, [id]);
