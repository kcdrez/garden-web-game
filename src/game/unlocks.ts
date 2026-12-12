// Build unlock gating (KC, 2026-12-12; Meadow builds only): features that open as friends grow and never close again.
// Dew, nectar and what goes with them open when the second friend blooms; the lean ask when the third reaches the leaves.
// Elders don't count. A friend counts at bloom, moved to the Garden or not (D293). The UI hides what's locked (never disables it). Pure rules.

import { UNLOCKS } from './content';
import { bloomedFriends } from './bloomedFriends';
import { plantedIn } from './cradle';
import { yourRooted } from './family';
import { isRaised, raiseNow } from './raising';
import type { GameState } from './state';

/** The features opened so far (each one flag, saved). */
export interface Unlocks {
  jars?: true;
  lean?: true;
}

export const jarsUnlocked = (s: GameState): boolean => !!s.unlocks?.jars;
export const leanUnlocked = (s: GameState): boolean => !!s.unlocks?.lean;

/** Friends being raised who are past the sprout (a bloomed friend waiting to be moved among them). */
const pastSprout = (s: GameState, now: number): number =>
  s.nursery.filter((_, spot) => {
    const cell = plantedIn(s, spot);
    return cell && isRaised(cell) && raiseNow(cell, now).stage !== 'sprout';
  }).length;

const hasJarContents = (s: GameState): boolean => Object.values(s.jars ?? {}).some((n) => (n ?? 0) > 0);

/** The state with any unlock now earned set (the same object when nothing is new). Reads the saved state, so a bloom counts at once. */
export function syncUnlocks(s: GameState, now: number): GameState {
  const jars = jarsUnlocked(s) || bloomedFriends(s, now) >= UNLOCKS.jarsAtFriends || hasJarContents(s);
  const lean = leanUnlocked(s) || yourRooted(s).length + pastSprout(s, now) >= UNLOCKS.leanAtFriends;
  if (jars === jarsUnlocked(s) && lean === leanUnlocked(s)) return s;
  return { ...s, unlocks: { ...(jars && { jars: true as const }), ...(lean && { lean: true as const }) } };
}

/** Dev: open everything. */
export const unlockAll = (s: GameState): GameState => ({ ...s, unlocks: { jars: true, lean: true } });
