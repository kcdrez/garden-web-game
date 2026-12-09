// Test-only helpers shared by the rule tests (*.test.ts). Not imported by the game.

import { GARDEN, PLANTS, WELL_LEVELS, type PlantDef } from './content';
import type { Rng } from './colour';
import { newGame, type GameState, type Result } from './state';
import { harvest } from './harvest';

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

/** The same state with plenty of coins. */
export const rich = (s: GameState): GameState => ({ ...s, coins: 1000 });

/** A plant too big for the starting well, if the current numbers have one (capacity gate tests). */
export const tooBig: PlantDef | undefined = Object.values(PLANTS).find((p) => p.waterCost > WELL_LEVELS[0].capacity);

/** Rich, with water, plots 0, 1 and 4 owned and Herb lore done: corner 6 can take a basil pot. */
export const herbal = (): GameState => ({
  ...rich(newGame(T0)),
  water: { amount: 150, updatedAt: T0 },
  owned: newGame(T0).owned.map((o, i) => o || [0, 1, 4].includes(i)),
  research: { done: ['bees1', 'bees2', 'soil2', 'herbs1'], current: null },
});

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
