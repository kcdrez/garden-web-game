import type { BPlusPace } from '../../game/content';
import { upkeepOf, type MotherState } from '../../game/drinking';
import { giftDetails, giftLabel, giftOdds, oddsPercent } from '../../game/gifts';
import { motherGiftStatus, type Mother } from '../../game/mothers';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import type { LinkedText } from '../common/links';
import { LinkedLine } from '../common/LinkedLine';
import { MoreInfo } from '../common/MoreInfo';
import { GiftDetailsView } from '../friends/GiftDetailsView';
import { GiftBox } from '../gifts/GiftBox';
import { PairButton } from '../pairing/PairButton';
import { LineSeedsButton } from './LineSeedsButton';
import { RestSwitch } from './RestSwitch';
import type { PairingView } from '../pairing/pairingView';
import { giftPause, rootedStateNote } from './labels';
import { StateMark } from './StateMark';
import { STATE_EMOJI } from './stateWords';

type MotherBodyProps = {
  s: GameState; m: Mother; index: number; state: MotherState; now: number; pace: BPlusPace; actions: Actions;
  /** Waking her is possible (a napping mother shows ☀️ Wake her now). */
  canWake: boolean;
  onWake(): void;
  /** While a bee pollinates them (test 2): both names and the time left; else null. */
  pairing: PairingView | null;
  /** 🐝 Pollinate was tapped: the details show who with. */
  onPair(): void;
};

/** A mother's details: her Wake | Rest switch, what her state means, her gift, Wake, 🐝 Pollinate (awake only), More info. */
export function MotherBody({ s, m, index, state, now, pace, actions, canWake, onWake, pairing, onPair }: MotherBodyProps) {
  const pausedBy = giftPause(state, !!pairing);
  return (
    <>
      <RestSwitch m={m} index={index} onWake={onWake} onRest={actions.restMother} pairingLeftMs={pairing?.remainingMs ?? null} />
      <StateNote state={state} text={rootedStateNote(state, upkeepOf(m), pairing)} actions={actions} />
      <GiftBox gift={motherGiftStatus(s, m, now)} name={m.name} label={giftLabel(oddsPercent(giftOdds(m)))} pausedBy={pausedBy}
        onCollect={() => actions.collectMotherGift(index)} data={{ 'data-action': 'collect-mother-gift', 'data-mother': index }}
        instead={<LineSeedsButton s={s} m={m} index={index} now={now} onTake={actions.takeLineSeeds} />} />
      {state === 'napping' && canWake && (
        <button className="primary wide" data-action="wake-now" data-mother={index} onClick={onWake}>
          {STATE_EMOJI.drinking} Wake {m.name} now<small>Someone else rests instead</small>
        </button>
      )}
      {state === 'drinking' && <PairButton s={s} index={index} now={now} pace={pace} onPair={onPair} />}
      <MoreInfo action="mother-details" role="gift-details"><GiftDetailsView d={giftDetails(s, m)} /></MoreInfo>
    </>
  );
}

/** What her state means, with its link (napping: the Well). Held at two lines so Wake ↔ Rest never moves the gift (D73). */
const StateNote = ({ state, text, actions }: { state: MotherState; text: LinkedText; actions: Actions }) => (
  <p className="details-note state-note" data-role="mother-state"><StateMark state={state} size="inline" /><LinkedLine text={text} actions={actions} /></p>
);
