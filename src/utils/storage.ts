// petit wrapper typé autour du localStorage (gère le JSON et les erreurs)
export const storage = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  },

  set<T>(key: string, value: T): void {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // on ignore (quota plein, navigation privée...)
    }
  },

  remove(key: string): void {
    try {
      window.localStorage.removeItem(key);
    } catch {
      /* no-op */
    }
  },
} as const;

export const STORAGE_KEYS = {
  favorites: 'rawg-explorer:favorites',
} as const;
