// B+ mothers' 💧/🌙 rest switch (plan 2026-12-09 step 5): rest a mother, or wake one, choosing
// who rests instead when every seat is taken. A napping mother can be woken too (layout pass L3,
// KC 2026-12-09: "Wake her now · someone else rests instead"). Pure rules: `now` comes in as an argument.

import { PAIR_VERB } from './content';
import { motherStates, drinkingUpkeep, mothersShare, seatOf, upkeepOf, type MotherState } from './drinking';
import { changeMothers } from './mothers';
import type { GameState, Result } from './state';
import { wellBatch } from './well';
import { settle } from './settle';

/** 🌙 Rest her: she stops drinking (her gift pauses); the oldest napping mother takes her seat. */
export function restMother(state: GameState, index: number, now: number): Result {
  const s = settle(state, now);
  const mother = s.mothers?.[index];
  if (!mother) return { ok: false, error: 'No one there' };
  if (mother.resting) return { ok: false, error: `${mother.name} is already resting` };
  if (mother.pairing) return { ok: false, error: `A bee is ${PAIR_VERB.ing} ${mother.name}` };
  const mothers = s.mothers!.slice();
  mothers[index] = { ...mother, resting: true };
  return { ok: true, state: changeMothers(s, now, mothers) };
}

/** Who could rest instead of someone woken: awake and not pairing (a pairing plant keeps their cup, test 2). */
export function canRestInstead(s: GameState, states: MotherState[], index: number): boolean {
  return states[index] === 'drinking' && !s.mothers?.[index]?.pairing;
}

/**
 * Does waking her need a choice of who rests instead? Resting: yes when the drinking mothers leave
 * no room for her upkeep. Napping: always (there was no room), so she can't be woken without one.
 * Either way only if someone could rest instead.
 */
export function wakeNeedsChoice(state: GameState, index: number, now: number): boolean {
  const s = settle(state, now);
  const mother = s.mothers?.[index];
  if (!mother) return false;
  const batch = wellBatch(s);
  const states = motherStates(s.mothers!, batch);
  const swappable = s.mothers!.some((_, i) => canRestInstead(s, states, i));
  if (!mother.resting) return swappable && states[index] === 'napping';
  return swappable && drinkingUpkeep(s.mothers!, batch) + upkeepOf(mother) > mothersShare(batch) + 1e-9;
}

/** Can she be woken now: resting, or napping with someone drinking to take her place? */
export const canWake = (state: GameState, index: number, now: number): boolean =>
  !!state.mothers?.[index]?.resting || wakeNeedsChoice(state, index, now);

/**
 * 💧 Wake a resting (or napping) mother. With a free seat she drinks. With every seat taken,
 * `restInstead` (a drinking mother) goes to rest and the woken one takes her place in the seat
 * line, so the choice sticks until you change it.
 */
export function wakeMother(state: GameState, index: number, now: number, restInstead?: number): Result {
  const s = settle(state, now);
  const mother = s.mothers?.[index];
  if (!mother) return { ok: false, error: 'No one there' };
  if (!canWake(s, index, now)) return { ok: false, error: `${mother.name} is already awake` };
  const mothers = s.mothers!.slice();
  if (!wakeNeedsChoice(s, index, now)) {
    mothers[index] = { ...mother, resting: false };
    return { ok: true, state: changeMothers(s, now, mothers) };
  }
  if (restInstead === undefined) return { ok: false, error: 'Choose who rests instead' };
  const other = mothers[restInstead];
  if (!other || !canRestInstead(s, motherStates(mothers, wellBatch(s)), restInstead)) {
    return { ok: false, error: other?.pairing ? `A bee is ${PAIR_VERB.ing} ${other.name}` : 'Only someone awake can rest' };
  }
  // Swap places in the seat line, so she drinks where the other one did.
  mothers[index] = { ...mother, resting: false, seat: seatOf(other) };
  mothers[restInstead] = { ...other, resting: true, seat: seatOf(mother) };
  return { ok: true, state: changeMothers(s, now, mothers) };
}

/** Everyone resting by choice wakes (the Meadow start hides the switch, KC 2026-12-11). The same object if no one rests. */
export function wakeEveryone(s: GameState, now: number): GameState {
  if (!s.mothers?.some((m) => m.resting)) return s;
  return changeMothers(s, now, s.mothers.map((m) => (m.resting ? { ...m, resting: false } : m)));
}
