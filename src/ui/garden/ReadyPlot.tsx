import { PLANTS, type PlantId } from '../../game/content';
import { DetailsPopover } from '../details/DetailsPopover';
import { PlantFace } from '../PlantFace';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { CornerPill } from './CornerMarks';
import { HelperMark, mintBadge } from './HerbBadges';
import { ReadyDetails } from './ReadyDetails';

/** A ready plot: ✓ Ready, it bobs, and its name tag. One tap: where it goes (its details). */
export function ReadyPlot({ s, now, ui, actions, index, t, plant }: ViewProps & { index: number; t: string; plant: PlantId }) {
  const open = isSelected(ui, 'plot', index);
  const tile = (
    <button className={`plot ready${open ? ' selected' : ''}${t}`} data-action="plot-details" data-plot={index}>
      <CornerPill kind="ready" />
      <HelperMark>{[mintBadge(s, index, plant, now)]}</HelperMark>
      <span className="plot-icon bounce"><PlantFace plant={plant} colour={s.plots[index]?.colour} stage="grown" /></span>
      <span className="plot-label" />
      <span className="plot-line"><span className="tag">{PLANTS[plant].name}</span></span>
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showDetails('plot', index, o)} trigger={tile}>
      <ReadyDetails s={s} now={now} actions={actions} index={index} plant={plant} />
    </DetailsPopover>
  );
}
