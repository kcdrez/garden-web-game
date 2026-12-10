import { pickUpPot, setDownPot } from '../../game/loosePots';
import { cornerHasOpenPlot } from '../../game/pots';
import { glowAllLater } from '../common/reveal';
import { pickUpMessage, SET_DOWN_MESSAGE } from './messages';
import { loosePotCallout, potNeedsPlotCallout } from './nudges';
import type { ActionContext, PotActions } from './types';

/** The ＋ corners a waiting pot can go on (PotSpot marks them). */
export const SET_DOWN_SPOTS = '.pot-spot[data-action="place-pot"]:not([aria-disabled])';

type LoosePotActions = Pick<PotActions, 'placePot' | 'pickUpPot' | 'explainLoosePots'>;

/** Pots waiting by the bed (D52): set one down, pick one up (both with Undo), and the chip that says where they go. */
export function loosePotActions({ game, apply, patchUi, nudge, explain }: ActionContext): LoosePotActions {
  return {
    placePot: (corner, at) => {
      if (!cornerHasOpenPlot(game, corner)) return nudge(at, potNeedsPlotCallout);
      apply((g, t) => setDownPot(g, corner, t), SET_DOWN_MESSAGE, { at: 'pot', index: corner });
    },
    pickUpPot: (corner) => {
      const herb = game.pots[corner]?.herb?.plant ?? null;
      if (apply((g, t) => pickUpPot(g, corner, t), pickUpMessage(herb), { at: 'pot', index: corner })) patchUi({ selected: null });
    },
    explainLoosePots: (at) => {
      explain(at, loosePotCallout);
      glowAllLater(SET_DOWN_SPOTS);
    },
  };
}
