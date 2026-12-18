"use client";

import { useEffect, useState } from "react";

export interface UseInfiniteScrollOptions {
  /** Total number of items available. */
  total: number;
  /** Items revealed per batch (and initially). */
  pageSize: number;
  /** Optional delay before each batch is revealed, to show a loading state. */
  loadDelayMs?: number;
  /** IntersectionObserver rootMargin: how early to start loading. */
  rootMargin?: string;
}

export interface UseInfiniteScrollResult {
  visibleCount: number;
  hasMore: boolean;
  isLoading: boolean;
  /** Attach to an element after the list; reaching it loads the next batch. */
  sentinelRef: (node: Element | null) => void;
}

/**
 * Reveals `pageSize` more items each time the sentinel scrolls into view,
 * until all `total` items are visible. To reset (e.g. on filter change),
 * remount the component using it via `key`.
 */
export function useInfiniteScroll({
  total,
  pageSize,
  loadDelayMs = 0,
  rootMargin = "0px",
}: UseInfiniteScrollOptions): UseInfiniteScrollResult {
  const [requestedCount, setRequestedCount] = useState(pageSize);
  const [isLoading, setIsLoading] = useState(false);
  const [sentinel, setSentinel] = useState<Element | null>(null);

  const visibleCount = Math.min(requestedCount, total);
  const hasMore = visibleCount < total;

  // Watch the sentinel. The observer is recreated after every batch, and a new
  // observer reports the current state straight away, so if the sentinel is
  // still on screen (short page or tall viewport) the next batch loads too.
  useEffect(() => {
    if (!sentinel || !hasMore || isLoading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        if (loadDelayMs > 0) {
          setIsLoading(true);
        } else {
          setRequestedCount((count) => count + pageSize);
        }
      },
      { rootMargin },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [sentinel, hasMore, isLoading, visibleCount, pageSize, loadDelayMs, rootMargin]);

  // Simulated latency: reveal the next batch after the delay.
  useEffect(() => {
    if (!isLoading) return;
    const timer = setTimeout(() => {
      setRequestedCount((count) => count + pageSize);
      setIsLoading(false);
    }, loadDelayMs);
    return () => clearTimeout(timer);
  }, [isLoading, loadDelayMs, pageSize]);

  return { visibleCount, hasMore, isLoading, sentinelRef: setSentinel };
}
