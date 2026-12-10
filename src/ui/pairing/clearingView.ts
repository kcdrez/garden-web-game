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
  /** While closed: the time left and how far along (0–1). */
  remainingMs: number;
  progress: number;
  /** Hatched and not yet met: the `New` pill and the rail's chip. */
  fresh: boolean;
};

/**
 * A rooted plant's stop on the bee's route while the clearing holds their seed or seedling: 1 the first-picked, 2 the
 * other (bee-path spec §1; the second's face rocks later); null if they aren't its parent.
 */
export function clearingStop(s: GameState, index: number): 1 | 2 | null {
  const at = s.clearing?.seedling.parents.indexOf(index) ?? -1;
  return at < 0 ? null : at === 0 ? 1 : 2;
}

/** The clearing's view at `now`. */
export function clearingView(s: GameState, clearing: Clearing, now: number): ClearingView {
  const { seedling } = clearing;
  const closed = clearing.stage === 'pairing';
  const remainingMs = closed ? Math.max(0, clearing.startedAt + clearing.ms - now) : 0;
  return {
    stage: clearing.stage, seedling, names: parentNames(s, seedling.parents),
    remainingMs, progress: closed && clearing.ms > 0 ? 1 - remainingMs / clearing.ms : 1,
    fresh: clearing.stage === 'hatched' && !clearing.seen,
  };
}
