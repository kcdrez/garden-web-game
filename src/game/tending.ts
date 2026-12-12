// Tending a pest (B's slice, batch 3; D264, D265; Meadow builds only): one tap sends the one helper to the friend; it's
// busy a while (a tenth of their stage, never under PESTS.helper.minBusyMs), and the pest's slowdown stops at the tap.
// Seeing a pest (the player opens the friend while it's there) is what lets it leave a mark if it's left (pests.ts).
// Pure rules: `now` comes in as an argument.

import { PESTS } from './content';
import { plantedIn, sproutAt, type PlantedCell } from './cradle';
import { changeSpot } from './nursery';
import { pestHere, pestStage, type Pest } from './pests';
import { isBloomed, isRaised, type RaisedCell } from './raising';
import { settle } from './settle';
import type { RaiseStage } from './stages';
import type { GameState, Result } from './state';

/** The one helper while it's out: busy until then. */
export interface Helper {
  busyUntil: number;
}

/** How long until the helper is free (0: free now). */
export const helperBusyMs = (s: GameState, now: number): number => Math.max(0, (s.helper?.busyUntil ?? 0) - now);

/** The untended pest on the friend in this place at `now`, or undefined (never on a bloomed friend, D284: pests are for the Nursery's growing friends). */
export function pestNow(cell: PlantedCell, now: number): Pest | undefined {
  return isRaised(cell) && !isBloomed(cell, now) ? pestHere(cell.stages, sproutAt(cell), cell.friend.raise.pests ?? [], now, cell.friend.raise.bites) : undefined;
}

/** The same cell with `pest` replaced by `changed`. */
function withPest(cell: RaisedCell, pest: Pest, changed: Pest): PlantedCell {
  const pests = (cell.friend.raise.pests ?? []).map((p) => (p === pest ? changed : p));
  return { ...cell, friend: { ...cell.friend, raise: { ...cell.friend.raise, pests } } };
}

/** How long the helper is busy on this pest: a tenth of its stage, never under the least. */
const busyFor = (cell: PlantedCell, pest: Pest): number => {
  const stage: RaiseStage = pestStage(pest);
  const length = cell.stages.stagesMs[['sprout', 'leaves', 'bud'].indexOf(stage)] ?? 0;
  return Math.max(PESTS.helper.minBusyMs, length * PESTS.helper.stageShare);
};

/** The player has seen the pest on the friend in place `spot` (they opened it while it's there): so a mark, if it's left. */
export function seePest(state: GameState, spot: number, now: number): GameState {
  const s = settle(state, now);
  const cell = plantedIn(s, spot);
  const pest = cell && pestNow(cell, now);
  if (!cell || !pest || pest.seen || !isRaised(cell)) return state;
  return changeSpot(s, spot, () => ({ clearing: withPest(cell, pest, { ...pest, seen: true }) }));
}

/** The player chose to leave the pest on the friend in place `spot` alone: remembered on the pest, so the card says so. */
export function ignorePest(state: GameState, spot: number, now: number): GameState {
  const s = settle(state, now);
  const cell = plantedIn(s, spot);
  const pest = cell && pestNow(cell, now);
  if (!cell || !pest || pest.ignored || !isRaised(cell)) return state;
  return changeSpot(s, spot, () => ({ clearing: withPest(cell, pest, { ...pest, seen: true, ignored: true }) }));
}

/** Send the helper to the pest on the friend in place `spot`: the pest's slowdown stops now, and the helper is busy a while. */
export function tendPest(state: GameState, spot: number, now: number): Result {
  const s = settle(state, now);
  const cell = plantedIn(s, spot);
  const pest = cell && pestNow(cell, now);
  if (!cell || !pest || !isRaised(cell)) return { ok: false, error: 'Nothing to tend there' };
  if (helperBusyMs(s, now) > 0) return { ok: false, error: PESTS.helper.busy };
  const tended = changeSpot(s, spot, () => ({ clearing: withPest(cell, pest, { ...pest, seen: true, tendedAt: now }) }));
  return { ok: true, state: { ...tended, helper: { busyUntil: now + busyFor(cell, pest) } } };
}

/** Has the player met a pest on a friend other than the one in place `spot`? (Their pests seen or tended, or the marks and drinks a bloomed friend kept.) */
const metElsewhere = (s: GameState, spot: number): boolean => {
  const inRow = s.nursery.some((_, i) => {
    const cell = i === spot ? null : plantedIn(s, i);
    return !!cell && isRaised(cell) && (cell.friend.raise.pests ?? []).some((p) => p.seen || p.tendedAt !== undefined);
  });
  return inRow || !!s.mothers?.some((m) => m.marks?.length || m.drinks);
};

/** Is the pest on the friend in place `spot` the player's first? Then its card says nothing is lost (3C). */
export const isFirstPest = (s: GameState, spot: number): boolean => !metElsewhere(s, spot);
