import type { Product } from "@/types/product";

export const CATEGORY_PARAM = "category";

export interface CategoryOption {
  value: string;
  count: number;
}

/** Unique categories present in the product list, sorted alphabetically, with product counts. */
export function getCategoryOptions(products: Product[]): CategoryOption[] {
  const counts = new Map<string, number>();
  for (const { category } of products) {
    counts.set(category, (counts.get(category) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => a.value.localeCompare(b.value));
}

/** Multiple selected categories combine with OR. An empty selection shows everything. */
export function filterByCategories(products: Product[], selected: readonly string[]): Product[] {
  if (selected.length === 0) return products;
  const selectedSet = new Set(selected);
  return products.filter((product) => selectedSet.has(product.category));
}

/** Reads selected categories from the URL, ignoring values that aren't real categories. */
export function parseSelectedCategories(
  params: URLSearchParams,
  validCategories: readonly string[],
): string[] {
  const valid = new Set(validCategories);
  return [...new Set(params.getAll(CATEGORY_PARAM))].filter((value) => valid.has(value));
}
