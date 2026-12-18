"use client";

import styles from "./ListEndIndicator.module.css";

export interface ListEndIndicatorProps {
  hasMore: boolean;
  isLoading: boolean;
  visibleCount: number;
  total: number;
  sentinelRef: (node: Element | null) => void;
}

function scrollToTop() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
}

/** Footer of the list: loading spinner while more remain, end-of-results message once done. */
export function ListEndIndicator({
  hasMore,
  isLoading,
  visibleCount,
  total,
  sentinelRef,
}: ListEndIndicatorProps) {
  if (total === 0) return null;

  if (hasMore) {
    return (
      <div ref={sentinelRef} className={styles.loading} role="status">
        <span className={styles.spinner} aria-hidden="true" data-active={isLoading} />
        <span>
          {isLoading ? "Loading more products…" : `Showing ${visibleCount} of ${total} products`}
        </span>
      </div>
    );
  }

  return (
    <div className={styles.end} role="status">
      <div className={styles.divider} aria-hidden="true">
        <svg className={styles.icon} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="11" fill="currentColor" />
          <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.2" />
        </svg>
      </div>
      <p className={styles.title}>You&apos;ve reached the end</p>
      <p className={styles.subtitle}>
        You&apos;ve seen all {total} {total === 1 ? "product" : "products"}.
      </p>
      <button type="button" className={styles.backToTop} onClick={scrollToTop}>
        Back to top
      </button>
    </div>
  );
}
