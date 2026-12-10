// The stuck check: could the player ever plant again? Builds, harvests and digging up use it so
// no choice leaves the garden dead. Pure rules: `now` comes in as an argument.

import { HERBS, PLANTS, PLANT_IDS, WELL_LEVELS } from './content';
import { seedUnlocked } from './seeds';
import type { GameState } from './state';
import { settle } from './settle';

/**
 * True when the player can never plant again: no crop growing or ready (a friend's plot isn't a
 * crop: she never sells; nor is a seed head, #191: it pays nothing), no
 * seed they own or could afford (counting full-price seed returns) fits in the well, even
 * after an upgrade that's running or affordable. Waiting for water doesn't count as stuck.
 */
export function isStuck(state: GameState, now: number): boolean {
  const s = settle(state, now);
  if (s.plots.some((p) => p !== null && !p.friend && !p.seeding)) return false;
  if (HERBS.enabled && s.pots.some((p) => p?.herb)) return false; // an herb can still be snipped for coins
  // Coins plus what you could get back by returning seeds.
  const liquid = s.coins + PLANT_IDS.reduce((sum, id) => sum + s.seeds[id] * PLANTS[id].seedPrice, 0);
  const next = WELL_LEVELS[s.well.level + 1];
  const upgrading = s.well.upgradeStartedAt !== null;
  const canPlantWith = (capacity: number, money: number) =>
    PLANT_IDS.some((id) => {
      const def = PLANTS[id];
      if (def.kind === 'herb') return false; // herbs only go in pots
      const buyable = seedUnlocked(s, id);
      const haveSeed = s.seeds[id] > 0 || (buyable && money >= def.seedPrice);
      return haveSeed && def.waterCost <= capacity;
    });
  const cap = WELL_LEVELS[s.well.level].capacity;
  if (canPlantWith(cap, liquid)) return false;
  if (next && upgrading && canPlantWith(next.capacity, liquid)) return false;
  if (next && !upgrading && liquid >= next.cost && canPlantWith(next.capacity, liquid - next.cost)) return false;
  return true;
}
