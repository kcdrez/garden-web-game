import { PLANTS } from '../../game/content';
import { pairingMs, startPairing } from '../../game/pairing';
import { meetSeedling, takeSeedling } from '../../game/seedlings';
import { pairingMessage, parentNames, seedlingName, takeSeedlingMessage } from '../pairing/labels';
import { atMother } from '../toastPlacement';
import type { ActionContext, PairingActions } from './types';

/** Test 2: pairing two rooted plants, and the seedling in the clearing (plan Step 8 refresh). */
export function pairingActions({ game, pace, apply, mark, patchUi }: ActionContext): PairingActions {
  const nameOf = (index: number) => game.mothers?.[index]?.name ?? '';
  return {
    // Acts at once with Undo (D74), no confirm; the details close back to the field.
    pair: (index, partner) => {
      const message = pairingMessage(nameOf(index), nameOf(partner), pairingMs(pace));
      if (apply((g, t) => startPairing(g, index, partner, t, pace), message, atMother(index))) patchUi({ selected: null });
    },
    // The seedling is picked in the tray, so the next empty plot tap plants it (as a line take, D47).
    takeSeedling: () => {
      const seedling = game.clearing?.seedling;
      if (!seedling) return;
      const message = takeSeedlingMessage(seedlingName(...parentNames(game, seedling.parents)));
      if (!apply(takeSeedling, message)) return;
      patchUi({ selected: null, picked: { from: 'seedling', index: game.seedlings.length }, kind: PLANTS[seedling.plant].kind });
    },
    meetSeedling: () => mark(meetSeedling),
    selectSeedling: (index) => patchUi({ picked: { from: 'seedling', index } }),
  };
}
