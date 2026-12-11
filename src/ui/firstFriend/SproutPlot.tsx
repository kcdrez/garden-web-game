import { DetailsPopover } from '../details/DetailsPopover';
import { CornerPill } from '../garden/CornerMarks';
import { PlantFace } from '../PlantFace';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { sproutTitle } from './labels';
import { SproutDetails } from './SproutDetails';

/** A pair's seedling just sprouted, with no name yet (S2): ✓ Ready, it bobs; one tap opens its first words and the name. */
export function SproutPlot({ s, ui, actions, index, t }: ViewProps & { index: number; t: string }) {
  const plot = s.plots[index]!;
  const open = isSelected(ui, 'plot', index);
  const tile = (
    <button className={`plot ready${open ? ' selected' : ''}${t}`} data-action="plot-details" data-plot={index} data-role="sprout">
      <CornerPill kind="ready" />
      <span className="plot-icon bounce"><PlantFace plant={plot.plant} colour={plot.colour} pattern={plot.pattern} stage="sprout" /></span>
      <span className="plot-label">{sproutTitle(plot.plant)}</span>
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showDetails('plot', index, o)} trigger={tile}>
      <SproutDetails s={s} actions={actions} index={index} />
    </DetailsPopover>
  );
}
