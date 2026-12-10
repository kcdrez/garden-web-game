// 📦 Boxes (D29, D131): a Hive knob, built with the shared builder for coins. Each level the hive holds one more
// flower. Pure rules: `now` comes in as an argument.

import { BEES_OPENS_AFTER, BOXES_LEVELS, researchName, type ResearchId } from './content';
import type { GameState, Result } from './state';
import { guardBuild, isBuilding, SLOT_BUSY } from './buildSlot';
import { hiveCapacity } from './hive';
import { hasResearched } from './research';
import { settle } from './settle';

/** The highest Boxes level. */
export const BOXES_MAX = BOXES_LEVELS.length;

/** What building Boxes up to `level` costs and takes (level 1 is the first box). */
export const boxesLevel = (level: number) => BOXES_LEVELS[level - 1];

export function boxesDoneAt(state: GameState): number | null {
  const { boxes, boxesStartedAt } = state.hive;
  return boxesStartedAt === null ? null : boxesStartedAt + boxesLevel(boxes + 1).buildMs;
}

/** Settle step: the hive holds one more flower once its Boxes build is done (not before). */
export function finishBoxes(s: GameState, now: number): GameState {
  const doneAt = boxesDoneAt(s);
  if (doneAt === null || now < doneAt) return s;
  return { ...s, hive: { ...s.hive, boxes: s.hive.boxes + 1, boxesStartedAt: null } };
}

/** The levels 📦 Boxes still waits for (its gate, BEES_OPENS_AFTER, D171); none once a box is built or building. */
function boxesWaitsFor(s: GameState): ResearchId[] {
  if (s.hive.boxes > 0 || s.hive.boxesStartedAt !== null) return [];
  return BEES_OPENS_AFTER.boxes.filter((id) => !hasResearched(s, id));
}

/** Is 📦 Boxes open: the Hive is built and its gate is met (an old save's boxes stay open). */
export const boxesOpen = (s: GameState): boolean => s.hive.built && boxesWaitsFor(s).length === 0;

export type BoxesStatus =
  | { kind: 'closed' }
  | { kind: 'locked'; needs: ResearchId[] }
  | { kind: 'idle'; holds: number; next: { holds: number; cost: number; buildMs: number } | null }
  | { kind: 'building'; holds: number; remainingMs: number; progress: number };

/**
 * Boxes now: closed until the Hive is built, locked while its gate waits for levels (`needs`, D171); then idle (with the
 * next level, or null at max) or being built.
 */
export function boxesStatus(state: GameState, now: number): BoxesStatus {
  const s = settle(state, now);
  if (!s.hive.built) return { kind: 'closed' };
  const needs = boxesWaitsFor(s);
  if (needs.length) return { kind: 'locked', needs };
  const holds = hiveCapacity(s);
  const doneAt = boxesDoneAt(s);
  if (doneAt !== null) {
    const { buildMs } = boxesLevel(s.hive.boxes + 1);
    return { kind: 'building', holds, remainingMs: doneAt - now, progress: 1 - (doneAt - now) / buildMs };
  }
  const next = s.hive.boxes < BOXES_MAX ? { holds: holds + 1, ...boxesLevel(s.hive.boxes + 1) } : null;
  return { kind: 'idle', holds, next };
}

/** Book the builder for the next Boxes level: the Hive is built and its gate met, the builder free, not at max, coins enough, not stuck. */
export function startBoxes(state: GameState, now: number): Result {
  const s = settle(state, now);
  if (!s.hive.built) return { ok: false, error: 'Build a beehive first' };
  const waits = boxesWaitsFor(s);
  if (waits.length) return { ok: false, error: `Study ${waits.map(researchName).join(' and ')} first` };
  if (isBuilding(s)) return { ok: false, error: SLOT_BUSY };
  if (s.hive.boxes >= BOXES_MAX) return { ok: false, error: 'The Hive has all its Boxes' };
  const { cost } = boxesLevel(s.hive.boxes + 1);
  if (s.coins < cost) return { ok: false, error: 'Not enough Coins' };
  return guardBuild({ ...s, coins: s.coins - cost, hive: { ...s.hive, boxesStartedAt: now } }, now);
}
