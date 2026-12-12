// Test 2's pairing (plan 2026-12-09, Step 8 refresh; D104): two awake rooted plants pair, a nursery spot (the Meadow's
// clearing) holds their seed, and when the pairing ends it has opened into a seedling. Both skip a gift: their gift
// clocks stop while they pair (a ripe gift stays ripe and takeable). One pairing per open spot (see nursery.ts), and a
// plant is in one pairing at a time. Pure rules: `now`, the B+ `pace`, the `rng` and the nursery's rules come in as
// arguments; the seedling is rolled when the pairing starts and stored, so `settle` (which has no rng) can open it at
// the stored end time.

import { PAIR_VERB, PAIRING, PLANTS, type BPlusPace, type PersonalityId, type PlantId } from './content';
import type { Rng } from './colour';
import { nudgeAfterPairing } from './elderGifts';
import { bothElders, isElder } from './family';
import { rollPod, type Seedling } from './hatch';
import { podSeed, type PodSeed } from './pod';
import { changeMothers, syncMothers, type Mother } from './mothers';
import { pacedMs } from './pace';
import { beeCount, beePairings, changeBee, chosenBee } from './bees';
import { knackFlightMs, knackRestMs } from './beeKnack';
import { restAfter, restingBees, withRest } from './beeRest';
import { changeSpot, pairingSpotOf, seedPlace, spotAt, type NurseryRules } from './nursery';
import { ladderStep } from './pairingLadder';
import type { GameState, Result } from './state';
import { settle } from './settle';
import { motherStatesAt } from './wellMothers';
import { stowaways } from './sport';
import type { Planted } from './cradle';

/**
 * A build's pairing rules: its nursery, the personalities a seedling's "any" roll draws from (none: the normal game's),
 * and the pairing whose seed comes out spotted (none: never; the first-friend slice's T2, sport.ts).
 */
export type PairingRules = NurseryRules & { voices?: readonly PersonalityId[]; spotsAt?: number };

/**
 * A nursery place's contents: a pair's closed seed while `bee` works (B4-1) until its time is up, then their seedling,
 * waiting to be taken. The seed is a pod (D221, pod.ts): `seedling` is the one shown, `pod` the four to pick from when
 * they differ. A present can hold more than one friend (D216's stowaway): `extras` wait behind it, taken one after the
 * other. In the cradle row (D225) the seed picked is planted right there and raised (`planted`, cradle.ts).
 */
export type Clearing = PodSeed & { extras?: Seedling[] } & (
  | { stage: 'pairing'; startedAt: number; ms: number; bee: number }
  | { stage: 'hatched'; hatchedAt: number; seen?: true }
  | Planted
);

/** How long a pairing takes at this pace (one gift's design time ÷ BPLUS_PACE.pairing). */
export const pairingMs = (pace: BPlusPace): number => pacedMs(PAIRING.ms, pace, 'pairing');

/**
 * How long the next pairing takes: the ladder's step for the pairings the bee that would go has carried (`bee` if
 * they're home, else the first bee home at `now`, or the first bee when none is), scaled by their knack (D288), or
 * without a ladder, `pairingMs`.
 */
export function nextPairingMs(s: GameState, now: number, pace: BPlusPace, rules: NurseryRules = {}, bee?: number): number {
  if (!rules.ladder) return pairingMs(pace);
  const going = chosenBee(s, now, rules, bee) ?? 0;
  return knackFlightMs(ladderStep(rules.ladder, beePairings(s, going)), going, rules);
}

/** Can a rooted plant of this kind pair (test 2: radish and pumpkin)? */
export const canPairKind = (plant: PlantId): boolean => PAIRING.kinds.includes(plant);

/**
 * Does this rooted plant's details offer 🐝 Pollinate at all? Not while a bee is at them, never for a hybrid, and not for
 * an elder until one of your friends is in the Meadow (they never pair with each other).
 */
export function offersPair(s: GameState, index: number): boolean {
  const m = s.mothers?.[index];
  return !!m && !m.pairing && canPairKind(m.plant) && (!isElder(m) || pairCandidates(s, index).length > 0);
}

