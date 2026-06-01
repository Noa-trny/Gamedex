import { httpClient } from './httpClient';
import type {
  Achievement,
  Game,
  GameDetails,
  GameTrailer,
  GamesQuery,
  PaginatedResponse,
  ParentPlatform,
  Publisher,
  Store,
} from '@/types';

// regroupe les appels aux endpoints RAWG utilisés par l'app
export const rawgService = {
  async getGames(
    query: GamesQuery,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<Game>> {
    const { data } = await httpClient.get<PaginatedResponse<Game>>('/games', {
      params: query,
      signal,
    });
    return data;
  },

  async getGameDetails(id: number | string): Promise<GameDetails> {
    const { data } = await httpClient.get<GameDetails>(`/games/${id}`);
    return data;
  },

  async getGameAchievements(
    id: number | string,
  ): Promise<PaginatedResponse<Achievement>> {
    const { data } = await httpClient.get<PaginatedResponse<Achievement>>(
      `/games/${id}/achievements`,
      { suppressErrorToast: true },
    );
    return data;
  },

  async getGameTrailers(
    id: number | string,
  ): Promise<PaginatedResponse<GameTrailer>> {
    const { data } = await httpClient.get<PaginatedResponse<GameTrailer>>(
      `/games/${id}/movies`,
      { suppressErrorToast: true },
    );
    return data;
  },

  // familles de plateformes (PC, PlayStation...) pour le filtre
  async getParentPlatforms(): Promise<PaginatedResponse<ParentPlatform>> {
    const { data } = await httpClient.get<PaginatedResponse<ParentPlatform>>(
      '/platforms/lists/parents',
    );
    return data;
  },

  async getStores(): Promise<PaginatedResponse<Store>> {
    const { data } = await httpClient.get<PaginatedResponse<Store>>('/stores');
    return data;
  },

  async getPublisher(id: number | string): Promise<Publisher> {
    const { data } = await httpClient.get<Publisher>(`/publishers/${id}`);
    return data;
  },
};
