import { useEffect, type RefObject } from 'react';

/** Taps inside an open confirm (Reset, Jump to: a portal outside the panel) aren't outside. */
const DIALOG = '[role="alertdialog"]';

/** Is this tap outside the area and outside anything matching `keep` (overlays that belong to it)? */
export function tappedOutside(area: Element | null, target: EventTarget | null, keep = DIALOG): boolean {
  if (!area || !(target instanceof Element)) return false;
  return !area.contains(target) && !target.closest(keep);
}

/**
 * While `open`, a pointerdown outside `ref` (and outside `keep`, default: an open confirm) or Escape calls `close` (D116).
 * The event isn't stopped, so the outside tap still does what it was aimed at.
 */
export function useOutsideClose(ref: RefObject<Element | null>, open: boolean, close: () => void, keep = DIALOG) {
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (tappedOutside(ref.current, e.target, keep)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.querySelector(DIALOG)) close();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close, keep]);
}
