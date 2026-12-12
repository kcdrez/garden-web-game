// Test-only helpers shared by the rule tests (*.test.ts). Not imported by the game.

import { BEES_OPENS_AFTER, BPLUS_PACE, GARDEN, HERBS, PLANTS, SEEDING_GIVES, WELL_LEVELS, type KnobId, type PlantDef, type PlantId, type ResearchId } from './content';
import type { Rng } from './colour';
import { plantedIn } from './cradle';
import { letItStay } from './friends';
import { flowerAt, isRaised } from './raising';
import { changeMothers, type Mother } from './mothers';
import { motherStatesAt } from './wellMothers';
import { newGame, type GameState, type Result } from './state';
import { harvest } from './harvest';

/** Turns herbs on (they're off for B, D167); returns the undo, for `beforeEach` or `onTestFinished`. */
export const withHerbs = () => {
  HERBS.enabled = true;
  return () => { HERBS.enabled = false; };
};

/** Lets going to seed give 🍀 clover again (off for B, D167); returns the undo, for `beforeEach` or `onTestFinished`. */
export const withClover = () => {
  SEEDING_GIVES.push('clover');
  return () => { SEEDING_GIVES.splice(SEEDING_GIVES.indexOf('clover'), 1); };
};

/** A fixed start time for tests. */
export const T0 = 1_000_000;
/** The starting plot. */
export const P = GARDEN.startPlot;

/** The new state of a rule that must succeed; throws its error otherwise. */
export const ok = (r: Result): GameState => {
  if (!r.ok) throw new Error(r.error);
  return r.state;
};

/** Returns these numbers in turn, then repeats (letItStay draws: name, personality, gift roll). */
export const seq = (...xs: number[]): Rng => {
  let i = 0;
  return () => xs[i++ % xs.length];
};

/** The same state past the tutorial (its first pumpkin harvested, D62): every starting seed and plot is open. */
export const pastTutorial = (s: GameState): GameState => ({ ...s, harvested: { ...s.harvested, pumpkin: Math.max(1, s.harvested.pumpkin) } });

/** The same state with 📦 Boxes' gate learned (D171: 🌱 Soil 3 and 💧 Water 2). */
export const boxesGateMet = (s: GameState): GameState =>
  ({ ...s, research: { ...s.research, done: [...s.research.done, ...BEES_OPENS_AFTER.boxes] } });

/** The same state with plenty of coins. */
export const rich = (s: GameState): GameState => ({ ...s, coins: 1000 });

/** The same state with one more seed in hand (a new game has none, D35). */
export const withSeed = (s: GameState, id: PlantId = 'radish'): GameState => ({ ...s, seeds: { ...s.seeds, [id]: s.seeds[id] + 1 } });

/** A plant too big for the starting well, if the current numbers have one (capacity gate tests). */
export const tooBig: PlantDef | undefined = Object.values(PLANTS).find((p) => p.waterCost > WELL_LEVELS[0].capacity);

/** Rich, with water, plots 0, 1 and 4 owned and Herb lore done (its gift pot waiting): corner 6 can take a basil pot. */
export const herbal = (): GameState => ({
  ...rich(pastTutorial(newGame(T0))),
  loosePots: 1,
  water: { amount: 150, updatedAt: T0 },
  owned: newGame(T0).owned.map((o, i) => o || [0, 1, 4].includes(i)),
  research: { done: ['soil2', 'herbs1'], current: null },
});

/** The same state with a 🐝 Bees knob learned up to `level` (its levels in order), and nothing else learned. */
export const withKnob = (s: GameState, knob: KnobId, level: number): GameState => {
  const done = Array.from({ length: level }, (_, i) => `${knob}${i + 1}` as ResearchId);
  return { ...s, research: { done, current: null } };
};

