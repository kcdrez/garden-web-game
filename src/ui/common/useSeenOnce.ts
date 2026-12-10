import { useEffect, useState, type RefObject } from 'react';

/** How much of the element must be on screen to count as seen: not just an edge peeking in. */
const SEEN_SHARE = 0.6;

/**
 * Once `armed`, true from the first moment most of the element is on screen (a desktop rail may have it scrolled
 * away). On a phone the glowing entries are tabs in the bar (D120), which is always on screen, so no bar inset is needed.
 */
export function useSeenOnce(ref: RefObject<Element | null>, armed: boolean): boolean {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!armed || seen || !el) return;
    const watch = new IntersectionObserver(([entry]) => entry.intersectionRatio >= SEEN_SHARE && setSeen(true), { threshold: SEEN_SHARE });
    watch.observe(el);
    return () => watch.disconnect();
  }, [armed, seen]);
  return seen;
}
