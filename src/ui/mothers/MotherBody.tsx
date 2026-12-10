import type { MotherState } from '../../game/drinking';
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
import { STATE_EMOJI, STATE_NOTE } from './labels';

type MotherBodyProps = {
  s: GameState; m: Mother; index: number; state: MotherState; now: number; actions: Actions;
  /** Waking her is possible (a napping mother shows 💧 Wake her now). */
  canWake: boolean;
  onWake(): void;
};

/** A mother's details: her Drink | Rest switch, what napping or resting means, her gift, Wake, More info. */
export function MotherBody({ s, m, index, state, now, actions, canWake, onWake }: MotherBodyProps) {
  const pausedBy = state === 'drinking' ? undefined : state;
  return (
    <>
      <RestSwitch m={m} index={index} onDrink={onWake} onRest={actions.restMother} />
      {pausedBy && <StateNote state={pausedBy} actions={actions} />}
      <GiftBox gift={motherGiftStatus(s, m, now)} name={m.name} label={giftLabel(oddsPercent(giftOdds(m)))} pausedBy={pausedBy}
        onCollect={() => actions.collectMotherGift(index)} data={{ 'data-action': 'collect-mother-gift', 'data-mother': index }}
        instead={<LineSeedsButton m={m} index={index} onTake={actions.takeLineSeeds} />} />
      {state === 'napping' && canWake && (
        <button className="primary wide" data-action="wake-now" data-mother={index} onClick={onWake}>
          💧 Wake {m.name} now<small>someone else rests instead</small>
        </button>
      )}
      <MoreInfo action="mother-details" role="gift-details"><GiftDetailsView d={giftDetails(m)} /></MoreInfo>
    </>
  );
}

/** What napping or resting means, with its link (napping: the Well). */
const StateNote = ({ state, actions }: { state: keyof typeof STATE_NOTE; actions: Actions }) => (
  <p className="details-note" data-role="mother-state">{STATE_EMOJI[state]} <LinkedLine text={STATE_NOTE[state]} actions={actions} /></p>
);
