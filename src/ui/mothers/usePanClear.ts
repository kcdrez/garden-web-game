import { useLayoutEffect, type RefObject } from 'react';

const CLEAR_GAP = 12;

/**
 * Scrolls the scene left so the selected friend isn't under the overlay card (D285). The panel gets `--pan` px of extra
 * scrollable room on its right (see `.place-panel::after`), so the garden stays scrollable sideways while the card is
 * open. Zero when they're already clear or nothing is selected.
 */
export function usePanClear(index: number | null, enabled: boolean, panel: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const box = panel.current;
    if (!box) return;
    const spot = index === null ? null : document.querySelector<HTMLElement>(`[data-role="mother"][data-mother="${index}"]`);
    const card = document.querySelector<HTMLElement>('aside.meadow-dock');
    const edge = card ? window.innerWidth - card.offsetWidth - CLEAR_GAP : 0;
    const pan = enabled && spot && card ? Math.max(0, Math.ceil(spot.getBoundingClientRect().right + box.scrollLeft - edge)) : 0;
    box.style.setProperty('--pan', `${pan}px`);
    box.scrollTo({ left: pan, behavior: 'smooth' });
  }, [index, enabled]);
}
