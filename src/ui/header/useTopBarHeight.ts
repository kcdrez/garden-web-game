import { useEffect, useRef } from 'react';

/**
 * Keep `--top-bar-h` on the page equal to the top bar's real height (it wraps the helper chips onto a second line at
 * 760–1365px), so desktop's --plot clamp fits the bed in the window under it (the page never scrolls, D151 item 4).
 * Returns the bar's ref.
 */
export function useTopBarHeight() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    const root = document.documentElement.style;
    const observer = new ResizeObserver(() => root.setProperty('--top-bar-h', `${bar.offsetHeight}px`));
    observer.observe(bar);
    return () => {
      observer.disconnect();
      root.removeProperty('--top-bar-h');
    };
  }, []);
  return ref;
}
