import type { PlantDef } from '../../game/content';
import { LeadIcon } from '../common/LeadIcon';
import { NewMark } from '../common/NewMark';
import { KeepMark } from './KeepMark';
import { keepLabel, KEEP_SUBLINE } from './labels';

type LetItStayButtonProps = { index: number; def: PlantDef; fresh: boolean; onStay(): void };

/**
 * Keep this radish (rose, W1): keep this ready plant instead of harvesting it (next: name them); `fresh`: marked "New".
 * The keep heart on its disc in the leading slot (D151 items 1a and 3).
 */
export const LetItStayButton = ({ index, def, fresh, onStay }: LetItStayButtonProps) => (
  <button className="primary friend wide lead" data-action="let-it-stay" data-plot={index} onClick={onStay}>
    {fresh && <NewMark />}
    <LeadIcon><KeepMark size="disc" /></LeadIcon>
    <span>{keepLabel(def)}</span><small>{KEEP_SUBLINE}</small>
  </button>
);
