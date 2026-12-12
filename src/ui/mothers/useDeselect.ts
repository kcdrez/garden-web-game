import { useEffect } from 'react';

/** Taps on these never count as "empty scene": controls, the card, an open popover or a toast. */
const KEEPS_SELECTION = 'button, a, input, textarea, select, [role="dialog"], aside.meadow-dock, .toast';

/**
 * While a friend is selected (`index` set), a tap on empty scene or Esc deselects them (D285). Tapping the plant again
 * is the spot's own toggle. Esc inside a text field (renaming) is left to the field.
 */
export function useDeselect(index: number | null, deselect: () => void) {
  useEffect(() => {
    if (index === null) return;
    const onTap = (e: PointerEvent) => {
      if (!(e.target as Element).closest(KEEPS_SELECTION)) deselect();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !(e.target as Element).matches('input, textarea')) deselect();
    };
    document.addEventListener('pointerdown', onTap);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onTap);
      document.removeEventListener('keydown', onKey);
    };
  }, [index]);
}
