import { GameCard } from '@/components/molecules';
import type { FavoriteGame } from '@/types';
import styles from './GameGrid.module.css';

interface GameGridProps {
  games: ReadonlyArray<FavoriteGame>;
}

export const GameGrid = ({ games }: GameGridProps) => (
  <ul className={styles.grid} data-testid="game-grid">
    {games.map((game) => (
      <li key={game.id} className={styles.cell}>
        <GameCard game={game} />
      </li>
    ))}
  </ul>
);
