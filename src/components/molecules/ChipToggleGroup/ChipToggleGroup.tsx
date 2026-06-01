import styles from './ChipToggleGroup.module.css';

export interface ChipOption {
  id: number;
  name: string;
}

interface ChipToggleGroupProps {
  legend: string;
  options: ReadonlyArray<ChipOption>;
  selected: ReadonlyArray<string>; // ids sélectionnés
  onToggle: (id: string) => void;
}

// groupe de "puces" à cocher (fieldset + boutons aria-pressed) pour filtrer
export const ChipToggleGroup = ({
  legend,
  options,
  selected,
  onToggle,
}: ChipToggleGroupProps) => (
  <fieldset className={styles.fieldset}>
    <legend className={styles.legend}>{legend}</legend>
    <div className={styles.chips}>
      {options.map((option) => {
        const id = String(option.id);
        const isSelected = selected.includes(id);
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isSelected}
            className={`${styles.chip} ${isSelected ? styles.selected : ''}`}
            onClick={() => onToggle(id)}
          >
            {option.name}
          </button>
        );
      })}
    </div>
  </fieldset>
);
