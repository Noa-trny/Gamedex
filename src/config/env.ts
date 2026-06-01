// accès centralisé aux variables d'environnement (Vite n'expose que VITE_*)

const requireEnv = (value: string | undefined, name: string): string => {
  if (!value) {
    throw new Error(
      `Variable d'environnement manquante : ${name}. ` +
        `Copiez .env.example vers .env et renseignez-la.`,
    );
  }
  return value;
};

export const env = {
  rawgApiKey: requireEnv(import.meta.env.VITE_RAWG_API_KEY, 'VITE_RAWG_API_KEY'),
  rawgBaseUrl: import.meta.env.VITE_RAWG_BASE_URL ?? 'https://api.rawg.io/api',
  pageSize: Number(import.meta.env.VITE_PAGE_SIZE ?? '20'),
} as const;
