import { useEffect, useRef } from 'react';
import type { NurserySpot } from '../../game/nursery';
import type { Clearing } from '../../game/pairing';
import type { GameState } from '../../game/state';
import type { Say } from '../useToast';
import { WRAPPED_SEEDS } from '../../mode';
import { HATCHED_MESSAGE, READY_MESSAGE } from './labels';

/** Did a spot's seed open between `before` and `after`? */
export const justHatched = (before: Clearing | null, after: Clearing | null): boolean =>
  before?.stage === 'pairing' && after?.stage === 'hatched';

/** Did any nursery spot's seed open between `before` and `after`? */
export const anyHatched = (before: NurserySpot[], after: NurserySpot[]): boolean =>
  after.some((spot, i) => justHatched(before[i]?.clearing ?? null, spot.clearing));

/**
 * `🌱 A seedling in the Nursery` (D149), or where seeds wait wrapped `🌱 A seed is ready to open` (D214), once when a seed opens: live, or once on return for one that opened while away
 * (`loaded`: the save as loaded, before its timers settle).
 */
export function useHatchToast(loaded: GameState, s: GameState, say: Say) {
  const last = useRef<NurserySpot[]>(loaded.nursery);
  useEffect(() => {
    const before = last.current;
    last.current = s.nursery;
    if (anyHatched(before, s.nursery)) say(WRAPPED_SEEDS ? READY_MESSAGE : HATCHED_MESSAGE);
  }, [s.nursery]);
}
