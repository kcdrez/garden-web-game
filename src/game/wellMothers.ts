// What the well shows about the mothers (plan 2026-12-09 step 5): each one's state, and the
// `mothers N of M drinking` line with its details. Pure rules: `now` comes in as an argument.

import { MOTHERS } from './content';
import { drinkingUpkeep, flowPerHour, motherStates, seatOf, seatsFor, upkeepOf, type MotherState } from './drinking';
import type { GameState } from './state';
import { wellBatch } from './well';
import { settle } from './settle';

/** Each mother's state now: drinking, 😴 napping (no seat) or 🌙 resting. */
export function motherStatesAt(state: GameState, now: number): MotherState[] {
  const s = settle(state, now);
  return motherStates(s.mothers ?? [], wellBatch(s));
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
