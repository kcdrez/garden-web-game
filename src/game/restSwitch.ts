// B+ mothers' 💧/🌙 rest switch (plan 2026-12-09 step 5): rest a mother, or wake one, choosing
// who rests instead when every seat is taken. Pure rules: `now` comes in as an argument.

import { motherStates, drinkingUpkeep, mothersShare, seatOf, upkeepOf } from './drinking';
import { changeMothers } from './mothers';
import type { GameState, Result } from './state';
import { wellBatch } from './well';
import { settle } from './settle';

/** 🌙 Rest her: she stops drinking (her gift pauses); the oldest napping mother takes her seat. */
export function restMother(state: GameState, index: number, now: number): Result {
  const s = settle(state, now);
  const mother = s.mothers?.[index];
  if (!mother) return { ok: false, error: 'No mother there.' };
  if (mother.resting) return { ok: false, error: `${mother.name} is already resting.` };
  const mothers = s.mothers!.slice();
  mothers[index] = { ...mother, resting: true };
  return { ok: true, state: changeMothers(s, now, mothers) };
}

/**
 * Does waking her need a choice of who rests instead? Yes when the drinking mothers leave no room
 * for her upkeep (and someone is drinking to swap with).
 */
export function wakeNeedsChoice(state: GameState, index: number, now: number): boolean {
  const s = settle(state, now);
  const mother = s.mothers?.[index];
  if (!mother?.resting) return false;
  const batch = wellBatch(s);
  const used = drinkingUpkeep(s.mothers!, batch);
  return used > 0 && used + upkeepOf(mother) > mothersShare(batch) + 1e-9;
}

/**
 * 💧 Wake a resting mother. With a free seat she drinks. With every seat taken, `restInstead`
 * (a drinking mother) goes to rest and the woken one takes her place in the seat line, so the
 * choice sticks until you change it.
 */
export function wakeMother(state: GameState, index: number, now: number, restInstead?: number): Result {
  const s = settle(state, now);
  const mother = s.mothers?.[index];
  if (!mother) return { ok: false, error: 'No mother there.' };
  if (!mother.resting) return { ok: false, error: `${mother.name} is already awake.` };
  const mothers = s.mothers!.slice();
  if (!wakeNeedsChoice(s, index, now)) {
    mothers[index] = { ...mother, resting: false };
    return { ok: true, state: changeMothers(s, now, mothers) };
  }
  if (restInstead === undefined) return { ok: false, error: 'Choose who rests instead.' };
  const other = mothers[restInstead];
  if (!other || motherStates(mothers, wellBatch(s))[restInstead] !== 'drinking') {
    return { ok: false, error: 'Only a drinking mother can rest instead.' };
  }
  // Swap places in the seat line, so she drinks where the other one did.
  mothers[index] = { ...mother, resting: false, seat: seatOf(other) };
  mothers[restInstead] = { ...other, resting: true, seat: seatOf(mother) };
  return { ok: true, state: changeMothers(s, now, mothers) };
}
