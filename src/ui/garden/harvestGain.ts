// What a harvest gives, per place, for the tile's gain chip and the take buttons.

import type { PlantId } from '../../game/content';
import { harvestValue, notesValue, type HarvestUse } from '../../game/harvest';
import { honeyAt } from '../../game/herbs';
import type { GameState } from '../../game/state';

/** How much this ready plot gives if it goes to `use` (bees: mint next to it counts). */
export function harvestGain(s: GameState, index: number, plant: PlantId, use: HarvestUse, now: number): number {
  if (use === 'bees') return honeyAt(s, index, plant, now);
  return use === 'notes' ? notesValue(plant) : harvestValue(plant);
}
