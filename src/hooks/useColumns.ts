"use client";

import { useSyncExternalStore } from "react";
import { GRID_BREAKPOINTS, SERVER_COLUMNS } from "@/config/grid";

const queries = GRID_BREAKPOINTS.filter(({ minWidth }) => minWidth > 0).map(
  ({ minWidth }) => `(min-width: ${minWidth}px)`,
);

function getColumns(): number {
  let columns: number = GRID_BREAKPOINTS[0].columns;
  for (const { minWidth, columns: value } of GRID_BREAKPOINTS) {
    if (minWidth === 0 || window.matchMedia(`(min-width: ${minWidth}px)`).matches) {
      columns = value;
    }
  }
  return columns;
}

function subscribe(onChange: () => void): () => void {
  const lists = queries.map((query) => window.matchMedia(query));
  lists.forEach((list) => list.addEventListener("change", onChange));
  return () => lists.forEach((list) => list.removeEventListener("change", onChange));
}

/** Current number of grid columns, from the same breakpoints the grid CSS uses. */
export function useColumns(): number {
  return useSyncExternalStore(subscribe, getColumns, () => SERVER_COLUMNS);
}
