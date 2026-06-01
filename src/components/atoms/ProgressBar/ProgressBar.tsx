import styles from './ProgressBar.module.css';

interface ProgressBarProps {
  value: number; // pourcentage 0 à 100
  label: string;
}

export const ProgressBar = ({ value, label }: ProgressBarProps) => {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div
      className={styles.track}
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className={styles.fill} style={{ width: `${clamped}%` }} />
    </div>
  );
};
