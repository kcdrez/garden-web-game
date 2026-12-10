import { PLANTS } from '../../game/content';
import { pairingMs, startPairing } from '../../game/pairing';
import { meetSeedling, takeSeedling } from '../../game/seedlings';
import { revealLater } from '../common/reveal';
import { pairingMessage, parentNames, seedlingName, takeSeedlingMessage } from '../pairing/labels';
import { HOME } from '../panels/tabs';
import { atMother } from '../toastPlacement';
import { goToPlace } from './panelActions';
import type { ActionContext, PairingActions } from './types';

/** Test 2: pairing two rooted plants, and the seedling in the clearing (plan Step 8 refresh). */
export function pairingActions(ctx: ActionContext): PairingActions {
  const { game, pace, apply, mark, patchUi } = ctx;
  const nameOf = (index: number) => game.mothers?.[index]?.name ?? '';
  return {
    // Acts at once with Undo (D74), no confirm; the details close back to the field.
    pair: (index, partner) => {
      const message = pairingMessage(nameOf(index), nameOf(partner), pairingMs(pace));
      if (apply((g, t) => startPairing(g, index, partner, t, pace), message, atMother(index))) patchUi({ selected: null });
    },
    // Taking it goes to Seeds with its packet picked and glowing (D155 item 1, D154 c), so the next empty plot tap plants it.
    takeSeedling: () => {
      const seedling = game.clearing?.seedling;
      if (!seedling) return;
      const message = takeSeedlingMessage(seedlingName(...parentNames(game, seedling.parents)));
      if (!apply(takeSeedling, message)) return;
      const index = game.seedlings.length;
      goToPlace(ctx, HOME);
      patchUi({ selected: null, picked: { from: 'seedling', index }, kind: PLANTS[seedling.plant].kind });
      revealLater(`.packet[data-seedling="${index}"]`, 'center', true);
    },
    meetSeedling: () => mark(meetSeedling),
    selectSeedling: (index) => patchUi({ picked: { from: 'seedling', index } }),
  };
}
