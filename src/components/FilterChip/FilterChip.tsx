"use client";

import styles from "./FilterChip.module.css";

export interface FilterChipProps {
  label: string;
  selected: boolean;
  onToggle?: () => void;
  /** Optional count shown after the label, e.g. "Electronics (6)". */
  count?: number;
}

export function FilterChip({ label, selected, onToggle, count }: FilterChipProps) {
  return (
    <button
      type="button"
      className={styles.chip}
      aria-pressed={selected}
      onClick={onToggle}
    >
      {/* The checkmark means selection isn't shown by colour alone. */}
      <svg className={styles.check} viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <span>{label}</span>
      {count !== undefined && <span className={styles.count}>({count})</span>}
    </button>
  );
}
