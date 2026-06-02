import { useMemo } from 'react';
import { Button, Spinner } from '@/components/atoms';
import { GameCardSkeleton, StateMessage } from '@/components/molecules';
import { FilterBar } from '@/components/organisms/FilterBar/FilterBar';
import { GameGrid } from '@/components/organisms/GameGrid/GameGrid';
import { useDebounce } from '@/hooks/useDebounce';
import { useFilterOptions } from '@/hooks/useFilterOptions';
import { useGameFilters } from '@/hooks/useGameFilters';
import { useInfiniteGames, type GameFilters } from '@/hooks/useInfiniteGames';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import styles from './GameBrowser.module.css';

interface GameBrowserProps {
  publisherId?: string; // limite les résultats à un éditeur
  showSearch?: boolean;
}

const SKELETON_COUNT = 8;

// barre de filtres + grille paginée en scroll infini.
// réutilisé par la page d'accueil et la page éditeur (même design)
export const GameBrowser = ({
  publisherId,
  showSearch = true,
}: GameBrowserProps) => {
  const filters = useGameFilters();
  const { data: options } = useFilterOptions();
  const debouncedSearch = useDebounce(filters.state.search, 450);

  const query = useMemo<GameFilters>(
    () => ({
      search: debouncedSearch || undefined,
      parent_platforms: filters.state.platforms.length
        ? filters.state.platforms.join(',')
        : undefined,
      stores: filters.state.stores.length
        ? filters.state.stores.join(',')
        : undefined,
      ordering: filters.state.ordering || undefined,
      publishers: publisherId || undefined,
    }),
    [
      debouncedSearch,
      filters.state.platforms,
      filters.state.stores,
      filters.state.ordering,
      publisherId,
    ],
  );

  const {
    games,
    isLoading,
    isLoadingMore,
    isError,
    hasMore,
    totalCount,
    loadMore,
    retry,
  } = useInfiniteGames(query);

  const sentinelRef = useInfiniteScroll<HTMLDivElement>({
    hasMore,
    isLoading: isLoading || isLoadingMore,
    onLoadMore: loadMore,
  });

  return (
    <div className={styles.browser}>
      <aside className={styles.sidebar}>
        <FilterBar
          options={options}
          state={filters.state}
          isActive={filters.isActive}
          onSearchChange={filters.setSearch}
          onTogglePlatform={filters.togglePlatform}
          onToggleStore={filters.toggleStore}
          onOrderingChange={filters.setOrdering}
          onReset={filters.reset}
          showSearch={showSearch}
        />
      </aside>

      <div className={styles.content}>
        {!isLoading && !isError && (
          <p className={styles.count} aria-live="polite">
            {totalCount.toLocaleString('fr-FR')} jeu(x) trouvé(s)
          </p>
        )}

        {isLoading ? (
          <ul className={styles.skeletonGrid} aria-hidden="true">
            {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
              <li key={index}>
                <GameCardSkeleton />
              </li>
            ))}
          </ul>
        ) : isError ? (
          <StateMessage
            title="Impossible de charger les jeux"
            description="Une erreur est survenue lors de la communication avec RAWG."
            action={<Button onClick={retry}>Réessayer</Button>}
          />
        ) : games.length === 0 ? (
          <StateMessage
            title="Aucun jeu trouvé"
            description="Essayez d'élargir ou de réinitialiser vos filtres."
          />
        ) : (
          <>
            <GameGrid games={games} />

            {isLoadingMore && (
              <div className={styles.loadingMore}>
                <Spinner label="Chargement de plus de jeux…" />
              </div>
            )}

            {/* sentinelle observée pour le scroll infini */}
            <div ref={sentinelRef} className={styles.sentinel} aria-hidden="true" />

            {hasMore && !isLoadingMore && (
              <div className={styles.loadMoreFallback}>
                <Button variant="secondary" onClick={loadMore}>
                  Charger plus de jeux
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
