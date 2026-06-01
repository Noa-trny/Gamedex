import { AchievementItem } from '@/components/molecules';
import type { Achievement } from '@/types';
import styles from './AchievementsList.module.css';

interface AchievementsListProps {
  achievements: ReadonlyArray<Achievement>;
}

export const AchievementsList = ({ achievements }: AchievementsListProps) => {
  const sorted = [...achievements].sort(
    (a, b) => Number.parseFloat(a.percent) - Number.parseFloat(b.percent),
  );

  return (
    <ul className={styles.list}>
      {sorted.map((achievement) => (
        <AchievementItem key={achievement.id} achievement={achievement} />
      ))}
    </ul>
  );
};
