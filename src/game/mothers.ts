// B+ mothers at the well (plan 2026-12-09 step 5): the 💧/🌙 rest switch, "Who rests instead?",
// and what the well shows about them. Pure rules: `now` comes in as an argument.

import { MOTHERS } from './content';
import { drinkingUpkeep, flowPerHour, motherStates, mothersShare, seatOf, seatsFor, upkeepOf, type MotherState } from './drinking';
import { changeMothers, settle, type GameState, type Result } from './state';
import { wellBatch } from './well';

/** Each mother's state now: drinking, 😴 napping (no seat) or 🌙 resting. */
export function motherStatesAt(state: GameState, now: number): MotherState[] {
  const s = settle(state, now);
  return motherStates(s.mothers ?? [], wellBatch(s));
}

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

export interface WellMothers {
  drinking: number;
  total: number;
  /** Seats: floor(mothers' share ÷ upkeep). */
  seats: number;
  /** Water per hour: one mother's upkeep, all drinking mothers', and the planting share of the flow. */
  upkeepEach: number;
  upkeepAll: number;
  flow: number;
  plantingShare: number;
  /** The oldest napping mother (she drinks when a seat frees), or null. */
  nextToDrink: string | null;
  /** Free seats: how many more can drink (0: the next mother to graduate naps). */
  freeSeats: number;
}

/** What the well shows about the mothers: `mothers N of M drinking`, and its details. */
export function wellMothers(state: GameState, now: number): WellMothers {
  const s = settle(state, now);
  const mothers = s.mothers ?? [];
  const batch = wellBatch(s);
  const states = motherStates(mothers, batch);
  const drinking = states.filter((x) => x === 'drinking').length;
  const napping = mothers.flatMap((m, i) => (states[i] === 'napping' ? [m] : [])).sort((a, b) => seatOf(a) - seatOf(b));
  // The newest mother's upkeep (all share one unless the dev pace changed between graduations).
  const upkeepEach = mothers.length ? upkeepOf(mothers[mothers.length - 1]) : MOTHERS.upkeepPerHour;
  const seats = seatsFor(batch, upkeepEach);
  return {
    drinking,
    total: mothers.length,
    seats,
    upkeepEach,
    upkeepAll: drinkingUpkeep(mothers, batch),
    flow: flowPerHour(batch),
    plantingShare: MOTHERS.plantingShare,
    nextToDrink: napping[0]?.name ?? null,
    freeSeats: Math.max(0, seats - drinking),
  };
}
