import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './IconButton.module.css';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string; // libellé accessible obligatoire (pas de texte visible)
  children: ReactNode;
  active?: boolean;
}

export const IconButton = ({
  label,
  children,
  active = false,
  className,
  ...rest
}: IconButtonProps) => (
  <button
    type="button"
    aria-label={label}
    aria-pressed={active}
    title={label}
    className={`${styles.iconButton} ${active ? styles.active : ''} ${className ?? ''}`}
    {...rest}
  >
    {children}
  </button>
);
