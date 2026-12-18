import styles from "./StarRating.module.css";

export interface StarRatingProps {
  /** Rating value, e.g. 3.9 */
  rate: number;
  /** Number of reviews. Hidden when omitted. */
  count?: number;
  /** Maximum rating, defaults to 5. */
  max?: number;
}

export function StarRating({ rate, count, max = 5 }: StarRatingProps) {
  const clamped = Math.min(Math.max(rate, 0), max);
  const fillPercent = (clamped / max) * 100;
  const label =
    `Rated ${clamped.toFixed(1)} out of ${max}` +
    (count !== undefined ? `, ${count} reviews` : "");

  return (
    <div className={styles.rating} role="img" aria-label={label}>
      <span className={styles.stars} aria-hidden="true">
        <span className={styles.empty}>{"★".repeat(max)}</span>
        <span className={styles.filled} style={{ width: `${fillPercent}%` }}>
          {"★".repeat(max)}
        </span>
      </span>
      <span className={styles.value} aria-hidden="true">
        {clamped.toFixed(1)}
      </span>
      {count !== undefined && (
        <span className={styles.count} aria-hidden="true">
          ({count})
        </span>
      )}
    </div>
  );
}
