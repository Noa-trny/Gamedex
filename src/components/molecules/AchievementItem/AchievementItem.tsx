import { ProgressBar } from '@/components/atoms';
import { parsePercent } from '@/utils/format';
import type { Achievement } from '@/types';
import styles from './AchievementItem.module.css';

interface AchievementItemProps {
  achievement: Achievement;
}

export const AchievementItem = ({ achievement }: AchievementItemProps) => {
  const percent = parsePercent(achievement.percent);

  return (
    <li className={styles.item}>
      <img
        src={achievement.image}
        alt=""
        loading="lazy"
        className={styles.icon}
      />
      <div className={styles.content}>
        <div className={styles.heading}>
          <h3 className={styles.name}>{achievement.name}</h3>
          <span className={styles.percent}>{percent.toFixed(1)}%</span>
        </div>
        <p className={styles.description}>{achievement.description}</p>
        <ProgressBar
          value={percent}
          label={`${percent.toFixed(1)}% des joueurs ont débloqué « ${achievement.name} »`}
        />
      </div>
    </li>
  );
};
