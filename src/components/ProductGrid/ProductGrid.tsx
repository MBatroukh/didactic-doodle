import type { ReactNode } from "react";
import { ProductCard } from "@/components/ProductCard";
import { buildGridColumnsCss } from "@/config/grid";
import type { Product } from "@/types/product";
import styles from "./ProductGrid.module.css";

const GRID_COLUMNS_CSS = buildGridColumnsCss();

export interface FullWidthItem {
  key: string;
  /** Number of products before this item (0 = top). Should fall on a row boundary. */
  afterIndex: number;
  node: ReactNode;
}

export interface ProductGridProps {
  products: Product[];
  /** Items that span every column, inserted between products. */
  fullWidthItems?: FullWidthItem[];
  /** Products eagerly loaded at the top (typically the first row). */
  priorityCount?: number;
}

export function ProductGrid({ products, fullWidthItems = [], priorityCount = 4 }: ProductGridProps) {
  const itemsByIndex = new Map<number, FullWidthItem[]>();
  for (const item of fullWidthItems) {
    itemsByIndex.set(item.afterIndex, [...(itemsByIndex.get(item.afterIndex) ?? []), item]);
  }

  const children: ReactNode[] = [];
  for (let index = 0; index <= products.length; index++) {
    for (const item of itemsByIndex.get(index) ?? []) {
      children.push(
        <li key={`full-${item.key}`} className={styles.fullWidth}>
          {item.node}
        </li>,
      );
    }
    const product = products[index];
    if (product) {
      children.push(
        <li key={product.id} className={styles.item}>
          <ProductCard product={product} priority={index < priorityCount} />
        </li>,
      );
    }
  }

  return (
    <>
      {/* Columns per breakpoint come from config/grid.ts. React hoists and dedupes this. */}
      <style href="product-grid-columns" precedence="default">
        {GRID_COLUMNS_CSS}
      </style>
      <ul className={styles.grid} data-product-grid="">
        {children}
      </ul>
    </>
  );
}
