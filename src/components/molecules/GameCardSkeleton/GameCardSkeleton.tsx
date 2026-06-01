import { Skeleton } from '@/components/atoms';
import styles from './GameCardSkeleton.module.css';

export const GameCardSkeleton = () => (
  <div className={styles.card} aria-hidden="true">
    <div className={styles.media}>
      <Skeleton width="100%" height="100%" radius="0" />
    </div>
    <div className={styles.body}>
      <Skeleton width="70%" height="1.25rem" />
      <Skeleton width="40%" height="0.875rem" />
      <Skeleton width="90%" height="1.25rem" radius="var(--radius-pill)" />
    </div>
  </div>
);
