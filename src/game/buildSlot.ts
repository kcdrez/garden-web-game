// The one shared build slot (KC, 2026-12-08): the well upgrade, a plot, the hive, 📦 Boxes and a pot (D52) take turns,
// and a build that would leave you unable to ever plant is refused.

import type { GameState, Result } from './state';
import { isStuck } from './stuck';

/** One shared build slot (KC, 2026-12-08): only one well upgrade, plot, hive, 📦 Boxes level or pot builds at a time. */
export function isBuilding(state: GameState): boolean {
  return (
    state.well.upgradeStartedAt !== null ||
    state.plotBuild !== null ||
    state.hive.buildStartedAt !== null ||
    state.hive.boxesStartedAt !== null ||
    state.potBuild !== null
  );
}

export const SLOT_BUSY = 'Something is already being built';

/** Why a build is refused when it would leave the player unable to ever plant. */
export const STRANDS_GARDEN = 'Save enough Coins for a seed first';

/** Builds can't be undone, so refuse one that would leave the player unable to ever plant. */
export function guardBuild(after: GameState, now: number): Result {
  if (isStuck(after, now)) return { ok: false, error: STRANDS_GARDEN };
  return { ok: true, state: after };
}

/** A build's attempt was refused by the guard above (#197: its button shows why before the tap). */
export const strandsGarden = (attempt: Result): boolean => !attempt.ok && attempt.error === STRANDS_GARDEN;
