import { useCallback, useMemo, useState } from 'react';

export interface FilterState {
  search: string;
  platforms: string[]; // ids de plateformes (en string)
  stores: string[]; // ids de stores (en string)
  ordering: string; // valeur "ordering" de RAWG
}

const INITIAL_STATE: FilterState = {
  search: '',
  platforms: [],
  stores: [],
  ordering: '',
};

const toggleId = (list: string[], id: string): string[] =>
  list.includes(id) ? list.filter((item) => item !== id) : [...list, id];

// gère l'état des filtres (recherche, plateformes, stores, tri)
export const useGameFilters = () => {
  const [state, setState] = useState<FilterState>(INITIAL_STATE);

  const setSearch = useCallback(
    (search: string) => setState((prev) => ({ ...prev, search })),
    [],
  );

  const togglePlatform = useCallback(
    (id: string) =>
      setState((prev) => ({ ...prev, platforms: toggleId(prev.platforms, id) })),
    [],
  );

  const toggleStore = useCallback(
    (id: string) =>
      setState((prev) => ({ ...prev, stores: toggleId(prev.stores, id) })),
    [],
  );

  const setOrdering = useCallback(
    (ordering: string) => setState((prev) => ({ ...prev, ordering })),
    [],
  );

  const reset = useCallback(() => setState(INITIAL_STATE), []);

  const isActive = useMemo(
    () =>
      state.search !== '' ||
      state.platforms.length > 0 ||
      state.stores.length > 0 ||
      state.ordering !== '',
    [state],
  );

  return {
    state,
    setSearch,
    togglePlatform,
    toggleStore,
    setOrdering,
    reset,
    isActive,
  };
};
