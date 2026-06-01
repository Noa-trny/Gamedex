export interface Platform {
  id: number;
  name: string;
  slug: string;
}

// famille de plateformes (PC, PlayStation, Xbox...)
export interface ParentPlatform {
  id: number;
  name: string;
  slug: string;
}

export interface Store {
  id: number;
  name: string;
  slug: string;
  domain?: string;
}

export interface Genre {
  id: number;
  name: string;
  slug: string;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
  language?: string;
}

// studio ou éditeur d'un jeu
export interface Company {
  id: number;
  name: string;
  slug: string;
  image_background?: string;
}

export interface PlatformSlot {
  platform: Platform;
}

export interface StoreSlot {
  id: number;
  store: Store;
}

// jeu tel que renvoyé par la liste /games
export interface Game {
  id: number;
  slug: string;
  name: string;
  released: string | null;
  background_image: string | null;
  rating: number;
  rating_top: number;
  ratings_count: number;
  metacritic: number | null;
  playtime: number;
  platforms: PlatformSlot[] | null;
  stores: StoreSlot[] | null;
  genres: Genre[];
}

// détails complets renvoyés par /games/{id}
export interface GameDetails extends Game {
  name_original: string;
  description: string;
  description_raw: string;
  website: string;
  tags: Tag[];
  developers: Company[];
  publishers: Company[];
  esrb_rating: { id: number; name: string; slug: string } | null;
}

export interface GameTrailer {
  id: number;
  name: string;
  preview: string;
  data: {
    480: string;
    max: string;
  };
}
