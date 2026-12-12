import { seedlingKind } from '../../game/hatch';
import type { Mother } from '../../game/mothers';
import type { GameState } from '../../game/state';
import type { Actions, Blocked } from '../actions/types';
import { BlockedButton } from '../common/BlockedButton';
import { DetailsBox } from '../details/DetailsBox';
import { MotherFace } from '../mothers/MotherFace';
import { StateMark } from '../mothers/StateMark';
import { makesText, pickTitle, WAKE_FIRST, wakeFirstText, withABeeText } from './labels';
import { pairLookalike } from '../../game/lookalike';
import { pairOutcomeText, podLineWithLookalike } from './podLabels';
import { LOOKS_WORDS } from '../../mode';
import { countsForGift } from '../firstFriend/labels';
import { PickBee } from './PickBee';
import { partnerOrder, type PartnerSpot } from './partnerOrder';

type PartnerPickerProps = {
  s: GameState; index: number; now: number; title?: string; bee: number; onBee(bee: number): void;
  onPick(partner: number): void; onCancel(): void; onBlocked: Actions['blockedTap'];
};

/**
 * `🐝 Pollinate Pip with:` (D151 item 5): one box holds the question and the partners' faces, each with what the two
 * would make (`title`: another question, a bloom's "Who should Plum visit?"); partners a bee is with next (D212), then
 * resting partners last, both blocked (D147 item 3). Cancel under the box.
 */
export function PartnerPicker({ s, index, now, title, bee, onBee, onPick, onCancel, onBlocked }: PartnerPickerProps) {
  const m = s.mothers![index];
  return (
    <>
      <DetailsBox title={title ?? pickTitle(m.name)} role="pair-with">
        <PickBee s={s} now={now} bee={bee} onPick={onBee} />
        <div className="who-rests-grid partners">
          {partnerOrder(s, index, now).map((spot) => (
            <PartnerFace key={spot.index} s={s} parent={m} partner={s.mothers![spot.index]} spot={spot} gift={countsForGift(s, index, spot.index)}
              onPick={onPick} onBlocked={onBlocked} />
          ))}
        </div>
      </DetailsBox>
      <button className="wide sub" data-action="cancel-pair" onClick={onCancel}>Cancel</button>
    </>
  );
}

type PartnerFaceProps = {
  s: GameState; parent: Mother; partner: Mother; spot: PartnerSpot; gift: string | null; onPick(partner: number): void; onBlocked: Actions['blockedTap'];
};

/** A busy or resting partner's tap: `with a bee, 40s` (D212) or `Wake Moss first` (D144's blocked tap); else null. */
function partnerBlock(partner: Mother, spot: PartnerSpot): Blocked | null {
  if (spot.busyMs !== null) return { why: { title: withABeeText(spot.busyMs) } };
  return spot.awake ? null : { why: { title: wakeFirstText(partner.name) } };
}

/**
 * The line under a partner's name: `with a bee, 40s`, `Wake first`, the pod's four seeds in the Looks slice's builds
 * (D221: `Spotted · Carries spots · Carries spots · Plain`; D231: `Plain, looks like Thimble`), or `Makes a hybrid`
 * (or their own kind).
 */
function partnerNote(s: GameState, parent: Mother, partner: Mother, spot: PartnerSpot): string {
  if (spot.busyMs !== null) return withABeeText(spot.busyMs);
  if (!spot.awake) return WAKE_FIRST;
  const pod = LOOKS_WORDS ? pairOutcomeText(parent, partner) : null;
  if (!pod) return makesText(seedlingKind(parent.plant, partner.plant));
  return podLineWithLookalike(pod, pairLookalike(s, parent, partner));
}

/** One possible partner: their face, name and note, and `Counts for Old Linden's gift` (D243); resting, 🌙 too; busy or resting, blocked. */
const PartnerFace = ({ s, parent, partner, spot, gift, onPick, onBlocked }: PartnerFaceProps) => (
  <BlockedButton data-action="pair-with" data-mother={spot.index} data-busy={spot.busyMs !== null || undefined} blocked={partnerBlock(partner, spot)}
    onBlocked={onBlocked} onClick={() => onPick(spot.index)}>
    {!spot.awake && <StateMark state="resting" size="inline" />}
    <MotherFace m={partner} />{partner.name}<small>{partnerNote(s, parent, partner, spot)}</small>
    {gift && <small data-role="counts-for-gift">{gift}</small>}
  </BlockedButton>
);
