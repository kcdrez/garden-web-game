import { useLayoutEffect, useState } from 'react';

const CLEAR_GAP = 12;

/**
 * How far (px) the scene shifts left so the selected friend isn't under the overlay card (D285). Zero when they're
 * already clear or nothing is selected. Applied as a transform only: no layout change.
 */
export function usePanClear(index: number | null, enabled: boolean): number {
  const [pan, setPan] = useState(0);
  useLayoutEffect(() => {
    const spot = index === null ? null : document.querySelector<HTMLElement>(`[data-role="mother"][data-mother="${index}"]`);
    const card = document.querySelector<HTMLElement>('aside.meadow-dock');
    if (!enabled || !spot || !card) {
      setPan(0);
      return;
    }
    const edge = window.innerWidth - card.offsetWidth - CLEAR_GAP;
    setPan((now) => Math.max(0, Math.ceil(spot.getBoundingClientRect().right + now - edge)));
  }, [index, enabled]);
  return pan;
}
