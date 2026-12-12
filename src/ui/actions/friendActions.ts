import { collectGift, letItStay } from '../../game/friends';
import { giftStatus } from '../../game/gifts';
import { harvestChoices, markChoicesSeen } from '../../game/harvestChoices';
import { afterOk } from '../../game/state';
import { graduate } from '../../game/mothers';
import { fillPetal } from '../../game/petals';
import { hearNewestRoots, rootedCount } from '../../game/voice';
import { gameNow } from '../../clock';
import { giftMessage, petalMessage, rootsMessage, stayMessage } from './messages';
import { revealLater } from '../common/reveal';
import { anchorSelector, atMother, atPlot } from '../toastPlacement';
import { goToPlace } from './panelActions';
import type { ActionContext, FriendActions } from './types';
import { HIDDEN_USES } from '../../mode';

/** After a move to the Meadow (D154 c): go there, and the newcomer's spot comes into view with focus and glows once. */
function greetInMeadow(ctx: ActionContext, arrived: number): void {
  ctx.patchUi({ selected: null });
  goToPlace(ctx, 'mothers');
  revealLater(anchorSelector(atMother(arrived)), 'center', true);
}

export function friendActions(ctx: ActionContext): FriendActions {
  const { game, pace, apply, mark, patchUi } = ctx;
  return {
    letItStay: (plot, name) => {
      // Acts at once with Undo (D31/#28), no "are you sure?".
      const now = gameNow();
      const r = afterOk(letItStay(game, plot, now, pace, undefined, name), (st) => markChoicesSeen(st, harvestChoices(game, plot, now, HIDDEN_USES)));
      const friend = r.ok ? r.state.plots[plot]?.friend : undefined;
      if (apply(() => r, friend ? stayMessage(friend.name) : '', atPlot(plot))) patchUi({ selected: { at: 'plot', index: plot } });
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
      // They go to the end of the Meadow (it opens with the first one to move there), and so does the player (D154 c):
      // the voice toast says their roots line there, with Undo instead of asking. Their Meadow details show the line
      // without replaying it. On desktop the garden stays in view; only the panel changes.
      const arrived = game.mothers?.length ?? 0;
      const message = rootsMessage(p.friend.name, p.friend.personality, p.plant, rootedCount(game, p.friend.personality));
      if (!apply((g, t) => graduate(g, plot, t, pace), message, atMother(arrived))) return;
      mark(hearNewestRoots);
      greetInMeadow(ctx, arrived);
    },
  };
}
