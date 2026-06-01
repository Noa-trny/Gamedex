import type { ReactNode } from 'react';
import styles from './StateMessage.module.css';

interface StateMessageProps {
  title: string;
  description?: string;
  action?: ReactNode; // bouton ou lien optionnel
}

// message centré réutilisé pour les états vide / erreur / 404
export const StateMessage = ({
  title,
  description,
  action,
}: StateMessageProps) => (
  <div className={styles.wrapper} role="status">
    <h2 className={styles.title}>{title}</h2>
    {description && <p className={styles.description}>{description}</p>}
    {action && <div className={styles.action}>{action}</div>}
  </div>
);
