import type { BPlusPace } from '../../game/content';
import { upkeepOf, type MotherState } from '../../game/drinking';
import { giftDetails, giftLabel, giftOdds, oddsPercent } from '../../game/gifts';
import { motherGiftStatus, type Mother } from '../../game/mothers';
import type { GameState } from '../../game/state';
import { wellMothers } from '../../game/wellMothers';
import type { Actions } from '../actions/types';
import type { LinkedText } from '../common/links';
import { LinkedLine } from '../common/LinkedLine';
import { MoreInfo } from '../common/MoreInfo';
import { GiftDetailsView } from '../friends/GiftDetailsView';
import { GiftBox } from '../gifts/GiftBox';
import { giftIcons } from '../gifts/labels';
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

/** A rooted plant's details: their Awake | Resting switch, the state box (napping, pollinating), their gift, Wake, 🐝 Pollinate (awake only), More info. */
export function MotherBody({ s, m, index, state, now, pace, actions, canWake, onWake, pairing, onPair }: MotherBodyProps) {
  const pausedBy = giftPause(state, !!pairing);
  const note = rootedStateNote(state, wellMothers(s, now).seats, pairing);
  const percent = oddsPercent(giftOdds(m));
  return (
    <>
      <RestSwitch m={m} index={index} onWake={onWake} onRest={actions.restMother} onBlocked={actions.blockedTap} upkeep={upkeepOf(m)}
        pairingLeftMs={pairing?.remainingMs ?? null} />
      {note && <StateNote state={state} text={note} actions={actions} />}
      <GiftBox gift={motherGiftStatus(s, m, now)} name={m.name} label={giftIcons(percent)} spoken={giftLabel(percent)} pausedBy={pausedBy}
        onCollect={() => actions.collectMotherGift(index)} data={{ 'data-action': 'collect-mother-gift', 'data-mother': index }}
        instead={<LineSeedsButton s={s} m={m} index={index} now={now} actions={actions} />} />
      {state === 'napping' && canWake && (
        <button className="primary wide" data-action="wake-now" data-mother={index} onClick={onWake}>
          {STATE_EMOJI.drinking} Wake {m.name} now<small>Someone else rests instead</small>
        </button>
      )}
      {state === 'drinking' && <PairButton s={s} index={index} now={now} pace={pace} onPair={onPair} onBlocked={actions.blockedTap} />}
      <MoreInfo action="mother-details" role="gift-details"><GiftDetailsView d={giftDetails(s, m)} /></MoreInfo>
    </>
  );
}

/** Their state box (D114): napping, with its link to the Well, or a bee at work. */
const StateNote = ({ state, text, actions }: { state: MotherState; text: LinkedText; actions: Actions }) => (
  <p className="details-note state-note" data-role="mother-state"><StateMark state={state} size="inline" /><LinkedLine text={text} actions={actions} /></p>
);
