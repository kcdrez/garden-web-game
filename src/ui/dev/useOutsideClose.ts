import { useEffect, type RefObject } from 'react';

/** Taps inside an open confirm (Reset, Jump to: a portal outside the panel) aren't outside. */
const DIALOG = '[role="alertdialog"]';

/** Is this tap outside the panel and outside any open confirm? */
export function tappedOutside(panel: Element | null, target: EventTarget | null): boolean {
  if (!panel || !(target instanceof Element)) return false;
  return !panel.contains(target) && !target.closest(DIALOG);
}

/**
 * While `open`, a pointerdown outside `ref` or Escape calls `close` (D116). The event isn't stopped,
 * so the outside tap still does what it was aimed at.
 */
export function useOutsideClose(ref: RefObject<Element | null>, open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (tappedOutside(ref.current, e.target)) close();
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
  }, [open, close]);
}
