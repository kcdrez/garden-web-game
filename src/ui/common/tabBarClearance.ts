import { tokenPx } from './tokenPx';

/** The gap overlays keep from the screen's edges (Radix collision padding, `--space-4`). */
const EDGE = 8;

/**
 * How much of the bottom of the screen the tab bar takes (D120): the bar, the safe area under it, and the Garden
 * disc's rise above it. 0 on desktop, where there's no bar.
 */
export function tabBarClearance(): number {
  const bar = document.querySelector('.tabbar');
  if (!bar) return 0;
  return window.innerHeight - bar.getBoundingClientRect().top + tokenPx('--tab-home-rise');
}

/** Where a popover or callout may go: `EDGE` from the screen's edges, and never over the tab bar. */
export const overlayPadding = () => ({ top: EDGE, right: EDGE, left: EDGE, bottom: Math.max(EDGE, tabBarClearance()) });
