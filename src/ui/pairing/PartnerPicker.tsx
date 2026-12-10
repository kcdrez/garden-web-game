import { seedlingKind } from '../../game/hatch';
import type { Mother } from '../../game/mothers';
import type { GameState } from '../../game/state';
import type { Actions, Blocked } from '../actions/types';
import { BlockedButton } from '../common/BlockedButton';
import { DetailsBox } from '../details/DetailsBox';
import { MotherFace } from '../mothers/MotherFace';
import { StateMark } from '../mothers/StateMark';
import { makesText, pickTitle, WAKE_FIRST, wakeFirstText } from './labels';
import { partnerOrder, type PartnerSpot } from './partnerOrder';

type PartnerPickerProps = { s: GameState; index: number; now: number; onPick(partner: number): void; onCancel(): void; onBlocked: Actions['blockedTap'] };

/**
 * `🐝 Pollinate Pip with:` (D151 item 5): one box holds the question and the partners' faces, each with what the two
 * would make; resting partners last, blocked (D147 item 3). Cancel under the box.
 */
export function PartnerPicker({ s, index, now, onPick, onCancel, onBlocked }: PartnerPickerProps) {
  const m = s.mothers![index];
  return (
    <>
      <DetailsBox title={pickTitle(m.name)} role="pair-with">
        <div className="who-rests-grid partners">
          {partnerOrder(s, index, now).map((spot) => (
            <PartnerFace key={spot.index} parent={m} partner={s.mothers![spot.index]} spot={spot} onPick={onPick} onBlocked={onBlocked} />
          ))}
        </div>
      </DetailsBox>
      <button className="wide sub" data-action="cancel-pair" onClick={onCancel}>Cancel</button>
    </>
  );
}

type PartnerFaceProps = { parent: Mother; partner: Mother; spot: PartnerSpot; onPick(partner: number): void; onBlocked: Actions['blockedTap'] };

/** A resting partner's tap: `Wake Moss first` (D144's blocked tap). */
const restingBlock = (partner: Mother, awake: boolean): Blocked | null => (awake ? null : { why: { title: wakeFirstText(partner.name) } });

/** One possible partner: their face, name, and `Makes a hybrid` (or their own kind); resting, 🌙 and `Wake first`. */
const PartnerFace = ({ parent, partner, spot, onPick, onBlocked }: PartnerFaceProps) => (
  <BlockedButton data-action="pair-with" data-mother={spot.index} blocked={restingBlock(partner, spot.awake)} onBlocked={onBlocked}
    onClick={() => onPick(spot.index)}>
    {!spot.awake && <StateMark state="resting" size="inline" />}
    <MotherFace m={partner} />{partner.name}<small>{spot.awake ? makesText(seedlingKind(parent.plant, partner.plant)) : WAKE_FIRST}</small>
  </BlockedButton>
);
