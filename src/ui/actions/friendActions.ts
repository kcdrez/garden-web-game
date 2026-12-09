import { PLANTS } from '../../game/content';
import { collectGift, letItStay } from '../../game/friends';
import { giftStatus } from '../../game/gifts';
import { graduate } from '../../game/mothers';
import { fillPetal } from '../../game/petals';
import { gameNow } from '../../clock';
import { saveTab } from '../../storage';
import { giftMessage, graduateQuestion, letItStayQuestion, petalMessage } from './messages';
import type { ActionContext, FriendActions } from './types';

export function friendActions({ game, ui, pace, apply, patchUi }: ActionContext): FriendActions {
  return {
    letItStay: (plot) => {
      const p = game.plots[plot];
      if (!p || !confirm(letItStayQuestion(PLANTS[p.plant].name))) return;
      const r = letItStay(game, plot, gameNow(), pace);
      const friend = r.ok ? r.state.plots[plot]?.friend : undefined;
      if (apply(() => r, friend ? `💛 ${friend.name} is staying!` : '')) patchUi({ selectedFriend: plot, selectedPot: null });
    },
    selectFriend: (plot) => patchUi({ selectedFriend: plot === ui.selectedFriend ? null : plot, selectedPot: null }),
    collectGift: (plot) => {
      const p = game.plots[plot];
      const gift = p?.friend ? giftStatus(p, p.friend, gameNow()) : null;
      apply((g, t) => collectGift(g, plot, t, pace), giftMessage(gift, p?.friend?.name ?? ''));
    },
    fillPetal: (plot, petal) => {
      const name = game.plots[plot]?.friend?.name ?? '';
      apply((g, t) => fillPetal(g, plot, petal, t), petalMessage(petal, name));
    },
    graduate: (plot) => {
      const name = game.plots[plot]?.friend?.name;
      if (!name || !confirm(graduateQuestion(name))) return;
      // Show her arriving: the mother garden tab appears with the first graduation.
      if (apply((g, t) => graduate(g, plot, t, pace), `🎓 ${name} moved to the mother garden.`)) {
        saveTab('mothers');
        patchUi({ selectedFriend: null, tab: 'mothers' });
      }
    },
  };
}
