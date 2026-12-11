// Test 2's seedlings in the seed tray (plan 2026-12-09, Step 8 §4; D104): `Take the seedling` moves it from the
// clearing to your seeds (one packet each: each has its own colour), up to PAIRING.trayCap; with the tray full it
// waits in the clearing, nothing lost. Planted like a line seed, it carries its colour and personality (its bonus
// applies, see lineBonus.ts) and its parents. Pure rules: `now` comes in as an argument.

import { PAIRING } from './content';
import type { Plot } from './growth';
import type { Seedling } from './hatch';
import { sow } from './plots';
import type { GameState, Result } from './state';
import { settle } from './settle';

/** On a plot grown from a pair's seedling: its parents (indexes in the Meadow) and its personality. */
export type PlotHatch = Pick<Seedling, 'parents' | 'personality'>;

/** Is the tray full of seedlings (the next one waits in the clearing)? */
export const seedlingTrayFull = (s: GameState): boolean => s.seedlings.length >= PAIRING.trayCap;

/** The player has met the seedling in the clearing (it's no longer new). The same state if nothing changes. */
export function meetSeedling(s: GameState): GameState {
  if (s.clearing?.stage !== 'hatched' || s.clearing.seen) return s;
  return { ...s, clearing: { ...s.clearing, seen: true } };
}

/** Take the hatched seedling to your seeds: the clearing frees for the next pair. Refused while the tray is full. */
export function takeSeedling(state: GameState, now: number): Result {
  const s = settle(state, now);
  if (s.clearing?.stage !== 'hatched') return { ok: false, error: 'No seedling in the clearing' };
  if (seedlingTrayFull(s)) return { ok: false, error: 'Your seeds are full' };
  return { ok: true, state: { ...s, clearing: null, seedlings: [...s.seedlings, s.clearing.seedling] } };
}

/** A seedling's crop, planted at `now`: its kind and colour (no new shift), its personality and parents, and a fixed grow time. */
const seedlingCrop = ({ plant, colour, parents, personality }: Seedling, now: number, baseGrowMs?: number): Plot => ({
  plant, plantedAt: now, colour, hatch: { parents, personality }, ...(baseGrowMs === undefined ? {} : { baseGrowMs }),
});

/**
 * Plant the tray's seedling at `index` (same plot and water rules as any seed). `baseGrowMs`: a grow time fixed for it in
 * place of its kind's (the Meadow start's MEADOW_START.childGrowMs); its personality's bonus applies either way.
 */
export function plantSeedling(state: GameState, plotIndex: number, index: number, now: number, baseGrowMs?: number): Result {
  const s = settle(state, now);
  const seedling = s.seedlings[index];
  if (!seedling) return { ok: false, error: 'No seedling there' };
  const sown = sow(s, plotIndex, seedlingCrop(seedling, now, baseGrowMs), now);
  if (!sown.ok) return sown;
  return { ok: true, state: { ...sown.state, seedlings: sown.state.seedlings.filter((_, i) => i !== index) } };
}

/** A dug-up seedling goes back to the tray, even past the cap (nothing lost). */
export function giveSeedlingBack(s: GameState, plot: Plot, hatch: PlotHatch): GameState {
  const seedling: Seedling = { plant: plot.plant, colour: plot.colour!, ...hatch };
  return { ...s, seedlings: [...s.seedlings, seedling] };
}
