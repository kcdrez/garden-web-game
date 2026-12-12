// The auto-move (D294, KC 2026-12-12): a bloomed friend nobody moves goes to the first free Garden spot on their own,
// AUTO_MOVE_AFTER_MS after their bloom. With the Garden full they keep waiting in the Nursery until a spot frees.
// For `settle`. Pure rules: `now` comes in.

import { AUTO_MOVE_AFTER_MS } from './content';
import { waitingToMove } from './bloomedFriends';
import { plantedIn } from './cradle';
import { gardenFull, rootFriend } from './moveToGarden';
import { flowerAt, type RaisedCell } from './raising';
import type { GameState } from './state';

/** When the friend waiting in place `spot` moves on their own. */
const autoMoveAt = (s: GameState, spot: number): number => flowerAt(plantedIn(s, spot) as RaisedCell) + AUTO_MOVE_AFTER_MS;

/** The waiting friend due to move soonest by `now`: their place and time; or null. */
function firstDue(s: GameState, now: number): { spot: number; at: number } | null {
  const due = waitingToMove(s, now).map((spot) => ({ spot, at: autoMoveAt(s, spot) })).filter(({ at }) => at <= now);
  return due.reduce<{ spot: number; at: number } | null>((first, d) => (!first || d.at < first.at ? d : first), null);
}

/** Every waiting friend due by `now` moves to the Garden, the soonest first, while a spot is free. */
export function autoMoveDue(s: GameState, now: number): GameState {
  const next = gardenFull(s) ? null : firstDue(s, now);
  return next ? autoMoveDue(rootFriend(s, next.spot, next.at), now) : s;
}
