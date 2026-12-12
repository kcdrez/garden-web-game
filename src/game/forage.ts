// The treat errand (bee task 2, D296; Meadow builds only): pay nectar from the jar, the bee is out for the knack's flight, naps
// as its knack says, and brings back a find (dew, nectar, now and then a wild seed: a random seed you could already buy, the
// smallest version, as a gift). The find is chosen when it goes. Pure rules: `now` comes in as an argument.

import { ERRAND, PLANT_IDS, JARS, isHybrid, type JarId, type PlantId } from './content';
import { withRest } from './beeRest';
import { homeBees } from './bees';
import { beeFolk, knackFlightMs, knackRestMs } from './beeKnack';
import { jarAmount } from './dew';
import { pendingFind, withoutErrand, type Find } from './errand';
import type { NurseryRules } from './nursery';
import { seedFrom, seededRng } from './seededRng';
import { seedUnlocked } from './seeds';
import type { GameState, Result } from './state';
import { jarsUnlocked } from './unlocks';

const fill = (text: string, values: Record<string, string | number>): string => text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k]));

/** Why bee `bee` can't be sent now, or null when it can: a find waiting, not home, or too little nectar. */
export function errandBlock(s: GameState, bee: number, now: number, rules: NurseryRules = {}): string | null {
  const name = beeFolk(bee, rules)?.name ?? '';
  if (pendingFind(s, bee, now)) return fill(ERRAND.findWaits, { name });
  if (!homeBees(s, now, rules).includes(bee)) return fill(ERRAND.busy, { name });
  const have = jarAmount(s, 'nectar');
  return have < ERRAND.cost ? fill(ERRAND.tooLittle, { cost: ERRAND.cost, have }) : null;
}

/** The seeds a wild find can be: any you could already buy, hybrids left out. */
const wildSeeds = (s: GameState) => PLANT_IDS.filter((id) => !isHybrid(id) && seedUnlocked(s, id));

/** What the bee finds, rolled from the moment and the bee (so Undo and a redo find the same). */
export function rollFind(s: GameState, bee: number, now: number): Find {
  const rng = seededRng(seedFrom(now, bee));
  const { dew, nectar, seed } = ERRAND.odds;
  const seeds = wildSeeds(s);
  const roll = rng() * (dew + nectar + (seeds.length ? seed : 0));
  if (roll < dew) return { kind: 'dew', n: ERRAND.dewFind };
  if (roll < dew + nectar) return { kind: 'nectar', n: ERRAND.nectarFind };
  return { kind: 'seed', plant: seeds[Math.floor(rng() * seeds.length)] };
}

/** Send bee `bee` foraging: the nectar is spent, its errand and the nap after it are stored. */
export function startErrand(state: GameState, bee: number, now: number, rules: NurseryRules = {}): Result {
  if (!beeFolk(bee, rules) || !jarsUnlocked(state)) return { ok: false, error: 'No errands yet' };
  const block = errandBlock(state, bee, now, rules);
  if (block) return { ok: false, error: block };
  const ms = knackFlightMs(ERRAND.baseMs, bee, rules);
  const errands = { ...state.errands, [bee]: { startedAt: now, ms, find: rollFind(state, bee, now) } };
  const paid = { ...state, errands, jars: { ...state.jars, nectar: jarAmount(state, 'nectar') - ERRAND.cost } };
  return { ok: true, state: withRest(paid, bee, now + ms, knackRestMs(ERRAND.restMs, bee, rules)) };
}

/** The jar `find` goes into, with its amount, filled only up to the cap. */
function intoJar(s: GameState, jar: JarId, n: number): GameState {
  return { ...s, jars: { ...s.jars, [jar]: Math.min(JARS[jar].cap, jarAmount(s, jar) + n) } };
}

/** A wild seed in hand: given, not bought (never returned for coins), and met. */
function withSeed(s: GameState, plant: PlantId): GameState {
  const seedsSeen = s.seedsSeen.includes(plant) ? s.seedsSeen : [...s.seedsSeen, plant];
  return { ...s, seeds: { ...s.seeds, [plant]: s.seeds[plant] + 1 }, giftSeeds: [...s.giftSeeds, plant], seedsSeen };
}

/** Take the find bee `bee` came back with. */
export function takeFind(state: GameState, bee: number, now: number): Result {
  const find = pendingFind(state, bee, now);
  if (!find) return { ok: false, error: 'No find to take' };
  const gained = find.kind === 'seed' ? withSeed(state, find.plant) : intoJar(state, find.kind, find.n);
  return { ok: true, state: withoutErrand(gained, bee) };
}
