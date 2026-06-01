import { GameBrowser } from '@/components/organisms';
import styles from './HomePage.module.css';

export const HomePage = () => (
  <div className={styles.page}>
    <header className={styles.intro}>
      <h1 className={styles.title}>Explorez l'univers du jeu vidéo</h1>
      <p className={styles.subtitle}>
        Recherchez parmi des milliers de jeux, filtrez par plateforme et par
        store, puis triez les résultats à votre guise.
      </p>
    </header>

    <GameBrowser />
  </div>
);
