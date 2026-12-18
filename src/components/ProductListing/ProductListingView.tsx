"use client";

import { useMemo } from "react";
import { FilterBar } from "@/components/FilterBar";
import { InfiniteProductList } from "@/components/InfiniteProductList";
import { filterByCategories, getCategoryOptions } from "@/lib/filters";
import type { Product } from "@/types/product";
import styles from "./ProductListing.module.css";

export interface ProductListingViewProps {
  products: Product[];
  selectedCategories: readonly string[];
  onToggleCategory?: (category: string) => void;
  onClearCategories?: () => void;
}

/** Presentational: renders the filter bar and the filtered grid for a given selection. */
export function ProductListingView({
  products,
  selectedCategories,
  onToggleCategory,
  onClearCategories,
}: ProductListingViewProps) {
  const categoryOptions = useMemo(() => getCategoryOptions(products), [products]);
  const visibleProducts = useMemo(
    () => filterByCategories(products, selectedCategories),
    [products, selectedCategories],
  );

  return (
    <>
      <FilterBar
        categories={categoryOptions}
        selected={selectedCategories}
        onToggle={onToggleCategory}
        onClear={onClearCategories}
      />
      <p className={styles.summary} aria-live="polite">
        {visibleProducts.length} {visibleProducts.length === 1 ? "product" : "products"}
      </p>
      {/* Changing the selection remounts the list, resetting it to the first batch. */}
      <InfiniteProductList key={selectedCategories.join("|")} products={visibleProducts} />
    </>
  );
}
