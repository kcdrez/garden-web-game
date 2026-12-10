import { collectGift, letItStay } from '../../game/friends';
import { giftStatus } from '../../game/gifts';
import { harvestChoices, markChoicesSeen } from '../../game/harvestChoices';
import { afterOk } from '../../game/state';
import { graduate } from '../../game/mothers';
import { fillPetal } from '../../game/petals';
import { hearNewestRoots } from '../../game/voice';
import { gameNow } from '../../clock';
import { giftMessage, petalMessage, rootsMessage, stayMessage } from './messages';
import { atPlot } from '../toastPlacement';
import type { ActionContext, FriendActions } from './types';

export function friendActions({ game, pace, apply, mark, patchUi }: ActionContext): FriendActions {
  return {
    letItStay: (plot, name) => {
      // Acts at once with Undo (D31/#28), no "are you sure?".
      const now = gameNow();
      const r = afterOk(letItStay(game, plot, now, pace, Math.random, name), (st) => markChoicesSeen(st, harvestChoices(game, plot, now)));
      const friend = r.ok ? r.state.plots[plot]?.friend : undefined;
      if (apply(() => r, friend ? stayMessage(friend.name) : '', atPlot(plot))) patchUi({ selected: { at: 'plot', index: plot }, selectedPot: null });
    },
    collectGift: (plot) => {
      const p = game.plots[plot];
      const gift = p?.friend ? giftStatus(game, p.friend, gameNow()) : null;
      apply((g, t) => collectGift(g, plot, t, pace), giftMessage(gift, p?.friend?.name ?? ''));
    },
    fillPetal: (plot, petal) => {
      const name = game.plots[plot]?.friend?.name ?? '';
      apply((g, t) => fillPetal(g, plot, petal, t), petalMessage(petal, name));
    },
    graduate: (plot) => {
      const p = game.plots[plot];
      if (!p?.friend) return;
      // They appear in the Meadow place on the rail (it appears with the first one to put down roots). Undo instead of asking.
      // The voice toast says their roots line, so it's heard: their Meadow details show it without replaying it.
      const message = rootsMessage(p.friend.name, p.friend.personality, p.plant);
      if (!apply((g, t) => graduate(g, plot, t, pace), message, atPlot(plot))) return;
      mark(hearNewestRoots);
      patchUi({ selected: null });
    },
  };
}
