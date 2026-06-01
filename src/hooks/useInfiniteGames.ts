import { useCallback, useEffect, useRef, useState } from 'react';
import { rawgService } from '@/api/rawgService';
import { env } from '@/config/env';
import type { Game, GamesQuery } from '@/types';

export type GameFilters = Omit<GamesQuery, 'page' | 'page_size'>;

interface UseInfiniteGamesResult {
  games: Game[];
  isLoading: boolean;
  isLoadingMore: boolean;
  isError: boolean;
  hasMore: boolean;
  totalCount: number;
  loadMore: () => void;
  retry: () => void;
}

// charge les jeux page par page pour le scroll infini, et recharge depuis
// la page 1 quand les filtres changent
export const useInfiniteGames = (
  filters: GameFilters,
): UseInfiniteGamesResult => {
  const [games, setGames] = useState<Game[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isError, setIsError] = useState(false);

  // filtres dans une ref pour garder fetchPage stable
  const filtersRef = useRef(filters);
  useEffect(() => {
    filtersRef.current = filters;
  });

  const controllerRef = useRef<AbortController | null>(null);
  const filtersKey = JSON.stringify(filters);

  const fetchPage = useCallback(
    async (pageToLoad: number, mode: 'replace' | 'append') => {
      // on annule la requête précédente pour ne pas afficher de vieux résultats
      controllerRef.current?.abort();
      const controller = new AbortController();
      controllerRef.current = controller;

      if (mode === 'replace') {
        setIsLoading(true);
      } else {
        setIsLoadingMore(true);
      }
      setIsError(false);

      try {
        const data = await rawgService.getGames(
          { ...filtersRef.current, page: pageToLoad, page_size: env.pageSize },
          controller.signal,
        );
        setGames((prev) =>
          mode === 'replace' ? data.results : [...prev, ...data.results],
        );
        setTotalCount(data.count);
        setHasMore(Boolean(data.next));
        setPage(pageToLoad);
      } catch {
        if (!controller.signal.aborted) setIsError(true);
      } finally {
        if (controllerRef.current === controller) {
          setIsLoading(false);
          setIsLoadingMore(false);
        }
      }
    },
    [],
  );

  useEffect(() => {
    // première page, et rechargement à chaque changement de filtres
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchPage(1, 'replace');
    return () => controllerRef.current?.abort();
  }, [filtersKey, fetchPage]);

  const loadMore = useCallback(() => {
    if (isLoading || isLoadingMore || !hasMore) return;
    void fetchPage(page + 1, 'append');
  }, [isLoading, isLoadingMore, hasMore, page, fetchPage]);

  const retry = useCallback(() => {
    void fetchPage(1, 'replace');
  }, [fetchPage]);

  return {
    games,
    isLoading,
    isLoadingMore,
    isError,
    hasMore,
    totalCount,
    loadMore,
    retry,
  };
};
