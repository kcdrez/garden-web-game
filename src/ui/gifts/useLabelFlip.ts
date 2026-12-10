import { useEffect, useRef, useState } from 'react';
import { tokenMs } from '../messageTimes';

/**
 * True for one `--dur-pulse` after watering changes the gift label while it's on screen (D50: the
 * chip's one-time ring). Opening the details with a label already changed doesn't ring.
 */
export function useLabelFlip(label: string, watered: boolean): boolean {
  const last = useRef(label);
  const [flipping, setFlipping] = useState(false);
  useEffect(() => {
    if (label === last.current) return;
    last.current = label;
    setFlipping(watered);
  }, [label]);
  useEffect(() => {
    if (!flipping) return;
    const t = window.setTimeout(() => setFlipping(false), tokenMs('--dur-pulse'));
    return () => window.clearTimeout(t);
  }, [flipping]);
  return flipping;
}
