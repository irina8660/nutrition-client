/** Mirrors `src/styles/_variables.scss` (min-width breakpoints). */
export const BREAKPOINTS = {
  mobileS: 375,
  tabletS: 768,
  tabletL: 1024,
  desktop: 1440,
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;

export function maxWidthBelow(breakpoint: Breakpoint): number {
  return BREAKPOINTS[breakpoint] - 1;
}

export function belowBreakpointQuery(breakpoint: Breakpoint): string {
  return `(max-width: ${maxWidthBelow(breakpoint)}px)`;
}
