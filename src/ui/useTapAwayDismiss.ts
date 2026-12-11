import { useEffect, type RefObject } from 'react';

/**
 * A message that goes on the next tap outside `inside` (that tap still does its job, e.g. planting the gift), or on
 * Esc: the gardener's word (tutorial, no timer) and every toast (#208: a toast never holds up the next tap). A tap
 * inside does nothing.
 */
export function useTapAwayDismiss(active: boolean, inside: RefObject<HTMLElement | null>, dismiss: () => void) {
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
