// Harvest: a ready plot is sold, put into the Almanac as notes, or (a flower) given to the bees.
// Pure rules: `now` comes in as an argument.

import { PLANTS, type PlantId } from './content';
import { honeyAt } from './herbs';
import { hiveCapacity, isFlower } from './hive';
import { tileStatus } from './plots';
import { almanacOpen } from './research';
import type { GameState, Result } from './state';
import { isStuck } from './stuck';
import { settle } from './settle';

export type HarvestUse = 'sell' | 'bees' | 'notes';

/**
 * Harvest a ready plot. Everything can be sold; a flower can go to the bees instead, if the hive
 * has room (choose on the plot, KC 2026-12-08; replaces the basket).
 */
export function harvest(state: GameState, plotIndex: number, now: number, use: HarvestUse = 'sell'): Result {
  const s = settle(state, now);
  const status = tileStatus(s, plotIndex, now);
  if (status.kind !== 'ready') return { ok: false, error: 'Nothing ready to harvest there.' };
  if (s.plots[plotIndex]!.friend) return { ok: false, error: 'She is staying as a friend.' };

  const def = PLANTS[status.plant];
  const plots = s.plots.slice();
  // A fruit plant stays and starts its next fruit; anything else leaves the plot empty.
  plots[plotIndex] = def.kind === 'fruit' ? { plant: def.id, plantedAt: now, picks: (s.plots[plotIndex]!.picks ?? 0) + 1 } : null;
  const harvested = { ...s.harvested, [def.id]: s.harvested[def.id] + 1 };
  if (use === 'sell') return { ok: true, state: { ...s, plots, harvested, coins: s.coins + harvestValue(def.id) } };
  if (use === 'notes') {
    if (!almanacOpen(s)) return { ok: false, error: 'The Almanac opens when the beehive is built.' };
    // To the Almanac: notes worth the water it drank (KC). Coins buy seeds, so not the last ones.
    const after: GameState = { ...s, plots, harvested, notes: s.notes + notesValue(def.id) };
    if (isStuck(after, now)) return { ok: false, error: 'Sell this one, so you can buy seeds!' };
    return { ok: true, state: after };
  }

  if (!isFlower(def.id)) return { ok: false, error: 'Bees only want flowers.' };
  if (!s.hive.built) return { ok: false, error: 'Build a beehive first.' };
  if (hiveCapacity(s) - s.hive.queue.length < 1) return { ok: false, error: 'The hive is full.' };
  const after: GameState = {
    ...s,
    plots,
    harvested,
    hive: {
      ...s.hive,
      queue: [...s.hive.queue, def.id],
      extra: [...(s.hive.extra ?? s.hive.queue.map(() => 0)), honeyAt(s, plotIndex, def.id, now) - (def.honey ?? 0)],
      since: s.hive.queue.length ? s.hive.since : now,
    },
  };
  // Honey can't buy seeds, so don't let the last coins' worth go if that would leave you stuck.
  if (isStuck(after, now)) return { ok: false, error: 'Sell this one, so you can buy seeds!' };
  return { ok: true, state: after };
}

/**
 * 📖 Notes one harvest is worth in the Almanac: the water the plant drank (KC, 2026-12-08). Fruit
 * and herb picks: a third of it, since one planting gives many picks. [PLACEHOLDER]
 */
export function notesValue(plantId: PlantId): number {
  const def = PLANTS[plantId];
  return def.regrowMs ? Math.max(1, Math.round(def.waterCost / 3)) : def.waterCost;
}

/** Coins one harvest of this plant is worth. */
export function harvestValue(plantId: PlantId): number {
  return PLANTS[plantId].sellPrice;
}
