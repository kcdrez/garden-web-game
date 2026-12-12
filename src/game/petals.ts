// B+ petals (plan 2026-12-09, step 2): fill one from the well to steer and grow the gift on its
// way; it clears when that gift ripens. On screen it's "watering" (the Care box, D50). Watering
// opens once the player has collected a kept plant's first gift (P2). Pure rules: `now` comes in
// as an argument.

import { CARE, PETALS, type PetalId } from './content';
import type { Friend } from './friends';
import { giftPetals, giftStatus } from './gifts';
import type { GameState, Result } from './state';
import { afterWatering } from './lensLines';
import { waterAt } from './well';
import { settle } from './settle';

/**
 * Watering's progress (P2, D50): `open` once a kept plant's gift has been collected (Care shows a
 * `New` pill), `used` after the first watering. Missing: not open yet.
 */
export type Watering = 'open' | 'used';

/** Can the player water at all yet (P2)? Once open, every kept plant shows Care from the start. Never while care is off (D95). */
export const wateringOpen = (s: GameState): boolean => CARE.enabled && !!s.watering;

/** Is watering new to the player (open, never used)? Care's title gets a `New` pill. */
export const wateringNew = (s: GameState): boolean => wateringOpen(s) && s.watering === 'open';

/** A kept plant's gift was collected: watering opens (same state if it already has). */
export const openWatering = (s: GameState): GameState => (s.watering ? s : { ...s, watering: 'open' });

/** Is this petal filled right now? It clears when the gift it was filled for ripens. */
export const petalFilled = (friend: Friend, petal: PetalId, now: number): boolean =>
  now < friend.gift.startedAt + friend.gift.ms && giftPetals(friend.gift).includes(petal);

/** Why this petal can't be filled right now, or null if it can. */
export function fillPetalBlock(s: GameState, tile: number, petal: PetalId, now: number): string | null {
  const friend = s.plots[tile]?.friend;
  if (!friend) return 'No one there';
  if (!CARE.enabled) return 'Care is off';
  if (!wateringOpen(s)) return 'Collect a gift first';
  if (petalFilled(friend, petal, now)) return 'Already filled';
  if (giftStatus(s, friend, now).kind === 'ripe') return 'Collect their gift first';
  const cost = PETALS[petal].waterCost;
  if (waterAt(s, now).amount < cost) return `Need ${cost} 💧`;
  return null;
}

/** Fill a petal from the well: it steers and grows the gift on its way, then clears when it ripens. */
export function fillPetal(state: GameState, tile: number, petal: PetalId, now: number): Result {
  const s = settle(state, now);
  const blocked = fillPetalBlock(s, tile, petal, now);
  if (blocked) return { ok: false, error: blocked };
  const plot = s.plots[tile]!;
  const friend = plot.friend!;
  const gift = { ...friend.gift, petals: [...giftPetals(friend.gift), petal] };
  const plots = s.plots.slice();
  plots[tile] = { ...plot, friend: { ...friend, gift, ...afterWatering(plot, friend, now) } };
  const water = { amount: waterAt(s, now).amount - PETALS[petal].waterCost, updatedAt: now };
  return { ok: true, state: { ...s, plots, water, watering: 'used' } };
}