/** Put a ready flower (or veggie) in plot 0 at time `at`. */
export const ripe = (s: GameState, at: number, id: keyof typeof PLANTS = 'sunflower'): GameState => {
  const plots = s.plots.slice();
  plots[P] = { plant: id, plantedAt: at - PLANTS[id].growMs };
  return { ...s, plots };
};
/** Harvest `n` ready flowers into the hive, one after another, at time `at`. */
export const toBees = (s: GameState, n: number, at: number, id: keyof typeof PLANTS = 'sunflower'): Result => {
  let r: Result = { ok: true, state: s };
  for (let i = 0; i < n && r.ok; i++) r = harvest(ripe(r.state, at, id), P, at, 'bees');
  return r;
};

// B+ friends

export const PACE = BPLUS_PACE; // gifts ÷720: a 12 h gift ripens in 1 real minute
export const GIFT_MS = 60_000;
// Stages ÷720: radish Grown at 56 h → 280 s, ready at 7 d → 840 s; pumpkin 7 d → 840 s, 21 d → 2520 s.
export const RADISH_GROWN_MS = 280_000;
export const RADISH_READY_MS = 840_000;
export const COLOUR = { hue: 350, saturation: 70, brightness: 60 };

/** A game with the beehive built and Soil 1 learned (Let it stay and notes are open) and a `plant` on the start plot, ready at `readyAt`. */
export function withReady(plant: PlantId = 'radish', unlocked = true): { s: GameState; readyAt: number } {
  const s = newGame(T0);
  const plots = s.plots.slice();
  plots[P] = { plant, plantedAt: T0, colour: COLOUR };
  const research = { ...s.research, done: unlocked ? ['soil1' as const] : [] };
  return { s: { ...s, plots, research, hive: { ...s.hive, built: unlocked } }, readyAt: T0 + PLANTS[plant].growMs };
}

/** A friend on the start plot: `personality` 0 → Eager, 0.5+ → Generous; `roll` is her first gift's. */
export function withFriend(plant: PlantId = 'radish', personality = 0, roll = 0) {
  const { s, readyAt } = withReady(plant);
  return { s: ok(letItStay(s, P, readyAt, PACE, seq(0, personality, roll))), at: readyAt };
}

// B+ mothers

/** Mother `i` graduated at T0 + i (so lower i is older); her gift started at T0. */
export const mother = (i: number, extra: Partial<Mother> = {}): Mother => ({
  name: `M${i}`, personality: 'eager', plant: 'radish', since: 0, graduatedAt: T0 + i,
  gift: { startedAt: T0, ms: GIFT_MS, roll: 0 }, upkeep: 1, ...extra,
});

/** A new game at T0 with `n` mothers, pauses synced at T0. Water starts at 24 of 160. */
export function withMothers(n: number, extra: (i: number) => Partial<Mother> = () => ({})): GameState {
  return changeMothers(newGame(T0), T0, Array.from({ length: n }, (_, i) => mother(i, extra(i))));
}

/** Each mother's state as of `at`, in one string (`drinking napping …`). */
export const states = (s: GameState, at: number) => motherStatesAt(s, at).join(' ');

// Test 2: pairing and the hatch

export const PINK_RADISH = { hue: 330, saturation: 70, brightness: 60 };
export const YELLOW_PUMPKIN = { hue: 48, saturation: 80, brightness: 85 };
/** Pairing at test pace: one gift's length (12 h ÷ 720). */
export const PAIRING_MS = 60_000;

/** `n` awake rooted plants (5 seats at the starting well): even indexes pink radishes, odd yellow pumpkins; plenty of water. */
export function withPairs(n = 5): GameState {
  const s = withMothers(n, (i) => (i % 2 ? { plant: 'pumpkin', colour: YELLOW_PUMPKIN } : { colour: PINK_RADISH }));
  return { ...s, water: { amount: 150, updatedAt: T0 } };
}

/** When the friend named in row place `spot` blooms (NaN if no friend is raised there). */
export function bloomTimeIn(s: GameState, spot: number): number {
  const cell = plantedIn(s, spot);
  return cell && isRaised(cell) ? flowerAt(cell) : NaN;
}
