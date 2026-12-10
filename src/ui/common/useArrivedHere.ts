import { useRef } from 'react';
import { useBecameTrue } from './useBecameTrue';

/**
 * True when `value` turned true on screen, until `place` (e.g. the tray's kind) changes from where it arrived:
 * a one-time arrival that doesn't replay when you come back.
 */
export function useArrivedHere<P>(value: boolean, place: P): boolean {
  const arrived = useBecameTrue(value);
  const at = useRef<{ place: P } | null>(null);
  const left = useRef(false);
  if (arrived && !at.current) at.current = { place };
  if (at.current && at.current.place !== place) left.current = true;
  return arrived && !left.current;
}
