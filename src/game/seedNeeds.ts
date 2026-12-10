// What a seed is short of right now, for its seed card (D36, 2026-12-11): a seed you can't plant
// yet still selects, and the card says what's missing. Pure rules: `now` comes in as an argument.

import { PLANTS, type PlantId } from './content';
import { waterNeed, type PlantShortfall } from './plots';
import { seedCoinsShort } from './seeds';
import type { GameState } from './state';
import { settle } from './settle';
import { waterAt } from './well';

/**
 * Everything planting this seed is short of, coins first, then water now or a well too small
 * (empty when it can be planted). `inHand`: the seed is already yours (a line seed), so no coins.
 */
export function seedNeeds(state: GameState, id: PlantId, now: number, inHand = false): PlantShortfall[] {
  const s = settle(state, now);
  const coins = inHand ? 0 : seedCoinsShort(s, id);
  const water = waterNeed(waterAt(s, now), PLANTS[id].waterCost);
  const needs: PlantShortfall[] = coins > 0 ? [{ kind: 'coins', missing: coins }] : [];
  return water ? [...needs, water] : needs;
}
