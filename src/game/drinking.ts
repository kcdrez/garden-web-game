// B+ mothers drink from the one shared well (plan 2026-12-09 step 5; proposal round 13).
// Pure rules over the mothers and the well's current batch; `at`/`now` come in as arguments.
//
// The water model: the well still fills in batches. Drinking mothers take their upkeep from each
// batch before it reaches the tank (a batch arrives smaller by their upkeep for that interval).
// Seats are capped so the upkeep never passes a quarter of the flow, so planting always gets at
// least ¾ of every batch. Nothing ever leaves the tank: a full well stays full, and napping or
// resting costs nothing.
//
// Who drinks only changes at events (graduate, rest, wake, Water lore finishing), so it's
// computed on read from stored fields, and each mother's gift pauses and resumes at those events
// (see `syncPauses`). Callers rebase the water at the event first, so batches before it are
// counted with the old drinkers.

import { HOUR, MOTHERS, type WellBatch } from './content';
import type { Mother } from './mothers';

export type MotherState = 'drinking' | 'napping' | 'resting';

/** Rounding slack for sums of upkeep against the mothers' share. */
const EPS = 1e-9;

/** The well's flow per real hour for this batch size. */
export const flowPerHour = (batch: WellBatch) => (batch.amount * HOUR) / batch.everyMs;
/** Water per real hour the mothers may use: the flow minus the planting share (the guard). */
export const mothersShare = (batch: WellBatch) => (1 - MOTHERS.plantingShare) * flowPerHour(batch);
/** Her upkeep per real hour while she drinks. */
export const upkeepOf = (m: Mother) => m.upkeep ?? MOTHERS.upkeepPerHour;
/** Her place in the seat line: lower drinks first; by default the oldest graduate. */
export const seatOf = (m: Mother) => m.seat ?? m.graduatedAt;
/** Who comes first in the seat line: a pairing plant (test 2: they keep their cups), then by seat. */
const lineOrder = (x: Mother, y: Mother) => Number(!x.pairing) - Number(!y.pairing) || seatOf(x) - seatOf(y);
/** How many mothers at this upkeep fit in the mothers' share. */
export const seatsFor = (batch: WellBatch, upkeep: number) => Math.floor(mothersShare(batch) / upkeep + EPS);

/**
 * Who drinks: awake mothers in seat order while their upkeep fits the mothers' share. The line
 * stops at the first who doesn't fit, so the newest nap first and wake on their own when a seat
 * frees. A pairing plant goes first in this line, so they never auto-nap (test 2).
 */
export function motherStates(mothers: Mother[], batch: WellBatch): MotherState[] {
  const states: MotherState[] = mothers.map((m) => (m.resting ? 'resting' : 'napping'));
  const line = mothers.flatMap((m, i) => (m.resting ? [] : [i])).sort((a, b) => lineOrder(mothers[a], mothers[b]) || a - b);
  const share = mothersShare(batch);
  let used = 0;
  for (const i of line) {
    const u = upkeepOf(mothers[i]);
    if (used + u > share + EPS) break;
    used += u;
    states[i] = 'drinking';
  }
  return states;
}

/** Water per real hour the drinking mothers take. */
export function drinkingUpkeep(mothers: Mother[], batch: WellBatch): number {
  const states = motherStates(mothers, batch);
  return mothers.reduce((sum, m, i) => sum + (states[i] === 'drinking' ? upkeepOf(m) : 0), 0);
}

/** The batch that reaches the tank: the well's batch less the drinking mothers' upkeep for its interval. */
export function plantingBatch(batch: WellBatch, mothers: Mother[] = []): WellBatch {
  if (!mothers.length) return batch;
  return { everyMs: batch.everyMs, amount: batch.amount - (drinkingUpkeep(mothers, batch) * batch.everyMs) / HOUR };
}

/**
 * Pause or resume gifts to match who drinks, as of `at`: a mother who stopped drinking (or is
 * pairing: both skip a gift, test 2) pauses (`pausedAt`); one who drinks again resumes, her gift's
 * start moved on by the pause. Returns the same array if nothing changed.
 */
export function syncPauses(mothers: Mother[], batch: WellBatch, at: number): Mother[] {
  const states = motherStates(mothers, batch);
  let changed = false;
  const next = mothers.map((m, i) => {
    const drinks = states[i] === 'drinking' && !m.pairing;
    if (drinks && m.pausedAt !== undefined) {
      changed = true;
      const { pausedAt, ...rest } = m;
      return { ...rest, gift: { ...m.gift, startedAt: m.gift.startedAt + (at - pausedAt) } };
    }
    if (!drinks && m.pausedAt === undefined) {
      changed = true;
      return { ...m, pausedAt: at };
    }
    return m;
  });
  return changed ? next : mothers;
}

/** The time her gift has reached: `now` while she drinks, frozen at the pause otherwise (napping, resting, pairing). */
export const giftClock = (m: Mother, now: number) => (m.pausedAt === undefined ? now : Math.min(now, m.pausedAt));
