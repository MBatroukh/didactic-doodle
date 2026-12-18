"use client";

import { FilterChip } from "@/components/FilterChip";
import { getCategoryLabel } from "@/config/categories";
import type { CategoryOption } from "@/lib/filters";
import styles from "./FilterBar.module.css";

export interface FilterBarProps {
  categories: CategoryOption[];
  selected: readonly string[];
  onToggle?: (category: string) => void;
  onClear?: () => void;
}

export function FilterBar({ categories, selected, onToggle, onClear }: FilterBarProps) {
  return (
    <div className={styles.bar}>
      <div className={styles.chips} role="group" aria-label="Filter by category">
        {categories.map(({ value, count }) => (
          <FilterChip
            key={value}
            label={getCategoryLabel(value)}
            count={count}
            selected={selected.includes(value)}
            onToggle={onToggle ? () => onToggle(value) : undefined}
          />
        ))}
      </div>
      {selected.length > 0 && (
        <button type="button" className={styles.clear} onClick={onClear}>
          Clear all
        </button>
      )}
    </div>
  );
}
