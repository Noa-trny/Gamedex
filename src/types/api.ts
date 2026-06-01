// réponse paginée commune à tous les endpoints liste de RAWG
export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// paramètres acceptés par /games
export interface GamesQuery {
  page?: number;
  page_size?: number;
  search?: string;
  parent_platforms?: string; // ids séparés par des virgules, ex "1,2,3"
  stores?: string;
  publishers?: string;
  ordering?: string; // préfixe "-" pour décroissant
}
