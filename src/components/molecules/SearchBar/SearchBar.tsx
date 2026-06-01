import { useId } from 'react';
import styles from './SearchBar.module.css';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchBar = ({
  value,
  onChange,
  placeholder = 'Rechercher un jeu…',
}: SearchBarProps) => {
  const inputId = useId();

  return (
    <div className={styles.wrapper}>
      <label htmlFor={inputId} className="sr-only">
        Rechercher un jeu
      </label>
      <input
        id={inputId}
        type="search"
        className={styles.input}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        data-testid="search-input"
      />
    </div>
  );
};
