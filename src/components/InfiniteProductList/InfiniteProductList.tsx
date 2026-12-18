"use client";

import { useMemo } from "react";
import { FullWidthBanner } from "@/components/FullWidthBanner";
import { ListEndIndicator } from "@/components/ListEndIndicator";
import { ProductGrid, type FullWidthItem } from "@/components/ProductGrid";
import { FULL_WIDTH_COMPONENTS } from "@/config/fullWidth";
import { LISTING_CONFIG } from "@/config/listing";
import { useColumns } from "@/hooks/useColumns";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { resolveFullWidthPlacements } from "@/lib/fullWidthPlacement";
import type { Product } from "@/types/product";

export interface InfiniteProductListProps {
  products: Product[];
}

/**
 * Renders products in batches of whole rows as the user scrolls, with
 * config-driven full-width components between rows. Remount with a new `key` to reset.
 */
export function InfiniteProductList({ products }: InfiniteProductListProps) {
  const columns = useColumns();
  const total = products.length;

  // Paginate by rows so each batch fills complete rows at any column count.
  const { visibleCount: visibleRows, hasMore, isLoading, sentinelRef } = useInfiniteScroll({
    total: Math.ceil(total / columns),
    pageSize: LISTING_CONFIG.rowsPerBatch,
    loadDelayMs: LISTING_CONFIG.loadDelayMs,
    rootMargin: LISTING_CONFIG.rootMargin,
  });
  const visibleCount = Math.min(visibleRows * columns, total);

  const fullWidthItems = useMemo<FullWidthItem[]>(
    () =>
      resolveFullWidthPlacements(FULL_WIDTH_COMPONENTS, { columns, total, visibleCount }).map(
        ({ component, afterIndex }) => ({
          key: component.id,
          afterIndex,
          node: <FullWidthBanner {...component} />,
        }),
      ),
    [columns, total, visibleCount],
  );

  return (
    <>
      <ProductGrid
        products={products.slice(0, visibleCount)}
        fullWidthItems={fullWidthItems}
        priorityCount={columns}
      />
      <ListEndIndicator
        hasMore={hasMore}
        isLoading={isLoading}
        visibleCount={visibleCount}
        total={total}
        sentinelRef={sentinelRef}
      />
    </>
  );
}
