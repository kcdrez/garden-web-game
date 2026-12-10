import { useEffect, useState, type RefObject } from 'react';

/** Whether the element is on screen now (a phone may have it scrolled away); follows it as it scrolls. */
export function useInView(ref: RefObject<Element | null>): boolean {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const watch = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return inView;
}
