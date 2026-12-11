import { seedlingKind } from '../../game/hatch';
import type { Mother } from '../../game/mothers';
import type { GameState } from '../../game/state';
import type { Actions, Blocked } from '../actions/types';
import { BlockedButton } from '../common/BlockedButton';
import { DetailsBox } from '../details/DetailsBox';
import { MotherFace } from '../mothers/MotherFace';
import { StateMark } from '../mothers/StateMark';
import { makesText, pickTitle, somethingNewText, WAKE_FIRST, wakeFirstText, withABeeText } from './labels';
import { sharedPattern } from './sharedPattern';
import { LOOKS_WORDS } from '../../mode';
import { partnerOrder, type PartnerSpot } from './partnerOrder';

type PartnerPickerProps = { s: GameState; index: number; now: number; onPick(partner: number): void; onCancel(): void; onBlocked: Actions['blockedTap'] };

/**
 * `🐝 Pollinate Pip with:` (D151 item 5): one box holds the question and the partners' faces, each with what the two
 * would make; partners a bee is with next (D212), then resting partners last, both blocked (D147 item 3). Cancel under the box.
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

/** A busy or resting partner's tap: `with a bee, 40s` (D212) or `Wake Moss first` (D144's blocked tap); else null. */
function partnerBlock(partner: Mother, spot: PartnerSpot): Blocked | null {
  if (spot.busyMs !== null) return { why: { title: withABeeText(spot.busyMs) } };
  return spot.awake ? null : { why: { title: wakeFirstText(partner.name) } };
}

/**
 * The line under a partner's name: `with a bee, 40s`, `Wake first`, `Something new, not spots` for a shared pattern
 * (B2-1, the Looks slice's builds), or `Makes a hybrid` (or their own kind).
 */
function partnerNote(parent: Mother, partner: Mother, spot: PartnerSpot): string {
  if (spot.busyMs !== null) return withABeeText(spot.busyMs);
  if (!spot.awake) return WAKE_FIRST;
  const shared = LOOKS_WORDS ? sharedPattern(parent, partner) : null;
  return shared ? somethingNewText(shared) : makesText(seedlingKind(parent.plant, partner.plant));
}

/** One possible partner: their face, name and note; resting, 🌙 too; busy or resting, blocked. */
const PartnerFace = ({ parent, partner, spot, onPick, onBlocked }: PartnerFaceProps) => (
  <BlockedButton data-action="pair-with" data-mother={spot.index} data-busy={spot.busyMs !== null || undefined} blocked={partnerBlock(partner, spot)}
    onBlocked={onBlocked} onClick={() => onPick(spot.index)}>
    {!spot.awake && <StateMark state="resting" size="inline" />}
    <MotherFace m={partner} />{partner.name}<small>{partnerNote(parent, partner, spot)}</small>
  </BlockedButton>
);
