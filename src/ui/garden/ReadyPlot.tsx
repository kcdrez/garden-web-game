import type { MouseEvent } from 'react';
import type { PlantId } from '../../game/content';
import { showsKeepHeart } from '../../game/friends';
import { oneTapUse } from '../../game/harvestChoices';
import { DetailsPopover } from '../details/DetailsPopover';
import { PlantFace } from '../PlantFace';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { CornerPill } from './CornerMarks';
import { HelperMark, mintBadge } from './HerbBadges';
import { ReadyDetails } from './ReadyDetails';
import { KeepMark } from './KeepMark';
import { BEE_RESTING, CAN_BE_KEPT } from './labels';
import { ReadyTag } from './ReadyTag';
import { RestingBee } from './RestingBee';
import type { BeeState } from './useBee';
import { HIDDEN_USES } from '../../mode';

/**
 * A ready plot: ✓ Ready, it bobs, and a tag. With one place to go, one tap harvests it and the tag
 * shows the gain; with more choices (or Let it stay), a tap opens them. Same anatomy as an empty
 * plot (#57/#59): the plant, then the tag in the same slot. The first bloom carries the resting bee (D65). While keeping
 * is new, a keepable one wears the keep heart top-left (D151 item 1b).
 */
type ReadyPlotProps = ViewProps & { index: number; t: string; plant: PlantId; bee: BeeState; onBeeLeft(): void };

export function ReadyPlot({ s, now, ui, actions, index, t, plant, bee, onBeeLeft }: ReadyPlotProps) {
  const open = isSelected(ui, 'plot', index);
  const quick = oneTapUse(s, index, now, HIDDEN_USES);
  const keepHeart = showsKeepHeart(s, index, now);
  const onTap = (e: MouseEvent) => {
    if (!quick) return;
    e.preventDefault(); // keeps the popover shut
    actions.harvest(index, quick);
  };
  const tile = (
    <button className={`plot ready${open ? ' selected' : ''}${t}`} data-action="plot-details"
      data-plot={index} data-tap={quick ?? 'ask'} onClick={onTap}>
      <CornerPill kind="ready" />
      {keepHeart && <KeepMark size="corner" />}
      <HelperMark>{[mintBadge(s, index, plant, now)]}</HelperMark>
      <span className="plot-icon bounce">
        <PlantFace plant={plant} colour={s.plots[index]?.colour} pattern={s.plots[index]?.pattern} stage="grown" />
        {bee && <RestingBee bee={bee} onLeft={onBeeLeft} />}
      </span>
      <ReadyTag s={s} now={now} index={index} plant={plant} quick={quick} />
      {keepHeart && <span className="sr-only">{CAN_BE_KEPT}</span>}
      {bee && bee !== 'leaving' && <span className="sr-only">{BEE_RESTING}</span>}
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showDetails('plot', index, o)} trigger={tile}>
      <ReadyDetails s={s} now={now} actions={actions} index={index} plant={plant} />
    </DetailsPopover>
  );
}
