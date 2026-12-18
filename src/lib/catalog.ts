import { CATEGORY_TARGET_COUNTS } from "@/config/catalog";
import { getProducts } from "@/lib/api";
import type { Product } from "@/types/product";

/**
 * Pads each category in `targets` up to its target count by cycling through that
 * category's real products. Clones get unique ids above the highest real id.
 * Products stay grouped by category, in the API's original category order.
 * Deterministic: the same input always gives the same output.
 */
export function padCatalog(products: Product[], targets: Record<string, number>): Product[] {
  const byCategory = new Map<string, Product[]>();
  for (const product of products) {
    const group = byCategory.get(product.category) ?? [];
    group.push(product);
    byCategory.set(product.category, group);
  }

  let nextId = Math.max(0, ...products.map((product) => product.id)) + 1;
  const result: Product[] = [];

  for (const [category, originals] of byCategory) {
    result.push(...originals);
    const target = targets[category] ?? 0;
    for (let i = originals.length; i < target; i++) {
      const source = originals[i % originals.length];
      result.push({ ...source, id: nextId++ });
    }
  }

  return result;
}

/** The product catalog used by the listing page: real API data, padded per config. */
export async function getCatalog(): Promise<Product[]> {
  return padCatalog(await getProducts(), CATEGORY_TARGET_COUNTS);
}
