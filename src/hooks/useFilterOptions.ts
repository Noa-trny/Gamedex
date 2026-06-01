import { rawgService } from '@/api/rawgService';
import { useAsync } from './useAsync';
import type { ParentPlatform, Store } from '@/types';

export interface FilterOptions {
  platforms: ParentPlatform[];
  stores: Store[];
}

// charge les listes plateformes + stores pour la barre de filtres
export const useFilterOptions = () =>
  useAsync<FilterOptions>(async () => {
    const [platforms, stores] = await Promise.all([
      rawgService.getParentPlatforms(),
      rawgService.getStores(),
    ]);
    return { platforms: platforms.results, stores: stores.results };
  }, []);
