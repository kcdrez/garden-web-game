import type { Seedling } from '../../game/hatch';
import type { Clearing } from '../../game/pairing';
import type { GameState } from '../../game/state';
import { parentNames } from './labels';

/** The busy clearing as the field draws it (hatch spec §2–3). */
export type ClearingView = {
  stage: Clearing['stage'];
  seedling: Seedling;
  /** The parents' names, in pairing order (labels, the name pill, the card). */
  names: [string, string];
  /** Which parent stands on each side: [left, right], indexes in the Meadow. */
  sides: [number, number];
  /** While closed: the time left and how far along (0–1). */
  remainingMs: number;
  progress: number;
  /** Hatched and not yet met: the `New` pill and the rail's chip. */
  fresh: boolean;
};

/**
 * Who stands where: for two kinds, each on the side nearer their spot (the lower Meadow index is further up and left
 * in the field's grid) [PLACEHOLDER: by index, not measured spot positions]; for one kind, the first-picked on the left.
 */
export function clearingSides(s: GameState, [a, b]: [number, number]): [number, number] {
  const sameKind = s.mothers![a].plant === s.mothers![b].plant;
  return sameKind || a < b ? [a, b] : [b, a];
}

/** The clearing's view at `now`. */
export function clearingView(s: GameState, clearing: Clearing, now: number): ClearingView {
  const { seedling } = clearing;
  const closed = clearing.stage === 'pairing';
  const remainingMs = closed ? Math.max(0, clearing.startedAt + clearing.ms - now) : 0;
  return {
    stage: clearing.stage, seedling, names: parentNames(s, seedling.parents), sides: clearingSides(s, seedling.parents),
    remainingMs, progress: closed && clearing.ms > 0 ? 1 - remainingMs / clearing.ms : 1,
    fresh: clearing.stage === 'hatched' && !clearing.seen,
  };
}