/** The other rooted plants `index` could ever pair with, awake or not (any pairing kind, the same one too; never two elders). */
export const pairCandidates = (s: GameState, index: number): number[] =>
  (s.mothers ?? []).flatMap((m, i) => (i !== index && canPairKind(m.plant) && !bothElders(s.mothers!, index, i) ? [i] : []));

/** The awake rooted plants `index` could pair with now: not one a bee is already with (one pairing at a time, D212). */
export function pairPartners(state: GameState, index: number, now: number): number[] {
  const s = settle(state, now);
  const states = motherStatesAt(s, now);
  return pairCandidates(s, index).filter((i) => states[i] === 'drinking' && !s.mothers![i].pairing);
}

/** Why a plant can't pick a partner when there's no one to pair with (an elder's own seed doesn't need one). */
export const NO_PARTNER = 'No partner in the Garden yet';

/**
 * No bee home: one is `the clearing` (as built), more are the Meadow's bees (B4-1), some resting (D247).
 * [PLACEHOLDER: words]
 */
function busyText(s: GameState, now: number, rules: NurseryRules): string {
  if (restingBees(s, now).length) return 'Every bee is out or resting';
  return beeCount(s, rules, now) === 1 ? 'The clearing is busy' : 'Every bee is out';
}

/**
 * Why `index` can't pick a partner now, or null: them not awake (said first: it's the player's to fix, D147 item 3),
 * every nursery spot busy, or no one else to pair with. Sleeping partners don't block: the list shows them, blocked.
 */
export function pairBlock(state: GameState, index: number, now: number, rules: NurseryRules = {}): string | null {
  const s = settle(state, now);
  const m = s.mothers?.[index];
  if (!m) return 'No one there';
  if (m.pairing) return `A bee is ${PAIR_VERB.ing} ${m.name}`;
  if (!canPairKind(m.plant)) return `A ${PLANTS[m.plant].name.toLowerCase()} can't be ${PAIR_VERB.done} yet`;
  if (motherStatesAt(s, now)[index] !== 'drinking') return `Wake ${m.name} first`;
  if (chosenBee(s, now, rules) === null) return busyText(s, now, rules);
  return pairCandidates(s, index).length ? null : NO_PARTNER;
}

/** A parent as the pairing starts: pairing, and saying so. */
const startsPairing = (m: Mother, at: number): Mother => ({ ...m, pairing: true, said: { line: 'paired', at } });

/** A parent as the pairing ends: no longer pairing, and their seed has hatched. */
function endsPairing(m: Mother, at: number): Mother {
  const { pairing: _, ...rest } = m;
  return { ...rest, said: { line: 'hatched', at } };
}

/** A copy of the mothers with both parents changed by `change`. */
export const withParents = (mothers: Mother[], parents: number[], change: (m: Mother) => Mother): Mother[] =>
  mothers.map((m, i) => (parents.includes(i) ? change(m) : m));

/**
 * Pair `index` with `partner`: their seedling is rolled now, the first free nursery spot holds the seed for one gift's
 * (paced) time, or its ladder's next step when there is one, both their gifts pause from now, and it counts as a
 * pairing, for the spot and in all (the gardener may point at a waiting elder, D243). `bee`: the one to send, if home (D288).
 */
export function startPairing(
  state: GameState, index: number, partner: number, now: number, pace: BPlusPace, rng: Rng = Math.random, rules: PairingRules = {}, bee?: number,
): Result {
  const s = settle(state, now);
  const block = pairBlock(s, index, now, rules);
  if (block) return { ok: false, error: block };
  const name = s.mothers![index].name;
  if (!pairPartners(s, index, now).includes(partner)) return { ok: false, error: `${name} can't be ${PAIR_VERB.done} with them now` };
  return { ok: true, state: nudgeAfterPairing(placeSeed(s, [index, partner], now, pace, rng, rules, bee)) };
}

