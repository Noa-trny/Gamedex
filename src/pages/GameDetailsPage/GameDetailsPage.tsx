import { Link, useParams } from 'react-router-dom';
import { Button, Spinner, Tag } from '@/components/atoms';
import { Section, StateMessage } from '@/components/molecules';
import {
  AchievementsList,
  CompanyList,
  GameHero,
  TrailerPlayer,
} from '@/components/organisms';
import { useGameDetails } from '@/hooks/useGameDetails';
import { paths } from '@/routes/paths';
import styles from './GameDetailsPage.module.css';

export const GameDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError, retry } = useGameDetails(id);

  if (isLoading) {
    return (
      <div className={styles.centered}>
        <Spinner label="Chargement du jeu…" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <StateMessage
        title="Jeu introuvable"
        description="Ce jeu n'existe pas ou n'a pas pu être chargé."
        action={
          <div className={styles.errorActions}>
            <Button onClick={retry}>Réessayer</Button>
            <Link to={paths.home}>
              <Button variant="secondary">Retour à l'accueil</Button>
            </Link>
          </div>
        }
      />
    );
  }

  const { details, achievements, trailers } = data;
  const trailer = trailers[0];

  return (
    <article className={styles.page}>
      <Link to={paths.home} className={styles.back}>
        ← Retour aux jeux
      </Link>

      <GameHero game={details} />

      <div className={styles.layout}>
        <div className={styles.main}>
          {details.description_raw && (
            <Section title="Description">
              <p className={styles.description}>{details.description_raw}</p>
            </Section>
          )}

          {trailer && (
            <Section title="Trailer">
              <TrailerPlayer trailer={trailer} />
            </Section>
          )}

          <Section title="Succès / Trophées">
            {achievements.length > 0 ? (
              <AchievementsList achievements={achievements} />
            ) : (
              <p className={styles.muted}>
                Aucun succès n'est répertorié pour ce jeu.
              </p>
            )}
          </Section>
        </div>

        <aside className={styles.aside}>
          {details.tags.length > 0 && (
            <Section title="Tags">
              <ul className={styles.tags}>
                {details.tags.slice(0, 16).map((tag) => (
                  <li key={tag.id}>
                    <Tag>{tag.name}</Tag>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {details.developers.length > 0 && (
            <Section title="Studios">
              <CompanyList companies={details.developers} />
            </Section>
          )}

          {details.publishers.length > 0 && (
            <Section title="Éditeurs">
              <CompanyList companies={details.publishers} linkToPublisher />
            </Section>
          )}
        </aside>
      </div>
    </article>
  );
};
