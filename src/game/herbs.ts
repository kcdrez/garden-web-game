// Herb help: what a fully grown herb in a pot does for the plots its corner touches
// (basil: faster, chives: less water, mint: more honey). Pure rules: `now` comes in as an argument.

import { PLANTS, type PlantId } from './content';
import { tileCorners } from './corners';
import { growTime, type Boost, type Plot } from './growth';
import type { GameState } from './state';

/** An herb helps from this time on (when it's fully grown), until it's picked or dug up. */
export const herbFullAt = (herb: Plot) => herb.plantedAt + growTime(herb);

/** How long picking this herb now pauses its help: picking replants it (`pickHerb`), so it regrows from the start. */
export const pickPauseMs = (herb: Plot): number => growTime({ ...herb, picks: (herb.picks ?? 0) + 1 });

/** The faster-growing help a plot gets from the pots on its corners (the same herb doesn't stack). */
export function plotBoost(s: GameState, tile: number): Boost {
  let best: Boost = null;
  for (const corner of tileCorners(tile)) {
    const herb = s.pots[corner]?.herb;
    const factor = herb && PLANTS[herb.plant].helps?.faster;
    if (!herb || !factor) continue;
    const from = herbFullAt(herb);
    if (!best || from < best.from || (from === best.from && factor > best.factor)) best = { from, factor };
  }
  return best;
}

/** The help a fully grown herb next to this plot gives right now (`water` or `honey`), or null. */
export function herbHelp(s: GameState, tile: number, now: number, kind: 'water' | 'honey'): { factor: number; herb: PlantId } | null {
  for (const corner of tileCorners(tile)) {
    const herb = s.pots[corner]?.herb;
    const factor = herb && PLANTS[herb.plant].helps?.[kind];
    if (herb && factor && now >= herbFullAt(herb)) return { factor, herb: herb.plant };
  }
  return null;
}

/** Water to plant this here now (chives next to it: less). */
export function waterCostAt(s: GameState, tile: number, plantId: PlantId, now: number): number {
  const cost = PLANTS[plantId].waterCost;
  const help = herbHelp(s, tile, now, 'water');
  return help ? Math.max(1, Math.ceil(cost * help.factor)) : cost;
}

/** Honey a flower in this plot gives the bees if harvested now (mint next to it: more). */
export function honeyAt(s: GameState, tile: number, plantId: PlantId, now: number): number {
  const honey = PLANTS[plantId].honey ?? 0;
  const help = herbHelp(s, tile, now, 'honey');
  return help ? Math.ceil(honey * help.factor) : honey;
}
