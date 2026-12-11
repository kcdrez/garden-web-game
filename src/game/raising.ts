// Raising a friend (the first-friend slice's R2, D190, and S2, D194; the cradle row, D225; Meadow builds only): a pair's
// seedling planted in its place in the row (cradle.ts) sprouts, and at sprout they speak first, then you name them.
// They stay a sprout until their flower is due, at its time from planting, by the raise ladder (D227; the leaves stage
// is cut, D246); then they bloom on their own (#108) and step into the Meadow and can pair. Pure rules: `now`, the B+
// `pace`, the `rng` and the build's raise ladder (its core's, content.ts CORES) come in as arguments.

import { CORES, FIRST_FRIEND, MEADOW_START, PLAY_PACE, type BPlusPace } from './content';
import type { Rng } from './colour';
import { hasSprouted, plantedIn, type PlantedCell } from './cradle';
import { giftsOnBloom } from './elderGifts';
import { yourRooted } from './family';
import type { Friend } from './friends';
import { newGift } from './gifts';
import { changeMothers, newMother, type Rooting } from './mothers';
import { cleanName } from './names';
import { closeSpot, changeSpot } from './nursery';
import { ladderStep, type PairingLadder } from './pairingLadder';
import { patternTrait } from './patterns';
import type { Seedling } from './hatch';
import { settle } from './settle';
import type { GameState, Result } from './state';

/** A friend being raised: when their flower is due (an old save's leaves times, D190, D225, are left unread: done). */
export interface Raise {
  flowerAt: number;
}

/** Where a friend is in their raise: a sprout, then, once due, the flower waits for the bloom tap. */
export type RaiseStage = { kind: 'sprout'; flowerInMs: number } | { kind: 'flowerDue' };

/** Their raise stage at `now`. */
export const raiseStage = (raise: Raise, now: number): RaiseStage =>
  (now < raise.flowerAt ? { kind: 'sprout', flowerInMs: raise.flowerAt - now } : { kind: 'flowerDue' });

/** Friends named in the row so far, still being raised. */
const beingRaised = (s: GameState): number => s.nursery.filter(({ clearing }) => clearing?.stage === 'planted' && clearing.friend).length;

/** How many friends you've raised so far (D227): yours in the Meadow, and those named before, still growing. */
export const raisedSoFar = (s: GameState): number => yourRooted(s).length + beingRaised(s);

/** The raise of a friend planted at `plantedAt`, named in `s`: the flower ladder's step for friends raised so far. */
const newRaise = (s: GameState, plantedAt: number, flowerMs: PairingLadder): Raise =>
  ({ flowerAt: plantedAt + ladderStep(flowerMs, raisedSoFar(s)) });

/** A newly named friend: the personality they sprouted with, a gift kept for the save's shape (hidden, D185), their raise. */
const namedFriend = (
  s: GameState, name: string, cell: PlantedCell, now: number, pace: BPlusPace, rng: Rng, flowerMs: PairingLadder,
): Friend => ({
  name, personality: cell.seedling.personality, since: now, gift: newGift(now, pace, rng), stages: { grownMs: 0, readyMs: 0 },
  raise: newRaise(s, cell.plantedAt, flowerMs),
});

/** Name the sprout in place `spot` of the row (S2): they become a friend being raised, on the build's `flowerMs` ladder. */
export function nameInRow(
  state: GameState, spot: number, now: number, pace: BPlusPace, typed: string, rng: Rng = Math.random,
  flowerMs: PairingLadder = CORES.slow.flowerMs,
): Result {
  const s = settle(state, now);
  const cell = plantedIn(s, spot);
  if (!cell || cell.friend || !hasSprouted(cell, now)) return { ok: false, error: 'No sprout to name there' };
  const name = cleanName(typed);
  if (!name) return { ok: false, error: 'They need a name' };
  const friend = namedFriend(s, name, cell, now, pace, rng, flowerMs);
  return { ok: true, state: changeSpot(s, spot, () => ({ clearing: { ...cell, friend } })) };
}

/** Who a friend raised from this seedling becomes in the Meadow. */
const rootingOf = (seedling: Seedling, { name, personality, since }: Friend): Rooting =>
  ({ name, personality, plant: seedling.plant, colour: seedling.colour, ...patternTrait(seedling), parents: seedling.parents, since });

/** A friend who blooms joins the Meadow at its pace: no upkeep, so everyone stays awake (MEADOW_START.pace, D183). */
const MEADOW_PACE: BPlusPace = { ...PLAY_PACE, ...MEADOW_START.pace };

/**
 * The friend in place `spot` blooms at `at` (#108: on their own, no tap): they step into the Meadow (their gift on the
 * way carries over) and the place closes. A parent elder whose gift waits gives it now (D243).
 */
function bloomAt(s: GameState, spot: number, at: number): GameState {
  const cell = plantedIn(s, spot)!;
  const mother = newMother(rootingOf(cell.seedling, cell.friend!), cell.friend!.gift, at, MEADOW_PACE);
  const rooted = changeMothers(closeSpot(s, spot), at, [...(s.mothers ?? []), mother]);
  return giftsOnBloom(rooted, cell.seedling.parents, at, FIRST_FRIEND.voices);
}

/** The friend in the row whose flower is due soonest, by `now`: their place and flower time; or null. */
function firstDue(s: GameState, now: number): { spot: number; at: number } | null {
  const due = s.nursery.flatMap(({ clearing }, spot) => {
    const at = clearing?.stage === 'planted' ? clearing.friend?.raise?.flowerAt : undefined;
    return at !== undefined && at <= now ? [{ spot, at }] : [];
  });
  return due.reduce<{ spot: number; at: number } | null>((first, d) => (!first || d.at < first.at ? d : first), null);
}

/** For `settle`: every friend whose flower is due by `now` blooms on their own, at that time, the soonest first. */
export function bloomDue(s: GameState, now: number): GameState {
  const next = firstDue(s, now);
  return next ? bloomDue(bloomAt(s, next.spot, next.at), now) : s;
}
