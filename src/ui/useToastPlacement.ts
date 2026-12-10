import { useLayoutEffect, type RefObject } from 'react';
import { useMediaQuery } from './common/useMediaQuery';
import { anchorSelector, toastSpot, unionBox, type Box, type Screen, type ToastAnchor } from './toastPlacement';

/** Phones (the style sheet's phone width): the Undo toast sits at the plot. Wider screens keep it at the bottom. */
const PHONE = '(max-width: 759px)';

/** The tile on screen, with its details if they're open (the toast covers neither); null if it isn't there. */
function avoidBox(anchor: ToastAnchor): Box | null {
  const tile = document.querySelector(anchorSelector(anchor));
  if (!tile) return null;
  const details = document.querySelector('.details-pop[data-state="open"]');
  const box = tile.getBoundingClientRect();
  return details ? unionBox(box, details.getBoundingClientRect()) : box;
}

/** The screen below the sticky top bar. */
function visibleScreen(): Screen {
  const bar = document.querySelector('header.top')?.getBoundingClientRect().bottom ?? 0;
  return { top: bar, width: document.documentElement.clientWidth, height: window.innerHeight };
}

/** Put the viewport at the anchor (in page coordinates, so it scrolls with the plot), or back at the bottom. */
function placeAt(viewport: HTMLElement, anchor: ToastAnchor) {
  if (!viewport.offsetHeight) return; // the toast isn't in it yet (or has gone)
  const avoid = avoidBox(anchor);
  const spot = avoid && toastSpot(avoid, { width: viewport.offsetWidth, height: viewport.offsetHeight }, visibleScreen());
  if (!spot) return unplace(viewport);
  viewport.dataset.placed = '';
  viewport.style.top = `${spot.top + window.scrollY}px`;
  viewport.style.left = `${spot.left + window.scrollX}px`;
}

function unplace(viewport: HTMLElement) {
  delete viewport.dataset.placed;
  viewport.style.removeProperty('top');
  viewport.style.removeProperty('left');
}

/**
 * Toast placement B (KC, 2026-12-11): on phones an Undo toast appears just under the plot or pot it
 * belongs to (above it if there's no room). It's placed once its size is known (the toast enters
 * its viewport a render later, and a long message can wrap), before it's painted.
 */
export function useToastPlacement(anchor: ToastAnchor | undefined, id: number | undefined, viewport: RefObject<HTMLOListElement | null>) {
  const phone = useMediaQuery(PHONE);
  useLayoutEffect(() => {
    const el = viewport.current;
    if (!el || !phone || !anchor) return;
    const sizes = new ResizeObserver(() => placeAt(el, anchor));
    sizes.observe(el);
    return () => {
      sizes.disconnect();
      unplace(el);
    };
  }, [id, phone]);
}
