import { upkeepOf, type MotherState } from '../../game/drinking';
import { giftDetails, giftLabel, giftOdds, oddsPercent } from '../../game/gifts';
import { motherGiftStatus, type Mother } from '../../game/mothers';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { LinkedLine } from '../common/LinkedLine';
import { MoreInfo } from '../common/MoreInfo';
import { GiftDetailsView } from '../friends/GiftDetailsView';
import { GiftBox } from '../gifts/GiftBox';
import { LineSeedsButton } from './LineSeedsButton';
import { RestSwitch } from './RestSwitch';
import { stateNote } from './labels';
import { StateMark } from './StateMark';
import { STATE_EMOJI } from './stateWords';

type MotherBodyProps = {
  s: GameState; m: Mother; index: number; state: MotherState; now: number; actions: Actions;
  /** Waking her is possible (a napping mother shows ☀️ Wake her now). */
  canWake: boolean;
  onWake(): void;
};

/** A mother's details: her Wake | Rest switch, what her state means, her gift, Wake, More info. */
export function MotherBody({ s, m, index, state, now, actions, canWake, onWake }: MotherBodyProps) {
  const pausedBy = state === 'drinking' ? undefined : state;
  return (
    <>
      <RestSwitch m={m} index={index} onWake={onWake} onRest={actions.restMother} />
      <StateNote state={state} upkeep={upkeepOf(m)} actions={actions} />
      <GiftBox gift={motherGiftStatus(s, m, now)} name={m.name} label={giftLabel(oddsPercent(giftOdds(m)))} pausedBy={pausedBy}
        onCollect={() => actions.collectMotherGift(index)} data={{ 'data-action': 'collect-mother-gift', 'data-mother': index }}
        instead={<LineSeedsButton s={s} m={m} index={index} now={now} onTake={actions.takeLineSeeds} />} />
      {state === 'napping' && canWake && (
        <button className="primary wide" data-action="wake-now" data-mother={index} onClick={onWake}>
          {STATE_EMOJI.drinking} Wake {m.name} now<small>Someone else rests instead</small>
        </button>
      )}
      <MoreInfo action="mother-details" role="gift-details"><GiftDetailsView d={giftDetails(s, m)} /></MoreInfo>
    </>
  );
}

/** What her state means, with its link (napping: the Well). Held at two lines so Wake ↔ Rest never moves the gift (D73). */
const StateNote = ({ state, upkeep, actions }: { state: MotherState; upkeep: number; actions: Actions }) => (
  <p className="details-note state-note" data-role="mother-state"><StateMark state={state} size="inline" /><LinkedLine text={stateNote(state, upkeep)} actions={actions} /></p>
);
