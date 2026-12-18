import type { FullWidthComponentConfig } from "@/types/fullWidth";

export interface FullWidthPlacement {
  component: FullWidthComponentConfig;
  /** Number of products rendered before it (0 = top of the list). */
  afterIndex: number;
}

export interface PlacementContext {
  columns: number;
  /** Total products in the (filtered) list. */
  total: number;
  /** Products currently rendered. */
  visibleCount: number;
}

/**
 * Works out where each full-width component goes for the current layout.
 * A component is only placed once the row above it is complete, so it never
 * splits a row. The exceptions are the top of the list and the end of the
 * list, where the last row may be partial.
 */
export function resolveFullWidthPlacements(
  components: readonly FullWidthComponentConfig[],
  { columns, total, visibleCount }: PlacementContext,
): FullWidthPlacement[] {
  if (total === 0 || columns < 1) return [];

  const allLoaded = visibleCount >= total;
  const totalRows = Math.ceil(total / columns);
  const placements: FullWidthPlacement[] = [];

  for (const component of components) {
    if (component.enabled === false) continue;
    const rows = Math.max(0, Math.floor(component.afterRows));
    const boundary = rows * columns;

    if (boundary <= total) {
      // The row boundary exists in the list: show once its rows have rendered.
      if (visibleCount >= boundary) placements.push({ component, afterIndex: boundary });
    } else if (allLoaded && (rows === totalRows || component.showAtEndIfUnreached)) {
      // The list ends before (or partway through) that row: show after the last product.
      placements.push({ component, afterIndex: total });
    }
  }

  // Stable sort keeps config order for components at the same position.
  return placements.sort((a, b) => a.afterIndex - b.afterIndex);
}
