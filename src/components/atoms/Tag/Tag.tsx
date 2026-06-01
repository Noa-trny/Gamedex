import type { ReactNode } from 'react';
import styles from './Tag.module.css';

interface TagProps {
  children: ReactNode;
}

export const Tag = ({ children }: TagProps) => (
  <span className={styles.tag}>{children}</span>
);
