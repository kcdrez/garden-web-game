import { seedlingKind } from '../../game/hatch';
import type { Mother } from '../../game/mothers';
import { DetailsBox } from '../details/DetailsBox';
import type { GameState } from '../../game/state';
import { MotherFace } from '../mothers/MotherFace';
import { makesText, pickTitle } from './labels';
import { partnerOrder } from './partnerOrder';

type PartnerPickerProps = { s: GameState; index: number; now: number; onPick(partner: number): void; onCancel(): void };

/** `Pollinate Pip with:` (the Who rests instead? pattern): a grid of awake partners' faces and what the two would make. */
export function PartnerPicker({ s, index, now, onPick, onCancel }: PartnerPickerProps) {
  const m = s.mothers![index];
  return (
    <>
      <DetailsBox title={pickTitle(m.name)} tone="friend" role="pair-with" />
      <div className="who-rests-grid partners">
        {partnerOrder(s, index, now).map((i) => <PartnerFace key={i} parent={m} partner={s.mothers![i]} index={i} onPick={onPick} />)}
      </div>
      <button className="wide sub" data-action="cancel-pair" onClick={onCancel}>Cancel</button>
    </>
  );
}

type PartnerFaceProps = { parent: Mother; partner: Mother; index: number; onPick(partner: number): void };

/** One possible partner: their face, name, and `Makes a hybrid` (or their own kind). */
const PartnerFace = ({ parent, partner, index, onPick }: PartnerFaceProps) => (
  <button data-action="pair-with" data-mother={index} onClick={() => onPick(index)}>
    <MotherFace m={partner} />{partner.name}<small>{makesText(seedlingKind(parent.plant, partner.plant))}</small>
  </button>
);
