import { Badge, Tag } from '@/components/atoms';
import { FavoriteButton } from '@/components/molecules';
import {
  formatReleaseDate,
  metacriticTone,
  uniquePlatformNames,
} from '@/utils/format';
import type { GameDetails } from '@/types';
import styles from './GameHero.module.css';

interface GameHeroProps {
  game: GameDetails;
}

export const GameHero = ({ game }: GameHeroProps) => {
  const platforms = uniquePlatformNames(game.platforms);

  return (
    <header className={styles.hero}>
      {game.background_image && (
        <img src={game.background_image} alt="" className={styles.cover} />
      )}

      <div className={styles.overlay} aria-hidden="true" />

      <FavoriteButton game={game} className={styles.favoriteBtn} />

      <div className={styles.content}>
        <div className={styles.meta}>
          {game.metacritic != null && (
            <Badge tone={metacriticTone(game.metacritic)} title="Score Metacritic">
              Metacritic {game.metacritic}
            </Badge>
          )}
          <span className={styles.metaItem}>
            ★ {game.rating.toFixed(1)} / 5
          </span>
          <span className={styles.metaItem}>
            {formatReleaseDate(game.released)}
          </span>
        </div>

        <h1 className={styles.title}>{game.name}</h1>

        {platforms.length > 0 && (
          <ul className={styles.platforms} aria-label="Plateformes disponibles">
            {platforms.map((name) => (
              <li key={name}>
                <Tag>{name}</Tag>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
};
