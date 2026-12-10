import { useState } from 'react';
import { wakeNeedsChoice } from '../../game/restSwitch';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';

/**
 * Waking a rooted plant: at once, or, with every cup taken, after "Who rests instead?" (`choosing`)
 * and a pick.
 */
export function useWakeChoice(s: GameState, now: number, actions: Actions, index: number) {
  const [choosing, setChoosing] = useState(false);
  const wake = () => (wakeNeedsChoice(s, index, now) ? setChoosing(true) : actions.wakeMother(index));
  const pick = (restInstead: number) => {
    actions.wakeMother(index, restInstead);
    setChoosing(false);
  };
  return { choosing, wake, pick, cancel: () => setChoosing(false) };
}
