// The nectar table (D271; Meadow builds only): pay nectar for a dish beside one friend; after a wait a guest (picked by that friend's
// lean, never paid for or rerolled) is there to welcome, and goes into the guest book. One dish at a time. Pure rules: `now` comes in.

import { GUESTS, GUEST_IDS, TABLE, type GuestId } from './content';
import { jarAmount } from './dew';
import type { Mother } from './mothers';
import { seedFrom, seededRng } from './seededRng';
import type { GameState, Result } from './state';

/** A dish out beside a friend: when it was set, and the guest it will draw (fixed then, so Undo can't reroll it). */
export interface Dish {
  setAt: number;
  guest: GuestId;
}

export type DishStatus = { kind: 'none' } | { kind: 'waiting'; remainingMs: number } | { kind: 'arrived' };

/** The guests this friend's dish can draw, by their lean (any guest when open-handed, D273). */
export const guestsFor = (m: Mother): GuestId[] => GUEST_IDS.filter((id) => !m.lean || GUESTS[id].leans.includes(m.lean));

/** Where this friend's dish stands. */
export function dishStatus(m: Mother, now: number): DishStatus {
  if (!m.dish) return { kind: 'none' };
  const remainingMs = m.dish.setAt + TABLE.arriveMs - now;
  return remainingMs > 0 ? { kind: 'waiting', remainingMs } : { kind: 'arrived' };
}

/** Is a dish out beside any friend? (One at a time.) */
export const dishOut = (s: GameState): boolean => !!s.mothers?.some((m) => m.dish);

/** Which guest comes: a pick from the pool, favouring ones not yet in the book. Seeded by the moment and the friend. */
function pickGuest(pool: GuestId[], met: GuestId[], index: number, now: number): GuestId {
  const unmet = pool.filter((id) => !met.includes(id));
  const from = unmet.length > 0 ? unmet : pool;
  return from[Math.floor(seededRng(seedFrom(now, index))() * from.length)];
}

/** Why a dish can't be set beside this friend, or null when it can. */
export function dishBlock(s: GameState): string | null {
  if (dishOut(s)) return TABLE.oneDish;
  const have = jarAmount(s, 'nectar');
  return have < TABLE.cost ? TABLE.tooLittle.replace('{cost}', String(TABLE.cost)).replace('{have}', String(have)) : null;
}

/** Set out a dish beside the friend at `index`: the nectar is spent and the guest is chosen. */
export function setDish(state: GameState, index: number, now: number): Result {
  const m = state.mothers?.[index];
  if (!m) return { ok: false, error: 'No friend there' };
  const block = dishBlock(state);
  if (block) return { ok: false, error: block };
  const guest = pickGuest(guestsFor(m), state.guests ?? [], index, now);
  const mothers = state.mothers!.map((x, i) => (i === index ? { ...x, dish: { setAt: now, guest } } : x));
  return { ok: true, state: { ...state, mothers, jars: { ...state.jars, nectar: jarAmount(state, 'nectar') - TABLE.cost } } };
}

/** Welcome the guest who has arrived beside the friend at `index`: the dish clears and the guest joins the book (once). */
export function welcomeGuest(state: GameState, index: number, now: number): Result {
  const m = state.mothers?.[index];
  if (!m?.dish || dishStatus(m, now).kind !== 'arrived') return { ok: false, error: 'No guest yet' };
  const { dish, ...rest } = m;
  const met = state.guests ?? [];
  const guests = met.includes(dish.guest) ? met : [...met, dish.guest];
  return { ok: true, state: { ...state, mothers: state.mothers!.map((x, i) => (i === index ? rest : x)), guests } };
}
