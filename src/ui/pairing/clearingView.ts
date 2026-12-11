import type { Seedling } from '../../game/hatch';
import type { Clearing } from '../../game/pairing';
import { busySpots } from '../../game/nursery';
import type { GameState } from '../../game/state';
import { parentNames } from './labels';

/** A busy nursery spot as the field draws it (hatch spec §2–3). */
export type ClearingView = {
  /** Which nursery spot it is. */
  spot: number;
  stage: Clearing['stage'];
  /** The seedling shown; for a pod (D221), its shared body with no pattern (the seeds differ only in pattern). */
  seedling: Seedling;
  /** A pod's four seeds to pick from (D221); empty when it opens straight to one. */
  pod: Seedling[];
  /** The present's other seedlings, beside the first (D216's stowaway); empty for most. */
  extras: Seedling[];
  /** The parents' names, in pairing order (labels, the name pill, the card). */
  names: [string, string];
  /** While closed: the time left and how far along (0–1). */
  remainingMs: number;
  progress: number;
  /** Hatched and not yet met: the `New` pill and the rail's chip. */
  fresh: boolean;
  /** Ready and not yet opened, where seeds wait wrapped (D214): the closed seed, its look still hidden. */
  wrapped: boolean;
};

/**
 * Busy spots with a bee at work first, so a plant's stop follows the pairing they're in over an older seedling; a seed
 * planted in the row (D225) isn't on the bee's route.
 */
const pairingFirst = (s: GameState) => busySpots(s).filter(({ clearing }) => clearing.stage !== 'planted').sort((a, b) => Number(a.clearing.stage !== 'pairing') - Number(b.clearing.stage !== 'pairing'));

/**
 * A rooted plant's stop on the bee's route while a spot holds their seed or seedling: 1 the first-picked, 2 the
 * other (bee-path spec §1; the second's face rocks later); null if they aren't a parent in any spot.
 */
export function clearingStop(s: GameState, index: number): 1 | 2 | null {
  const at = pairingFirst(s).map(({ clearing }) => clearing.seedling.parents.indexOf(index)).find((i) => i >= 0) ?? -1;
  return at < 0 ? null : at === 0 ? 1 : 2;
}

/** A pod's shared look: its seeds' kind and colour, no pattern. */
function podBody({ pattern: _, copies: _c, ...body }: Seedling): Seedling {
  return body;
}

/** Nursery spot `spot`'s view at `now`; `wraps`: a ready seed waits wrapped until it's opened (D214). */
export function clearingView(s: GameState, spot: number, clearing: Clearing, now: number, wraps = false): ClearingView {
  const seedling = clearing.pod ? podBody(clearing.seedling) : clearing.seedling;
  const closed = clearing.stage === 'pairing';
  const remainingMs = closed ? Math.max(0, clearing.startedAt + clearing.ms - now) : 0;
  const fresh = clearing.stage === 'hatched' && !clearing.seen;
  return {
    spot, stage: clearing.stage, seedling, pod: clearing.pod ?? [], extras: clearing.extras ?? [], names: parentNames(s, seedling.parents),
    remainingMs, progress: closed && clearing.ms > 0 ? 1 - remainingMs / clearing.ms : 1,
    fresh, wrapped: wraps && fresh,
  };
}
