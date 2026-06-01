import styles from './Skeleton.module.css';

interface SkeletonProps {
  width?: string;
  height?: string;
  radius?: string;
}

export const Skeleton = ({
  width = '100%',
  height = '1rem',
  radius = 'var(--radius-sm)',
}: SkeletonProps) => (
  <span
    className={styles.skeleton}
    style={{ width, height, borderRadius: radius }}
    aria-hidden="true"
  />
);
