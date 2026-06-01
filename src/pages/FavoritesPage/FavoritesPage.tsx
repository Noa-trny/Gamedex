import { Link } from 'react-router-dom';
import { Button } from '@/components/atoms';
import { StateMessage } from '@/components/molecules';
import { GameGrid } from '@/components/organisms';
import { useFavorites } from '@/hooks/useFavorites';
import { paths } from '@/routes/paths';
import styles from './FavoritesPage.module.css';

export const FavoritesPage = () => {
  const { favorites, count, clearFavorites } = useFavorites();

  if (count === 0) {
    return (
      <StateMessage
        title="Aucun favori pour l'instant"
        description="Parcourez les jeux et ajoutez-les à vos favoris pour les retrouver ici."
        action={
          <Link to={paths.home}>
            <Button>Découvrir des jeux</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Mes favoris</h1>
          <p className={styles.subtitle}>
            {count.toLocaleString('fr-FR')} jeu(x) sauvegardé(s)
          </p>
        </div>
        <Button variant="danger" size="sm" onClick={clearFavorites}>
          Tout retirer
        </Button>
      </header>

      <GameGrid games={favorites} />
    </div>
  );
};
