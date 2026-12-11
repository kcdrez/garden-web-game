import { pairCandidates, pairingOf, pairPartners } from '../../game/pairing';
import type { GameState } from '../../game/state';
import { motherStatesAt } from '../../game/wellMothers';

/**
 * A face in `Pollinate Pip with:`: who, whether they're awake (a resting one shows blocked, D151 item 5), and while a
 * bee is with them, the time it has left (busy, shown blocked, D212); else null.
 */
export type PartnerSpot = { index: number; awake: boolean; busyMs: number | null };

/** A partner's group in the list: free first, then busy with a bee, then resting. */
const rank = (spot: PartnerSpot, free: Set<number>): number => (free.has(spot.index) ? 0 : spot.busyMs !== null ? 1 : 2);

/**
 * Who `index` can be pollinated with, in picker order: the free ones, then those a bee is with (D212), then the resting
 * ones last (D147 item 3); in each, the other kind first (the hybrid is the new thing, hatch spec §1), then the same
 * kind, field order inside each.
 */
export function partnerOrder(s: GameState, index: number, now: number): PartnerSpot[] {
  const own = s.mothers![index].plant;
  const free = new Set(pairPartners(s, index, now));
  const states = motherStatesAt(s, now);
  const busyMs = (i: number) => pairingOf(s, i, now)?.remainingMs ?? null;
  const spots = pairCandidates(s, index).map((i) => ({ index: i, awake: states[i] === 'drinking', busyMs: busyMs(i) }));
  const otherKindFirst = (list: PartnerSpot[]) => [...list.filter((p) => s.mothers![p.index].plant !== own), ...list.filter((p) => s.mothers![p.index].plant === own)];
  return [0, 1, 2].flatMap((group) => otherKindFirst(spots.filter((p) => rank(p, free) === group)));
}
