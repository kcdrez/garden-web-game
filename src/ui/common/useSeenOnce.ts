import { useEffect, useState, type RefObject } from 'react';

/** Once `armed`, true from the first moment the element is on screen (a phone may have it scrolled away). */
export function useSeenOnce(ref: RefObject<Element | null>, armed: boolean): boolean {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!armed || seen || !el) return;
    const watch = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true));
    watch.observe(el);
    return () => watch.disconnect();
  }, [armed, seen]);
  return seen;
}
