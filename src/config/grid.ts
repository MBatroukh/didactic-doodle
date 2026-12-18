/**
 * Single source of truth for the product grid's columns per viewport width.
 * Used to generate the grid CSS, the image `sizes` attribute, and the JS
 * column count that positions full-width banners by row.
 * Keep sorted by minWidth, starting at 0.
 */
export const GRID_BREAKPOINTS = [
  { minWidth: 0, columns: 1 },
  { minWidth: 480, columns: 2 },
  { minWidth: 768, columns: 3 },
  { minWidth: 1024, columns: 4 },
  { minWidth: 1280, columns: 5 },
] as const;

/**
 * Columns assumed when rendering on the server, where the viewport is unknown.
 * The CSS layout is always correct; only banner positions use this until the page loads.
 */
export const SERVER_COLUMNS = 5;

export const GRID_SELECTOR = "[data-product-grid]";

/** CSS for grid-template-columns at each breakpoint. */
export function buildGridColumnsCss(): string {
  return GRID_BREAKPOINTS.map(({ minWidth, columns }) => {
    const rule = `${GRID_SELECTOR}{grid-template-columns:repeat(${columns},minmax(0,1fr))}`;
    return minWidth === 0 ? rule : `@media (min-width:${minWidth}px){${rule}}`;
  }).join("");
}

/** `sizes` attribute for product images, e.g. "(min-width: 1280px) 20vw, ..., 100vw". */
export function buildImageSizes(): string {
  return [...GRID_BREAKPOINTS]
    .reverse()
    .map(({ minWidth, columns }) => {
      const width = `${Math.ceil(100 / columns)}vw`;
      return minWidth === 0 ? width : `(min-width: ${minWidth}px) ${width}`;
    })
    .join(", ");
}
