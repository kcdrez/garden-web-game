import { seedlingKind } from '../../game/hatch';
import type { Mother } from '../../game/mothers';
import { pairPartners } from '../../game/pairing';
import type { GameState } from '../../game/state';
import { DetailsBox } from '../details/DetailsBox';
import { MotherFace } from '../mothers/MotherFace';
import { cancelPairText, makesText, pickTitle } from './labels';

type PartnerPickerProps = { s: GameState; index: number; now: number; onPick(partner: number): void; onCancel(): void };

/** `Pair Pip with` (the Who rests instead? pattern): one row per awake partner, what the two would make. A tap pairs them. */
export function PartnerPicker({ s, index, now, onPick, onCancel }: PartnerPickerProps) {
  const m = s.mothers![index];
  return (
    <>
      <DetailsBox title={pickTitle(m.name)} tone="friend" role="pair-with">
        <div className="partner-list">
          {pairPartners(s, index, now).map((i) => <PartnerRow key={i} parent={m} partner={s.mothers![i]} index={i} onPick={onPick} />)}
        </div>
      </DetailsBox>
      <button className="wide sub" data-action="cancel-pair" onClick={onCancel}>Cancel<small>{cancelPairText(m.name)}</small></button>
    </>
  );
}

type PartnerRowProps = { parent: Mother; partner: Mother; index: number; onPick(partner: number): void };

/** One possible partner: their face, name, and `Makes a hybrid` (or their own kind). */
const PartnerRow = ({ parent, partner, index, onPick }: PartnerRowProps) => (
  <button className="partner-row" data-action="pair-with" data-mother={index} onClick={() => onPick(index)}>
    <MotherFace m={partner} />
    <span className="partner-words">{partner.name}<small>{makesText(seedlingKind(parent.plant, partner.plant))}</small></span>
  </button>
);
