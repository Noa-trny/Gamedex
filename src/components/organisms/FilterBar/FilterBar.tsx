import { Button } from '@/components/atoms';
import {
  ChipToggleGroup,
  SearchBar,
  SelectField,
} from '@/components/molecules';
import { SORT_OPTIONS } from '@/constants/sortOptions';
import type { FilterState } from '@/hooks/useGameFilters';
import type { FilterOptions } from '@/hooks/useFilterOptions';
import styles from './FilterBar.module.css';

interface FilterBarProps {
  options: FilterOptions | null;
  state: FilterState;
  isActive: boolean;
  onSearchChange: (value: string) => void;
  onTogglePlatform: (id: string) => void;
  onToggleStore: (id: string) => void;
  onOrderingChange: (value: string) => void;
  onReset: () => void;
  showSearch?: boolean;
}

export const FilterBar = ({
  options,
  state,
  isActive,
  onSearchChange,
  onTogglePlatform,
  onToggleStore,
  onOrderingChange,
  onReset,
  showSearch = true,
}: FilterBarProps) => (
  <section className={styles.bar} aria-label="Filtres et tri">
    {showSearch && (
      <div className={styles.row}>
        <SearchBar value={state.search} onChange={onSearchChange} />
      </div>
    )}

    <div className={styles.row}>
      {options?.platforms.length ? (
        <ChipToggleGroup
          legend="Plateformes"
          options={options.platforms}
          selected={state.platforms}
          onToggle={onTogglePlatform}
        />
      ) : null}

      {options?.stores.length ? (
        <ChipToggleGroup
          legend="Stores"
          options={options.stores}
          selected={state.stores}
          onToggle={onToggleStore}
        />
      ) : null}
    </div>

    <div className={`${styles.row} ${styles.controls}`}>
      <SelectField
        label="Trier par"
        value={state.ordering}
        options={SORT_OPTIONS}
        onChange={onOrderingChange}
      />
      {isActive && (
        <Button variant="ghost" size="sm" onClick={onReset}>
          Réinitialiser les filtres
        </Button>
      )}
    </div>
  </section>
);
