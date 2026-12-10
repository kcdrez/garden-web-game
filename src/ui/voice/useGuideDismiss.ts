import { useEffect, type RefObject } from 'react';

/**
 * The gardener's word has no timer (tutorial): it goes on the next tap outside `inside` (that tap still does
 * its job, e.g. planting the gift), or on Esc. A tap on the card itself does nothing.
 */
export function useGuideDismiss(active: boolean, inside: RefObject<HTMLElement | null>, dismiss: () => void) {
  useEffect(() => {
    if (!active) return;
    const onTap = (e: PointerEvent) => {
      if (!inside.current?.contains(e.target as Node)) dismiss();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    document.addEventListener('pointerdown', onTap, true);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onTap, true);
      document.removeEventListener('keydown', onKey);
    };
  }, [active]);
}
