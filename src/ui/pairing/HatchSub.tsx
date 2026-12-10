import type { PlotHatch } from '../../game/seedlings';
import type { GameState } from '../../game/state';
import { HATCH_STAGE_WORD, parentNames } from './labels';
import { ParentsName } from './ParentsName';

type HatchSubProps = { s: GameState; hatch: PlotHatch; stage: 'growing' | 'ready' };

/** A crop grown from a seedling, under its name (hatch spec §6): its parents travel with it, `Pip × Moss · Ready`. */
export const HatchSub = ({ s, hatch, stage }: HatchSubProps) => (
  <><ParentsName names={parentNames(s, hatch.parents)} /> · {HATCH_STAGE_WORD[stage]}</>
);
