import type { PlantDef } from '../../game/content';
import { NewMark } from '../common/NewMark';
import { keepLabel, KEEP_SUBLINE } from './labels';

type LetItStayButtonProps = { index: number; def: PlantDef; fresh: boolean; onStay(): void };

/** 💛 Keep this radish (rose, W1): keep this ready plant instead of harvesting it (next: name them); `fresh`: marked "New". */
export const LetItStayButton = ({ index, def, fresh, onStay }: LetItStayButtonProps) => (
  <button className="primary friend wide icon-row" data-action="let-it-stay" data-plot={index} onClick={onStay}>
    {fresh && <NewMark />}
    <span className="ic" aria-hidden="true">💛</span>
    <span>{keepLabel(def)}<small>{KEEP_SUBLINE}</small></span>
  </button>
);
