import { useState } from 'react';
import type { Actions } from '../actions/types';

/** 🐝 Pollinate in a rooted plant's details: the partner list shows (`picking`) until a pick starts the bee, or Cancel. */
export function usePairPick(actions: Actions, index: number) {
  const [picking, setPicking] = useState(false);
  const pick = (partner: number) => {
    actions.pair(index, partner);
    setPicking(false);
  };
  return { picking, open: () => setPicking(true), pick, cancel: () => setPicking(false) };
}