/** The seed a pairing places: its pod, and on the build's spots pairing a spotted stowaway of the shown seed (D216). */
function newSeed(s: GameState, seed: PodSeed, pairing: number, bee: number, ms: number, now: number, rules: PairingRules): Clearing {
  const extras = rules.spotsAt === undefined ? [] : stowaways(s, seed.seedling, pairing, rules.spotsAt);
  return { stage: 'pairing', startedAt: now, ms, ...seed, bee, ...(extras.length ? { extras } : {}) };
}

/**
 * The first bee home visits `parents` (both the same for an elder's own seed, elderSeeds.ts): their seedling is rolled
 * now (with a spotted stowaway on the build's set pairing), the seed lies in the nursery for the bee's ladder step, the
 * parents pause, it counts as a pairing, for the bee and in all, and the bee rests after it (the build's rest, D247). `chosen`: the bee to send, if
 * home (D288), else the first home. The caller has checked a bee is home and the parents are free.
 */
export function placeSeed(s: GameState, parents: [number, number], now: number, pace: BPlusPace, rng: Rng, rules: PairingRules, chosen?: number): GameState {
  const pairing = (s.pairings ?? 0) + 1;
  const bee = chosenBee(s, now, rules, chosen)!;
  const ms = nextPairingMs(s, now, pace, rules, bee);
  const seed = podSeed(rollPod(s.mothers!, parents, rng, rules.voices));
  const placed = changeSpot(s, seedPlace(s), () => ({ clearing: newSeed(s, seed, pairing, bee, ms, now, rules) }));
  const flown = changeBee({ ...placed, pairings: pairing }, bee, (n) => n + 1, rules);
  const mothers = withParents(s.mothers!, parents, (m) => startsPairing(m, now));
  return changeMothers(withRest(flown, bee, now + ms, knackRestMs(restAfter(rules.beeRestMs, beePairings(s, bee)), bee, rules)), now, mothers);
}

/** When a spot's pairing ends, or null if it isn't pairing. */
export const clearingEndsAt = (clearing: Clearing | null): number | null =>
  clearing?.stage === 'pairing' ? clearing.startedAt + clearing.ms : null;

/** When the soonest pairing in the nursery ends, or null if there's none. */
export function pairingEndsAt(s: GameState): number | null {
  const ends = s.nursery.flatMap((spot) => clearingEndsAt(spot.clearing) ?? []);
  return ends.length ? Math.min(...ends) : null;
}

/** Spot `i`'s seed opens at `end`: both gifts resume from then, and the seedling stands there, new until seen. */
function openSeed(s: GameState, i: number, end: number): GameState {
  const { seedling, pod, extras } = spotAt(s, i).clearing!;
  const mothers = withParents(s.mothers!, seedling.parents, (m) => endsPairing(m, end));
  const clearing: Clearing = { stage: 'hatched', hatchedAt: end, seedling, ...(pod ? { pod } : {}), ...(extras ? { extras } : {}) };
  const opened = changeSpot({ ...s, mothers }, i, (spot) => ({ ...spot, clearing }));
  return syncMothers(opened, end);
}

/** For `settle`: every pairing whose time is up by `now` opens, the soonest first. The same object if nothing changed. */
export function closePairing(s: GameState, now: number): GameState {
  const ended = s.nursery
    .map((spot, i) => ({ i, end: clearingEndsAt(spot.clearing) }))
    .filter((x): x is { i: number; end: number } => x.end !== null && x.end <= now)
    .sort((a, b) => a.end - b.end);
  return ended.reduce((acc, { i, end }) => openSeed(acc, i, end), s);
}

/** Who `index` is pairing with, the time left and the pairing's whole time, or null when they aren't pairing. */
export function pairingOf(s: GameState, index: number, now: number): { partner: number; remainingMs: number; ms: number } | null {
  const spot = pairingSpotOf(s, index);
  if (spot === null) return null;
  const clearing = spotAt(s, spot).clearing as Extract<Clearing, { stage: 'pairing' }>;
  const [a, b] = clearing.seedling.parents;
  return { partner: a === index ? b : a, remainingMs: Math.max(0, clearing.startedAt + clearing.ms - now), ms: clearing.ms };
}
