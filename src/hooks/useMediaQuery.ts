"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Live `window.matchMedia(query).matches`. Renders `serverFallback` during SSR
 * and hydration, then switches to the real value and tracks changes.
 */
export function useMediaQuery(query: string, serverFallback = false) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => serverFallback
  );
}
