import { pickUpPot, setDownPot } from '../../game/loosePots';
import { pickUpMessage, SET_DOWN_MESSAGE } from './messages';
import type { ActionContext, PotActions } from './types';

type LoosePotActions = Pick<PotActions, 'pickUpPot'>;

/** Set a waiting pot down on this ＋ corner (D52), with Undo; placing it ends the 🪴 placing mode (D147 item 6). */
export function setDownAt({ apply, patchUi }: ActionContext, corner: number): void {
  if (apply((g, t) => setDownPot(g, corner, t), SET_DOWN_MESSAGE, { at: 'pot', index: corner })) patchUi({ placing: null });
}

/** Pots waiting by the bed (D52): picking one up (with Undo). Setting one down: `setDownAt`, from the placing mode. */
export function loosePotActions({ game, apply, patchUi }: ActionContext): LoosePotActions {
  return {
    pickUpPot: (corner) => {
      const herb = game.pots[corner]?.herb?.plant ?? null;
      if (apply((g, t) => pickUpPot(g, corner, t), pickUpMessage(herb), { at: 'pot', index: corner })) patchUi({ selected: null });
    },
  };
}
