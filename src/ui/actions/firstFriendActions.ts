import { takeElderSeed } from '../../game/elderSeeds';
import { nextPairingMs } from '../../game/pairing';
import { growLeaves, nameSprout } from '../../game/raising';
import { closeHuff } from '../../game/returns';
import { NURSERY } from '../../mode';
import { leavesMessage } from '../firstFriend/labels';
import { pairingMessage } from '../pairing/labels';
import { atMother, atPlot } from '../toastPlacement';
import { stayMessage } from './messages';
import type { ActionContext, FirstFriendActions } from './types';

/** The first-friend slice (Meadow builds): the gardener's offers, naming and raising a friend, and the huff. */
export function firstFriendActions({ game, pace, apply, mark, patchUi }: ActionContext): FirstFriendActions {
  const nameOf = (index: number) => game.mothers?.[index]?.name ?? '';
  return {
    // Acts at once with Undo (D74), like a pairing; the details close back to the field, where the seed waits.
    takeElderSeed: (elder) => {
      const message = pairingMessage(nameOf(elder), nameOf(elder), nextPairingMs(game, pace, NURSERY)); // `A bee is pollinating Bramble`
      if (apply((g, t) => takeElderSeed(g, elder, t, pace, Math.random, NURSERY), message, atMother(elder))) patchUi({ selected: null });
    },
    // Their details stay open, so the parent's greeting shows (S3).
    nameSprout: (plot, name) => {
      if (apply((g, t) => nameSprout(g, plot, t, pace, name), stayMessage(name), atPlot(plot))) patchUi({ selected: { at: 'plot', index: plot } });
    },
    growLeaves: (plot) => apply((g, t) => growLeaves(g, plot, t), leavesMessage(game.plots[plot]?.friend?.name ?? '')),
    closeHuff: () => mark(closeHuff),
  };
}
