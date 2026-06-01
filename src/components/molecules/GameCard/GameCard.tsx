import { Link } from 'react-router-dom';
import { Badge, Tag } from '@/components/atoms';
import { FavoriteButton } from '@/components/molecules/FavoriteButton/FavoriteButton';
import { paths } from '@/routes/paths';
import { formatReleaseDate, metacriticTone } from '@/utils/format';
import type { FavoriteGame } from '@/types';
import styles from './GameCard.module.css';

interface GameCardProps {
  game: FavoriteGame;
}

const PLACEHOLDER_IMAGE =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="338"><rect width="100%" height="100%" fill="%23e8eaed"/></svg>';

export const GameCard = ({ game }: GameCardProps) => (
  <article className={styles.card} data-testid="game-card">
    <Link
      to={paths.gameDetails(game.id)}
      className={styles.link}
      aria-label={`Voir les détails de ${game.name}`}
    >
      <div className={styles.media}>
        <img
          src={game.background_image ?? PLACEHOLDER_IMAGE}
          alt=""
          loading="lazy"
          className={styles.image}
        />
        <FavoriteButton game={game} className={styles.favorite} />
      </div>

      <div className={styles.body}>
        <div className={styles.header}>
          <h3 className={styles.title}>{game.name}</h3>
          {game.metacritic != null && (
            <Badge tone={metacriticTone(game.metacritic)} title="Score Metacritic">
              {game.metacritic}
            </Badge>
          )}
        </div>

        <p className={styles.date}>{formatReleaseDate(game.released)}</p>

        {game.genres.length > 0 && (
          <ul className={styles.genres}>
            {game.genres.slice(0, 3).map((genre) => (
              <li key={genre.id}>
                <Tag>{genre.name}</Tag>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  </article>
);
