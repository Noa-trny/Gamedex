import { useCallback, useEffect, useState } from 'react';

interface UseAsyncResult<T> {
  data: T | null;
  isLoading: boolean;
  isError: boolean;
  retry: () => void;
}

// petit hook générique pour un fetch ponctuel (data / loading / error + retry)
export const useAsync = <T>(
  factory: () => Promise<T>,
  deps: ReadonlyArray<unknown>,
): UseAsyncResult<T> => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let active = true;
    // on (ré)affiche le chargement au lancement de la requête
    /* eslint-disable react-hooks/set-state-in-effect */
    setIsLoading(true);
    setIsError(false);
    /* eslint-enable react-hooks/set-state-in-effect */

    factory()
      .then((result) => {
        if (active) setData(result);
      })
      .catch(() => {
        if (active) setIsError(true);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    // active = false évite de mettre à jour l'état d'un appel périmé
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadToken]);

  const retry = useCallback(() => setReloadToken((token) => token + 1), []);

  return { data, isLoading, isError, retry };
};
