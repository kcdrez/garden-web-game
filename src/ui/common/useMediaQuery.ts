import { useSyncExternalStore } from 'react';

/** Phone layout: below the 760px breakpoint in src/styles/. */
export const PHONE = '(max-width: 759px)';

/** Desktop layout (R2, D47: Seeds is a place): from the 1200px breakpoint in src/styles/. */
export const DESKTOP = '(min-width: 1200px)';

/** The player asked for less motion (the style guide's "Reduced motion" column). */
export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/** Whether the desktop layout is on now (for code outside render, e.g. an action). */
export const isDesktop = (): boolean => window.matchMedia(DESKTOP).matches;

/** Whether a CSS media query matches now (re-renders when it changes). */
export function useMediaQuery(query: string): boolean {
  const subscribe = (onChange: () => void) => {
    const list = window.matchMedia(query);
    list.addEventListener('change', onChange);
    return () => list.removeEventListener('change', onChange);
  };
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
}
