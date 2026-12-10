import { useEffect, useRef } from 'react';
import type { Place } from '../uiState';

/**
 * Desktop's place panel is the page's one scroll container (D151 item 4). When the place changes it starts at the top
 * and takes focus, so wheel and keys scroll it; it keeps its position while you stay in the place. Not on first load.
 */
export function usePanelScroll(place: Place, desktop: boolean) {
  const ref = useRef<HTMLElement>(null);
  const shown = useRef(place);
  useEffect(() => {
    if (shown.current === place) return;
    shown.current = place;
    const panel = ref.current;
    if (!panel || !desktop) return;
    panel.scrollTop = 0;
    panel.focus({ preventScroll: true });
  }, [place, desktop]);
  return ref;
}
