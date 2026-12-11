// Test 2's seedlings in the seed tray (plan 2026-12-09, Step 8 §4; D104): `Take the seedling` moves it from its
// nursery spot to your seeds (one packet each: each has its own colour), up to PAIRING.trayCap; with the tray full it
// waits in its spot, nothing lost. Planted like a line seed, it carries its colour and personality (its bonus
// applies, see lineBonus.ts) and its parents. Pure rules: `now` comes in as an argument.

import { PAIRING } from './content';
import type { Plot } from './growth';
import { patternTrait } from './patterns';
import { pickFromPod } from './pod';
import type { Seedling } from './hatch';
import { changeSpot, closeSpot, spotAt } from './nursery';
import { sow } from './plots';
import type { Clearing } from './pairing';
import type { GameState, Result } from './state';
import { settle } from './settle';

/** On a plot grown from a pair's seedling: its parents (indexes in the Meadow) and its personality. */
export type PlotHatch = Pick<Seedling, 'parents' | 'personality'>;

/** Is the tray full of seedlings (the next one waits in the clearing)? */
export const seedlingTrayFull = (s: GameState): boolean => s.seedlings.length >= PAIRING.trayCap;

/** Does a seedling the player hasn't met wait in any nursery spot? */
export const hasUnmetSeedling = (s: GameState): boolean =>
  s.nursery.some(({ clearing }) => clearing?.stage === 'hatched' && !clearing.seen);

/** The player has met the seedling in nursery spot `spot` (it's no longer new). The same state if nothing changes. */
export function meetSeedling(s: GameState, spot = 0): GameState {
  const clearing = spotAt(s, spot).clearing;
  if (clearing?.stage !== 'hatched' || clearing.seen) return s;
  return changeSpot(s, spot, (n) => ({ ...n, clearing: { ...clearing, seen: true } }));
}

/**
 * What a spot holds once its front seedling is taken (its pod's others drift off, D222): the present's next one (D216's
 * stowaway), or nothing.
 */
function nextInPresent(clearing: Clearing): Clearing | null {
  const [next, ...rest] = clearing.extras ?? [];
  if (!next) return null;
  const { extras: _, pod: _p, ...front } = clearing;
  return { ...front, seedling: next, ...(rest.length ? { extras: rest } : {}) };
}

/**
 * Take spot `spot`'s hatched seedling to your seeds: seed `pick` of its pod (D221), or the one shown without a pick; the
 * pod's others drift off. The spot frees for the next pair, or shows the present's next seedling (D216). Refused while
 * the tray is full.
 */
export function takeSeedling(state: GameState, now: number, spot = 0, pick?: number): Result {
  const s = settle(state, now);
  const clearing = spotAt(s, spot).clearing;
  if (clearing?.stage !== 'hatched') return { ok: false, error: 'No seedling in the clearing' };
  if (seedlingTrayFull(s)) return { ok: false, error: 'Your seeds are full' };
  const taken = pickFromPod(clearing, pick);
  if (!taken) return { ok: false, error: 'No such seed in the pod' };
  const next = nextInPresent(clearing);
  const freed = next ? changeSpot(s, spot, () => ({ clearing: next })) : closeSpot(s, spot);
  return { ok: true, state: { ...freed, seedlings: [...s.seedlings, taken] } };
}

/**
 * A seedling's crop, planted at `now`: its kind, colour (no new shift) and pattern, its personality and parents, and a
 * fixed grow time.
 */
const seedlingCrop = (seedling: Seedling, now: number, baseGrowMs?: number): Plot => ({
  plant: seedling.plant, plantedAt: now, colour: seedling.colour, ...patternTrait(seedling),
  hatch: { parents: seedling.parents, personality: seedling.personality },
  ...(baseGrowMs === undefined ? {} : { baseGrowMs }),
});

/**
 * How a seedling is planted. `baseGrowMs`: a grow time fixed for it in place of its kind's (the Meadow start's
 * MEADOW_START.childGrowMs); its personality's bonus applies either way. `free`: it costs no water (the Meadow start, D211).
 */
export type SeedlingPlanting = { baseGrowMs?: number; free?: boolean };

/** Plant the tray's seedling at `index` (same plot and water rules as any seed, unless `how.free`). */
export function plantSeedling(state: GameState, plotIndex: number, index: number, now: number, how: SeedlingPlanting = {}): Result {
  const s = settle(state, now);
  const seedling = s.seedlings[index];
  if (!seedling) return { ok: false, error: 'No seedling there' };
  const sown = sow(s, plotIndex, seedlingCrop(seedling, now, how.baseGrowMs), now, how.free ? 0 : undefined);
  if (!sown.ok) return sown;
  return { ok: true, state: { ...sown.state, seedlings: sown.state.seedlings.filter((_, i) => i !== index) } };
}

/** A dug-up seedling goes back to the tray, even past the cap (nothing lost). */
export function giveSeedlingBack(s: GameState, plot: Plot, hatch: PlotHatch): GameState {
  const seedling: Seedling = { plant: plot.plant, colour: plot.colour!, ...patternTrait(plot), ...hatch };
  return { ...s, seedlings: [...s.seedlings, seedling] };
}
