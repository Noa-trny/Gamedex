// succès/trophée renvoyé par /games/{id}/achievements
export interface Achievement {
  id: number;
  name: string;
  description: string;
  image: string;
  percent: string; // % de joueurs l'ayant débloqué, ex "42.50"
}
