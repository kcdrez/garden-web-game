import { useEffect, type RefObject } from 'react';

/** A plot's tile that can take focus: a button, or the plot being cleared (focusable for the builder chip, #44). */
const tileOf = (garden: HTMLElement, plot: string) =>
  garden.querySelector<HTMLElement>(`.bed [data-plot="${plot}"]:is(button, [tabindex])`);

/** The plot a focused element belongs to: its tile, a details button that names it, or the tile whose details are open. */
function plotOf(el: Element, garden: HTMLElement): string | null {
  const own = el.closest('[data-plot]')?.getAttribute('data-plot');
  if (own != null) return own;
  if (!el.closest('.details-pop')) return null;
  return garden.querySelector('.bed [data-plot][aria-expanded="true"]')?.getAttribute('data-plot') ?? null;
}

/**
 * Planting, a harvest, a popover action (Sell, going to seed) or a seed head finishing replaces the focused tile or closes
 * its details, and focus would fall to the page (#193). When the focused element leaves the page, focus goes back to its
 * plot's new tile (a head's drift isn't focusable, so it waits for the empty plot).
 */
export function useKeepPlotFocus(garden: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = garden.current;
    if (!root) return;
    let last: { el: Element; plot: string } | null = null;
    const onFocusIn = (e: FocusEvent) => {
      const plot = plotOf(e.target as Element, root);
      last = plot === null ? null : { el: e.target as Element, plot };
    };
    const restore = () => {
      if (!last || last.el.isConnected || document.activeElement !== document.body) return;
      tileOf(root, last.plot)?.focus();
    };
    const observer = new MutationObserver(restore);
    observer.observe(document.body, { childList: true, subtree: true });
    document.addEventListener('focusin', onFocusIn);
    return () => {
      observer.disconnect();
      document.removeEventListener('focusin', onFocusIn);
    };
  }, [garden]);
}
