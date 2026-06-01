import { Link, useParams } from 'react-router-dom';
import { Spinner } from '@/components/atoms';
import { GameBrowser } from '@/components/organisms';
import { usePublisher } from '@/hooks/usePublisher';
import { paths } from '@/routes/paths';
import styles from './PublisherPage.module.css';

export const PublisherPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: publisher, isLoading } = usePublisher(id);

  return (
    <div className={styles.page}>
      <Link to={paths.home} className={styles.back}>
        ← Retour aux jeux
      </Link>

      <header className={styles.intro}>
        {isLoading ? (
          <Spinner label="Chargement de l'éditeur…" />
        ) : (
          <>
            <p className={styles.eyebrow}>Éditeur</p>
            <h1 className={styles.title}>
              {publisher?.name ?? 'Éditeur inconnu'}
            </h1>
            {publisher && (
              <p className={styles.subtitle}>
                {publisher.games_count.toLocaleString('fr-FR')} jeux référencés
              </p>
            )}
          </>
        )}
      </header>

      {id && <GameBrowser publisherId={id} />}
    </div>
  );
};
