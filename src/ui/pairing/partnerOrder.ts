import { pairCandidates, pairPartners } from '../../game/pairing';
import type { GameState } from '../../game/state';

/** A face in `Pollinate Pip with:`: who, and whether they're awake (a resting one shows blocked, D151 item 5). */
export type PartnerSpot = { index: number; awake: boolean };

/**
 * Who `index` can be pollinated with, in picker order: the awake ones, then the resting ones last (D147 item 3); in each,
 * the other kind first (the hybrid is the new thing, hatch spec §1), then the same kind, field order inside each.
 */
export function partnerOrder(s: GameState, index: number, now: number): PartnerSpot[] {
  const own = s.mothers![index].plant;
  const awake = new Set(pairPartners(s, index, now));
  const otherKindFirst = (list: number[]) => [...list.filter((i) => s.mothers![i].plant !== own), ...list.filter((i) => s.mothers![i].plant === own)];
  const spots = (list: number[], isAwake: boolean) => otherKindFirst(list).map((i) => ({ index: i, awake: isAwake }));
  const candidates = pairCandidates(s, index);
  return [...spots(candidates.filter((i) => awake.has(i)), true), ...spots(candidates.filter((i) => !awake.has(i)), false)];
}
