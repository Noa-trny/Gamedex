import type { GameTrailer } from '@/types';
import styles from './TrailerPlayer.module.css';

interface TrailerPlayerProps {
  trailer: GameTrailer;
}

export const TrailerPlayer = ({ trailer }: TrailerPlayerProps) => (
  <figure className={styles.figure}>
    <video
      className={styles.video}
      controls
      preload="none"
      poster={trailer.preview}
      src={trailer.data.max}
    >
      <track kind="captions" />
      Votre navigateur ne prend pas en charge la lecture vidéo.
    </video>
    <figcaption className={styles.caption}>{trailer.name}</figcaption>
  </figure>
);
