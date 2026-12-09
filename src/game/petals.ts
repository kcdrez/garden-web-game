// B+ petals (plan 2026-12-09, step 2): fill one from the well to steer and grow the gift on its
// way; it clears when that gift ripens. Pure rules: `now` comes in as an argument.

import { PETALS, type PetalId } from './content';
import type { Friend } from './friends';
import { giftPetals, giftStatus } from './gifts';
import type { GameState, Result } from './state';
import { waterAt } from './well';
import { settle } from './settle';

/** Is this petal filled right now? It clears when the gift it was filled for ripens. */
export const petalFilled = (friend: Friend, petal: PetalId, now: number): boolean =>
  now < friend.gift.startedAt + friend.gift.ms && giftPetals(friend.gift).includes(petal);

/** Why this petal can't be filled right now, or null if it can. */
export function fillPetalBlock(s: GameState, tile: number, petal: PetalId, now: number): string | null {
  const friend = s.plots[tile]?.friend;
  if (!friend) return 'No friend there';
  if (petalFilled(friend, petal, now)) return 'Already filled';
  if (giftStatus(s.plots[tile]!, friend, now).kind === 'ripe') return 'Collect her gift first';
  const cost = PETALS[petal].waterCost;
  if (waterAt(s, now).amount < cost) return `Need ${cost} 💧`;
  return null;
}

/** Fill a petal from the well: it steers and grows the gift on its way, then clears when it ripens. */
export function fillPetal(state: GameState, tile: number, petal: PetalId, now: number): Result {
  const s = settle(state, now);
  const blocked = fillPetalBlock(s, tile, petal, now);
  if (blocked) return { ok: false, error: `${blocked}.` };
  const plot = s.plots[tile]!;
  const friend = plot.friend!;
  const gift = { ...friend.gift, petals: [...giftPetals(friend.gift), petal] };
  const plots = s.plots.slice();
  plots[tile] = { ...plot, friend: { ...friend, gift } };
  const water = { amount: waterAt(s, now).amount - PETALS[petal].waterCost, updatedAt: now };
  return { ok: true, state: { ...s, plots, water } };
}
