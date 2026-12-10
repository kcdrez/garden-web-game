import type { MouseEvent } from 'react';
import type { PlantId } from '../../game/content';
import { oneTapUse } from '../../game/harvestChoices';
import { DetailsPopover } from '../details/DetailsPopover';
import { PlantFace } from '../PlantFace';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { CornerPill } from './CornerMarks';
import { HelperMark, mintBadge } from './HerbBadges';
import { ReadyDetails } from './ReadyDetails';
import { ReadyTag } from './ReadyTag';

/**
 * A ready plot: ✓ Ready, it bobs, and a tag. With one place to go, one tap harvests it and the tag
 * shows the gain; with more choices (or Let it stay), a tap opens them. Same anatomy as an empty
 * plot (#57/#59): the plant, then the tag in the same slot.
 */
export function ReadyPlot({ s, now, ui, actions, index, t, plant }: ViewProps & { index: number; t: string; plant: PlantId }) {
  const open = isSelected(ui, 'plot', index);
  const quick = oneTapUse(s, index, now);
  const onTap = (e: MouseEvent) => {
    if (!quick) return;
    e.preventDefault(); // keeps the popover shut
    actions.harvest(index, quick);
  };
  const tile = (
    <button className={`plot ready${open ? ' selected' : ''}${t}`} data-action="plot-details"
      data-plot={index} data-tap={quick ?? 'ask'} onClick={onTap}>
      <CornerPill kind="ready" />
      <HelperMark>{[mintBadge(s, index, plant, now)]}</HelperMark>
      <span className="plot-icon bounce"><PlantFace plant={plant} colour={s.plots[index]?.colour} stage="grown" /></span>
      <ReadyTag s={s} now={now} index={index} plant={plant} quick={quick} />
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showDetails('plot', index, o)} trigger={tile}>
      <ReadyDetails s={s} now={now} actions={actions} index={index} plant={plant} />
    </DetailsPopover>
  );
}
