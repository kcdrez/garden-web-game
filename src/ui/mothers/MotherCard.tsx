import type { MotherState } from '../../game/drinking';
import { giftLabel, giftOdds, oddsPercent } from '../../game/gifts';
import { motherGiftStatus, type Mother } from '../../game/mothers';
import type { Actions } from '../actions/types';
import { GiftChip } from '../gifts/GiftChip';
import { MotherFace } from './MotherFace';
import { RestSwitch } from './RestSwitch';
import { giftTimeText, motherKindText, STATE_TEXT } from './labels';

type MotherCardProps = { m: Mother; index: number; state: MotherState; now: number; actions: Actions; onWake(i: number): void };

/** One mother: face, name, kind, drinking / 😴 napping / 🌙 resting with her switch, and her gift. */
export function MotherCard({ m, index, state, now, actions, onWake }: MotherCardProps) {
  const gift = motherGiftStatus(m, now);
  return (
    <div className={`mother ${state}`} data-role="mother" data-mother={index} data-state={state}>
      <MotherFace m={m} />
      <strong>{m.name}</strong>
      <span className="muted">{motherKindText(m)}</span>
      <span className="mother-state">{STATE_TEXT[state]}</span>
      <RestSwitch m={m} index={index} onWake={onWake} onRest={actions.restMother} />
      <button className="text-link" data-action="collect-mother-gift" data-mother={index} disabled={gift.kind !== 'ripe'}
        onClick={() => actions.collectMotherGift(index)}>
        <GiftChip gift={gift} label={giftLabel(oddsPercent(giftOdds(m)))} paused={state !== 'drinking'} />
      </button>
      {gift.kind === 'ripening' && <span className="muted">{giftTimeText(state, gift)}</span>}
    </div>
  );
}
