import axios, {
  AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios';
import { toast } from 'react-toastify';
import { env } from '@/config/env';

declare module 'axios' {
  // permet de couper le toast d'erreur pour les sous-ressources optionnelles
  // (ex: un jeu sans succès renvoie une 404 mais ce n'est pas grave)
  export interface AxiosRequestConfig {
    suppressErrorToast?: boolean;
  }
}

// instance axios unique pour toute l'app
export const httpClient: AxiosInstance = axios.create({
  baseURL: env.rawgBaseUrl,
  timeout: 15_000,
  headers: {
    Accept: 'application/json',
  },
});

httpClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // RAWG s'authentifie via le paramètre ?key sur chaque requête
    config.params = {
      ...config.params,
      key: env.rawgApiKey,
    };
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

const buildErrorMessage = (error: AxiosError): string => {
  if (error.response) {
    switch (error.response.status) {
      case 401:
        return 'Clé API RAWG invalide ou manquante.';
      case 404:
        return 'La ressource demandée est introuvable.';
      case 429:
        return 'Trop de requêtes envoyées à RAWG. Réessayez dans un instant.';
      default:
        return `Erreur serveur RAWG (${error.response.status}).`;
    }
  }
  if (error.code === 'ECONNABORTED') {
    return 'La requête a expiré. Vérifiez votre connexion.';
  }
  return 'Impossible de joindre RAWG. Vérifiez votre connexion.';
};

httpClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // une requête annulée volontairement (filtre changé, double montage
    // StrictMode en dev) n'est pas une vraie erreur
    if (axios.isCancel(error)) {
      return Promise.reject(error);
    }
    if (!error.config?.suppressErrorToast) {
      const message = buildErrorMessage(error);
      // le toastId par statut évite d'empiler le même message
      toast.error(message, {
        toastId: `http-${error.response?.status ?? 'network'}`,
      });
    }
    return Promise.reject(error);
  },
);
