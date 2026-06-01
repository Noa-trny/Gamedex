import styles from './Spinner.module.css';

interface SpinnerProps {
  label?: string; // texte lu par les lecteurs d'écran
}

export const Spinner = ({ label = 'Chargement…' }: SpinnerProps) => (
  <span className={styles.wrapper} role="status" aria-live="polite">
    <span className={styles.spinner} aria-hidden="true" />
    <span className="sr-only">{label}</span>
  </span>
);
