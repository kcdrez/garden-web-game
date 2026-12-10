// What a harvest gives, per place, for the tile's gain chip and the take buttons.

import type { PlantId } from '../../game/content';
import { harvestValue, notesValue, plotSellValue, type HarvestUse } from '../../game/harvest';
import { honeyAt } from '../../game/herbs';
import { honeyMade } from '../../game/hive';
import { flowerHoney } from '../format';
import type { GameState } from '../../game/state';

/**
 * How much this ready plot gives if it goes to `use`, as shown (bees: mint next to it and Rich comb count, the
 * nearest whole; sold: a Generous line's bonus).
 */
export function harvestGain(s: GameState, index: number, plant: PlantId, use: HarvestUse, now: number): number {
  if (use === 'bees') return flowerHoney(honeyMade(s, honeyAt(s, index, plant, now)));
  if (use === 'notes') return notesValue(plant);
  const plot = s.plots[index];
  return plot ? plotSellValue(plot) : harvestValue(plant);
}
