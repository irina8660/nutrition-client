"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  belowBreakpointQuery,
  type Breakpoint,
} from "@/constants/breakpoints";

const mediaQueryLists = new Map<string, MediaQueryList>();

function getMediaQueryList(query: string): MediaQueryList | null {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return null;
  }

  let mediaQueryList = mediaQueryLists.get(query);
  if (!mediaQueryList) {
    mediaQueryList = window.matchMedia(query);
    mediaQueryLists.set(query, mediaQueryList);
  }
  return mediaQueryList;
}

const noopUnsubscribe = () => {};
const getServerSnapshot = () => false;

export function matchesMediaQuery(query: string): boolean {
  return getMediaQueryList(query)?.matches ?? false;
}

export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mediaQueryList = getMediaQueryList(query);
      if (!mediaQueryList) return noopUnsubscribe;

      mediaQueryList.addEventListener("change", onStoreChange);
      return () => mediaQueryList.removeEventListener("change", onStoreChange);
    },
    [query],
  );

  const getSnapshot = useCallback(() => matchesMediaQuery(query), [query]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** `true` when viewport width is below the given min-width breakpoint. */
export function useIsBelow(breakpoint: Breakpoint): boolean {
  return useMediaQuery(belowBreakpointQuery(breakpoint));
}
