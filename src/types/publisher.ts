// profil d'un éditeur (/publishers/{id})
export interface Publisher {
  id: number;
  name: string;
  slug: string;
  games_count: number;
  image_background: string | null;
  description?: string;
}
