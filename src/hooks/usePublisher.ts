import { rawgService } from '@/api/rawgService';
import { useAsync } from './useAsync';
import type { Publisher } from '@/types';

// charge le profil d'un éditeur par son id
export const usePublisher = (id: string | undefined) =>
  useAsync<Publisher>(() => {
    if (!id) throw new Error("Identifiant d'éditeur manquant.");
    return rawgService.getPublisher(id);
  }, [id]);
