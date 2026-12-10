// Pot builds (D52): the shared builder makes a pot at a ＋ corner. Price and time climb with the
// pots you own (placed or loose). Pure rules: `now` comes in as an argument.

import { HERBS, POT, researchName } from './content';
import { CORNERS, cornerTiles } from './corners';
import { guardBuild, isBuilding, SLOT_BUSY } from './buildSlot';
import { cornerHasOpenPlot } from './pots';
import { hasResearched } from './research';
import type { GameState, Result } from './state';
import { settle } from './settle';

/** The pot being made: at which corner, since when, and how long the job takes. */
export interface PotBuild {
  corner: number;
  startedAt: number;
  buildMs: number;
}

/** Pots you own: on a corner or waiting by the bed. A pot still being made isn't yours yet. */
export const ownedPots = (s: GameState): number => s.pots.filter(Boolean).length + s.loosePots;

/** The ladder's step for a game owning `owned` pots: pot 1 is the gift, so the first job is pot 2's. */
const ladderStep = (list: number[], owned: number): number => list[Math.min(Math.max(owned - 1, 0), list.length - 1)];

/** What the next pot costs and how long the builder takes on it. */
export function nextPot(s: GameState): { cost: number; buildMs: number } {
  const owned = ownedPots(s);
  return { cost: ladderStep(POT.costs, owned), buildMs: ladderStep(POT.buildMs, owned) };
}

/** A corner with no pot on it and none being made there. */
export const cornerFree = (s: GameState, corner: number): boolean =>
  corner >= 0 && corner < CORNERS && !s.pots[corner] && s.potBuild?.corner !== corner;

/** How many open plots a pot on this corner would help. */
const openPlotsAround = (s: GameState, corner: number): number => cornerTiles(corner).filter((t) => s.owned[t]).length;

/**
 * Where "What to build" sends you to make a pot: the free corner touching the most open plots, ties
 * to the first in reading order; null when no free corner has an open plot beside it.
 */
export function bestFreeCorner(s: GameState): number | null {
  let best: number | null = null;
  for (let c = 0; c < CORNERS; c++) {
    if (!cornerFree(s, c) || !cornerHasOpenPlot(s, c)) continue;
    if (best === null || openPlotsAround(s, c) > openPlotsAround(s, best)) best = c;
  }
  return best;
}

export const potBuildDoneAt = (s: GameState): number | null => (s.potBuild ? s.potBuild.startedAt + s.potBuild.buildMs : null);

/** Settle step: the pot being made is set on its corner once its time is up. */
export function finishPotBuild(s: GameState, now: number): GameState {
  const doneAt = potBuildDoneAt(s);
  if (doneAt === null || now < doneAt) return s;
  const pots = s.pots.slice();
  pots[s.potBuild!.corner] = { herb: null };
  return { ...s, pots, potBuild: null };
}

export type PotBuildStatus =
  | { kind: 'idle'; next: { cost: number; buildMs: number } }
  | { kind: 'building'; corner: number; remainingMs: number; progress: number };

/** The pot being made (time left and progress), or the next pot's price and time. */
export function potBuildStatus(state: GameState, now: number): PotBuildStatus {
  const s = settle(state, now);
  const doneAt = potBuildDoneAt(s);
  if (doneAt === null) return { kind: 'idle', next: nextPot(s) };
  const { corner, buildMs } = s.potBuild!;
  return { kind: 'building', corner, remainingMs: doneAt - now, progress: 1 - (doneAt - now) / buildMs };
}

/** Can the builder make pots: herbs are on (D167) and Herbs 1 is learned. */
export const potJobsOpen = (s: GameState): boolean => HERBS.enabled && hasResearched(s, POT.giftWith);

/** Why a pot can't be made at this corner, or null. */
function buildError(s: GameState, corner: number, cost: number): string | null {
  if (!HERBS.enabled) return 'Herb pots are closed for now';
  if (!hasResearched(s, POT.giftWith)) return `Study ${researchName(POT.giftWith)} first`;
  if (corner < 0 || corner >= CORNERS) return 'No such corner';
  if (!cornerFree(s, corner)) return 'There is already a pot there';
  if (!cornerHasOpenPlot(s, corner)) return 'A pot needs an open plot beside it';
  if (isBuilding(s)) return SLOT_BUSY;
  return s.coins < cost ? 'Not enough Coins' : null;
}

/** Book the builder to make a pot at this corner (D52). Can't be undone (D16). */
export function buildPot(state: GameState, corner: number, now: number): Result {
  const s = settle(state, now);
  const { cost, buildMs } = nextPot(s);
  const error = buildError(s, corner, cost);
  if (error) return { ok: false, error };
  return guardBuild({ ...s, coins: s.coins - cost, potBuild: { corner, startedAt: now, buildMs } }, now);
}
