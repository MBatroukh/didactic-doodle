export const LISTING_CONFIG = {
  /** Rows revealed per batch (and initially). Batch size in products = rows × columns. */
  rowsPerBatch: 3,
  /**
   * Fake latency (ms) before each batch appears. The catalog is already in memory,
   * so without this the loading state would never be visible. Set to 0 to disable.
   */
  loadDelayMs: 600,
  /** Start loading this far before the user reaches the bottom of the list. */
  rootMargin: "400px 0px",
} as const;
