// Who counts as a bloomed friend (D293): your friends in the Garden, and friends who have bloomed in the Nursery and
// wait to be moved. A missed Move tap never holds back an unlock or a bee. Elders aren't friends raised. Pure rules.

import { plantedIn } from './cradle';
import { yourRooted } from './family';
import { isBloomed, isRaised } from './raising';
import type { GameState } from './state';

/** The Nursery places whose friend has bloomed by `now` and waits to be moved to the Garden. */
export const waitingToMove = (s: GameState, now: number): number[] =>
  s.nursery.flatMap((_, spot) => {
    const cell = plantedIn(s, spot);
    return cell && isRaised(cell) && isBloomed(cell, now) ? [spot] : [];
  });

/** How many of your friends have bloomed by `now`: in the Garden, or waiting in the Nursery (D293). */
export const bloomedFriends = (s: GameState, now: number): number => yourRooted(s).length + waitingToMove(s, now).length;
