import { useEffect, useRef } from 'react';
import type { Clearing } from '../../game/pairing';
import type { GameState } from '../../game/state';
import type { Say } from '../useToast';
import { HATCHED_MESSAGE } from './labels';

/** Did the clearing's seed open between `before` and `after`? */
export const justHatched = (before: Clearing | null, after: Clearing | null): boolean =>
  before?.stage === 'pairing' && after?.stage === 'hatched';

/**
 * `🌱 A seedling in the Nursery` (D149) once when a seed opens: live, or once on return for one that opened while away
 * (`loaded`: the save as loaded, before its timers settle).
 */
export function useHatchToast(loaded: GameState, s: GameState, say: Say) {
  const last = useRef<Clearing | null>(loaded.clearing);
  useEffect(() => {
    const before = last.current;
    last.current = s.clearing;
    if (justHatched(before, s.clearing)) say(HATCHED_MESSAGE);
  }, [s.clearing]);
}
