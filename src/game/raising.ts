// Raising a friend (the first-friend slice's R2, D190, and S2, D194; the cradle row, D225; Meadow builds only): a pair's
// seedling planted in its place in the row (cradle.ts) sprouts, and at sprout they speak first, then you name them.
// Their leaves come on their own (L1) and their flower at its time from planting, by the raise ladder (D227); the bloom
// waits for your tap, and they step into the Meadow and can pair. Pure rules: `now`, the B+ `pace` and the `rng` come
// in as arguments. [Until the row's UI lands, a seedling on a bed is raised the same way: `isUnnamedSprout`, `nameSprout`.]

import { FIRST_FRIEND, type BPlusPace } from './content';
import type { Rng } from './colour';
import { hasSprouted, plantedIn } from './cradle';
import { yourRooted } from './family';
import type { Friend } from './friends';
import { newGift } from './gifts';
import { changeMothers, newMother, type Rooting } from './mothers';
import { cleanName } from './names';
import { closeSpot, changeSpot } from './nursery';
import { ladderStep } from './pairingLadder';
import { patternTrait } from './patterns';
import type { Seedling } from './hatch';
import { tileStatus } from './plots';
import { settle } from './settle';
import type { GameState, Result } from './state';

/** A friend being raised: when their leaves and flower are due. `leavesTapped`: an old save's tap (D190), now unused. */
export interface Raise {
  leavesAt: number;
  flowerAt: number;
  leavesTapped?: number;
}

/** Where a friend is in their raise: the leaves come on their own (L1); the flower, once due, waits for the bloom tap. */
export type RaiseStage =
  | { kind: 'sprout'; leavesInMs: number }
  | { kind: 'leaves'; flowerInMs: number }
  | { kind: 'flowerDue' };

/** Their raise stage at `now`. */
export function raiseStage(raise: Raise, now: number): RaiseStage {
  if (now < raise.leavesAt) return { kind: 'sprout', leavesInMs: raise.leavesAt - now };
  return now < raise.flowerAt ? { kind: 'leaves', flowerInMs: raise.flowerAt - now } : { kind: 'flowerDue' };
}

/** Friends named in the row (or on a bed) so far, still being raised. */
const beingRaised = (s: GameState): number =>
  s.nursery.filter(({ clearing }) => clearing?.stage === 'planted' && clearing.friend).length + s.plots.filter((p) => p?.friend?.raise).length;

/** How many friends you've raised so far (D227): yours in the Meadow, and those named before, still growing. */
export const raisedSoFar = (s: GameState): number => yourRooted(s).length + beingRaised(s);

/** The raise of a friend planted at `plantedAt`, named in `s`: the leaves' and flower's steps for friends raised so far. */
const newRaise = (s: GameState, plantedAt: number): Raise => {
  const n = raisedSoFar(s);
  return { leavesAt: plantedAt + ladderStep(FIRST_FRIEND.raise.leavesMs, n), flowerAt: plantedAt + ladderStep(FIRST_FRIEND.raise.flowerMs, n) };
};

/** A newly named friend: the personality they sprouted with, a gift kept for the save's shape (hidden, D185), their raise. */
const namedFriend = (s: GameState, name: string, personality: Friend['personality'], plantedAt: number, now: number, pace: BPlusPace, rng: Rng): Friend => ({
  name, personality, since: now, gift: newGift(now, pace, rng), stages: { grownMs: 0, readyMs: 0 }, raise: newRaise(s, plantedAt),
});

/** Name the sprout in place `spot` of the row (S2): they become a friend being raised. */
export function nameInRow(state: GameState, spot: number, now: number, pace: BPlusPace, typed: string, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  const cell = plantedIn(s, spot);
  if (!cell || cell.friend || !hasSprouted(cell, now)) return { ok: false, error: 'No sprout to name there' };
  const name = cleanName(typed);
  if (!name) return { ok: false, error: 'They need a name' };
  const friend = namedFriend(s, name, cell.seedling.personality, cell.plantedAt, now, pace, rng);
  return { ok: true, state: changeSpot(s, spot, () => ({ clearing: { ...cell, friend } })) };
}

/** Who a friend raised from this seedling becomes in the Meadow. */
const rootingOf = (seedling: Seedling, { name, personality, since }: Friend): Rooting =>
  ({ name, personality, plant: seedling.plant, colour: seedling.colour, ...patternTrait(seedling), parents: seedling.parents, since });

/**
 * The bloom tap (D225): once their flower is due, the friend in place `spot` steps into the Meadow (their gift on the
 * way carries over) and the place closes.
 */
export function bloom(state: GameState, spot: number, now: number, pace: BPlusPace): Result {
  const s = settle(state, now);
  const cell = plantedIn(s, spot);
  const friend = cell?.friend;
  if (!cell || !friend?.raise || raiseStage(friend.raise, now).kind !== 'flowerDue') return { ok: false, error: 'Not in flower yet' };
  const mother = newMother(rootingOf(cell.seedling, friend), friend.gift, now, pace);
  return { ok: true, state: changeMothers(closeSpot(s, spot), now, [...(s.mothers ?? []), mother]) };
}

/** Is the plant on this tile a pair's seedling that has sprouted and has no name yet (S2: it speaks, then you name it)? */
export function isUnnamedSprout(s: GameState, tile: number, now: number): boolean {
  const plot = s.plots[tile];
  return !!plot?.hatch && !plot.friend && tileStatus(s, tile, now).kind === 'ready';
}

/** Name the sprout on this tile (a bed, until the row's UI lands): they become a friend being raised. */
export function nameSprout(state: GameState, tile: number, now: number, pace: BPlusPace, typed: string, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  const plot = s.plots[tile];
  if (!plot || !isUnnamedSprout(s, tile, now)) return { ok: false, error: 'No sprout to name there' };
  const name = cleanName(typed);
  if (!name) return { ok: false, error: 'They need a name' };
  const friend = namedFriend(s, name, plot.hatch!.personality, plot.plantedAt, now, pace, rng);
  const plots = s.plots.slice();
  plots[tile] = { ...plot, friend };
  return { ok: true, state: { ...s, plots } };
}
