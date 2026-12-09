import type { MouseEvent } from 'react';
import type { PlantId } from '../../game/content';
import { canTake, oneTapUse } from '../../game/harvestChoices';
import { DetailsPopover } from '../details/DetailsPopover';
import { PlantFace } from '../PlantFace';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { CornerPill } from './CornerMarks';
import { HelperMark, mintBadge } from './HerbBadges';
import { ReadyDetails } from './ReadyDetails';
import { ReadyTag } from './ReadyTag';

/**
 * A ready plot: ✓ Ready, it bobs, and a tag. With one place to go (or a "Harvest to" pick it can
 * take) one tap harvests it and the tag shows the gain; otherwise a tap opens its choices.
 * A plot the pick can't take is "skipped" (never re-routed); a tap opens its choices.
 */
export function ReadyPlot({ s, now, ui, actions, index, t, plant }: ViewProps & { index: number; t: string; plant: PlantId }) {
  const open = isSelected(ui, 'plot', index);
  const quick = oneTapUse(s, index, now, ui.harvestTo);
  const skipped = !!ui.harvestTo && !canTake(s, index, ui.harvestTo, now);
  const onTap = (e: MouseEvent) => {
    if (!quick) return;
    e.preventDefault(); // keeps the popover shut
    actions.harvest(index, quick);
  };
  const tile = (
    <button className={`plot ready${skipped ? ' skipped' : ''}${open ? ' selected' : ''}${t}`} data-action="plot-details"
      data-plot={index} data-tap={quick ?? 'ask'} onClick={onTap}>
      <CornerPill kind="ready" />
      <HelperMark>{[mintBadge(s, index, plant, now)]}</HelperMark>
      <span className="plot-icon bounce"><PlantFace plant={plant} colour={s.plots[index]?.colour} stage="grown" /></span>
      <span className="plot-label" />
      <span className="plot-line"><ReadyTag s={s} now={now} index={index} plant={plant} quick={quick} skippedFor={skipped ? ui.harvestTo : null} /></span>
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showDetails('plot', index, o)} trigger={tile}>
      <ReadyDetails s={s} now={now} actions={actions} index={index} plant={plant} />
    </DetailsPopover>
  );
}
