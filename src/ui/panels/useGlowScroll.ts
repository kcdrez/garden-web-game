import { useEffect, useRef } from 'react';

/** Bring the glowing chapter into view when a requirement link points at it (`n` changes per link tap). */
export function useGlowScroll(n: number | undefined) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (n) ref.current?.querySelector('.glow')?.scrollIntoView({ block: 'nearest' });
  }, [n]);
  return ref;
}
