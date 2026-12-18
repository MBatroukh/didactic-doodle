/**
 * The Fake Store API only has 20 products (4–6 per category), which is too few
 * to show infinite scroll. Categories listed here are padded up to the target
 * count with clones of their real products (each with a unique id).
 * Remove an entry to use the real data only.
 */
export const CATEGORY_TARGET_COUNTS: Record<string, number> = {
  "men's clothing": 24,
  jewelery: 24,
};
