import { gameNow } from '../../clock';
import { takeElderSeed } from '../../game/elderSeeds';
import { nextPairingMs } from '../../game/pairing';
import { closeHuff } from '../../game/returns';
import { NURSERY } from '../../mode';
import { pairingMessage } from '../pairing/labels';
import { atMother } from '../toastPlacement';
import type { ActionContext, FirstFriendActions } from './types';

/** The first-friend slice (Meadow builds): the gardener's first choice and the huff. */
export function firstFriendActions({ game, pace, apply, mark, patchUi }: ActionContext): FirstFriendActions {
  const nameOf = (index: number) => game.mothers?.[index]?.name ?? '';
  return {
    // Acts at once with Undo (D74), like a pairing; the details close back to the field, where the seed waits.
    takeElderSeed: (elder) => {
      const ms = nextPairingMs(game, gameNow(), pace, NURSERY);
      const message = pairingMessage(nameOf(elder), nameOf(elder), ms); // `A bee is pollinating Bramble`
      if (apply((g, t) => takeElderSeed(g, elder, t, pace, Math.random, NURSERY), message, atMother(elder))) patchUi({ selected: null });
    },
    closeHuff: () => mark(closeHuff),
  };
}
