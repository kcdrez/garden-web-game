import { useLayoutEffect, type RefObject } from 'react';
import { beeRoute } from './beeRoute';

/** Where the bee goes: the parents' faces in their spots, the closed seed in its nursery spot. */
function measure(bee: HTMLElement, field: Element, spot: number, [a, b]: [number, number]): void {
  const face = (i: number) => field.querySelector(`.meadow-spot[data-mother="${i}"] .spot-art .plot-icon`);
  const first = face(a), second = face(b), seed = field.querySelector(`.meadow-clearing[data-spot="${spot}"] .seed-shell`);
  if (!first || !second || !seed) return;
  const rect = (el: Element) => el.getBoundingClientRect();
  const route = beeRoute(rect(field), rect(first), rect(second), rect(seed), bee.offsetWidth / 2);
  for (const [name, value] of Object.entries(route)) bee.style.setProperty(name, value);
}

/**
 * Measures the bee's route (bee-path spec §1) on mount, when fonts settle and whenever the field resizes (spots reflow),
 * and sets it on the bee as custom properties; the keyframes do the flying. `parents` null: keep the last route (the
 * bee is leaving from wherever it is).
 */
export function useBeeRoute(ref: RefObject<HTMLElement | null>, spot: number, parents: [number, number] | null): void {
  const [a, b] = parents ?? [-1, -1];
  useLayoutEffect(() => {
    const bee = ref.current, field = bee?.closest('.meadow-field');
    if (!bee || !field || a < 0) return;
    const update = () => measure(bee, field, spot, [a, b]);
    update();
    document.fonts?.ready.then(update);
    const watch = new ResizeObserver(update);
    watch.observe(field);
    return () => watch.disconnect();
  }, [a, b, spot]);
}
