"use client";

import { useCallback, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { CATEGORY_PARAM, parseSelectedCategories } from "@/lib/filters";
import type { Product } from "@/types/product";
import { ProductListingView } from "./ProductListingView";

export interface ProductListingProps {
  products: Product[];
}

/**
 * Keeps the category selection in the URL (?category=a&category=b), so filtered
 * views can be shared and survive a refresh. Must be rendered inside <Suspense>.
 */
export function ProductListing({ products }: ProductListingProps) {
  const searchParams = useSearchParams();

  const allCategories = useMemo(
    () => [...new Set(products.map((product) => product.category))],
    [products],
  );
  const selectedCategories = useMemo(
    () => parseSelectedCategories(new URLSearchParams(searchParams.toString()), allCategories),
    [searchParams, allCategories],
  );

  const writeCategories = useCallback((categories: string[]) => {
    // Read the live URL so other params (added in later steps) are kept.
    const params = new URLSearchParams(window.location.search);
    params.delete(CATEGORY_PARAM);
    categories.forEach((category) => params.append(CATEGORY_PARAM, category));
    const query = params.toString();
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  }, []);

  const toggleCategory = useCallback(
    (category: string) => {
      writeCategories(
        selectedCategories.includes(category)
          ? selectedCategories.filter((value) => value !== category)
          : [...selectedCategories, category],
      );
    },
    [selectedCategories, writeCategories],
  );

  const clearCategories = useCallback(() => writeCategories([]), [writeCategories]);

  return (
    <ProductListingView
      products={products}
      selectedCategories={selectedCategories}
      onToggleCategory={toggleCategory}
      onClearCategories={clearCategories}
    />
  );
}
