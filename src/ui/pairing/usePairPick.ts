import { useState } from 'react';
import { homeBees } from '../../game/bees';
import type { GameState } from '../../game/state';
import { NURSERY } from '../../mode';
import type { Actions } from '../actions/types';

/**
 * 🐝 Pollinate in a rooted plant's details: the partner list shows (`picking`) until a pick starts the bee, or Cancel. A
 * friend who just bloomed opens on it (`prompted`, #108). `bee`: the bee picked to go (D288), the first home by default.
 */
export function usePairPick(actions: Actions, index: number, s: GameState, now: number, prompted = false) {
  const [picking, setPicking] = useState(prompted);
  const [chosen, setChosen] = useState<number | null>(null);
  const home = homeBees(s, now, NURSERY);
  const bee = chosen !== null && home.includes(chosen) ? chosen : home[0] ?? 0;
  const pick = (partner: number) => {
    actions.pair(index, partner, bee);
    setPicking(false);
  };
  return { picking, bee, chooseBee: setChosen, open: () => setPicking(true), pick, cancel: () => setPicking(false) };
}
