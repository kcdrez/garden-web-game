import { gameNow } from '../../clock';
import { callBeeBack } from '../../game/callBeeBack';
import { nextPairingMs, startPairing } from '../../game/pairing';
import { NURSERY } from '../../mode';
import { chosenBee, pairingsToNextBee } from '../../game/bees';
import { beeFolk } from '../../game/beeKnack';
import { spotAt } from '../../game/nursery';
import { meetSeedling, takeSeedling } from '../../game/seedlings';
import type { GameState } from '../../game/state';
import { tabOf } from '../../game/seedTabs';
import { revealLater } from '../common/reveal';
import { beeOffText } from '../pairing/beeLabels';
import { beeBackMessage, pairingMessage, parentNames, seedlingName, takeSeedlingMessage, withNewBee } from '../pairing/labels';
import { HOME } from '../panels/tabs';
import { atMother } from '../toastPlacement';
import { goToPlace } from './panelActions';
import type { ActionContext, PairingActions } from './types';

/** Test 2: pairing two rooted plants, and the seedlings in the nursery spots (plan Step 8 refresh; D183). */
export function pairingActions(ctx: ActionContext): PairingActions {
  const { game, pace, apply, mark, patchUi } = ctx;
  const nameOf = (index: number) => game.mothers?.[index]?.name ?? '';
  return {
    // Acts at once with Undo (D74), no confirm; the details close back to the field.
    pair: (index, partner, bee) => {
      const folk = beeFolk(chosenBee(game, gameNow(), NURSERY, bee) ?? 0, NURSERY);
      const pairs = pairingMessage(nameOf(index), nameOf(partner), nextPairingMs(game, gameNow(), pace, NURSERY, bee));
      const said = folk ? `${beeOffText(folk.name)} · ${pairs}` : pairs;
      const message = pairingsToNextBee(game, NURSERY, gameNow()) === 1 ? withNewBee(said) : said;
      const pair = (g: GameState, t: number) => startPairing(g, index, partner, t, pace, Math.random, NURSERY, bee);
      if (apply(pair, message, atMother(index))) patchUi({ selected: null });
    },
    // Taking it goes to Seeds with its packet picked and glowing (D155 item 1, D154 c), so the next empty plot tap plants it.
    takeSeedling: (spot, pick) => {
      const seedling = spotAt(game, spot).clearing?.seedling;
      if (!seedling) return;
      const message = takeSeedlingMessage(seedlingName(...parentNames(game, seedling.parents)));
      if (!apply((g, t) => takeSeedling(g, t, spot, pick), message)) return;
      const index = game.seedlings.length;
      goToPlace(ctx, HOME);
      patchUi({ selected: null, picked: { from: 'seedling', index }, kind: tabOf(seedling.plant) });
      revealLater(`.packet[data-seedling="${index}"]`, 'center', true);
    },
    // Like starting one: at once with Undo, no confirm (D213); the details close back to the field.
    callBeeBack: (spot) => {
      const parents = spotAt(game, spot).clearing?.seedling.parents;
      if (!parents) return;
      const message = beeBackMessage(...parentNames(game, parents));
      if (apply((g, t) => callBeeBack(g, spot, t), message, atMother(parents[0]))) patchUi({ selected: null });
    },
    meetSeedling: (spot) => mark((g) => meetSeedling(g, spot)),
    selectSeedling: (index) => patchUi({ picked: { from: 'seedling', index } }),
  };
}
