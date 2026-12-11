import type { GameState } from '../../game/state';
import { wellMothers } from '../../game/wellMothers';
import { MoreInfo } from '../common/MoreInfo';
import { CupsLine } from './CupsLine';
import { flowLineText, meadowDrinks, nextToWakeText, plantingShareText, upkeepEachText } from './meadowWaterLabels';
import { IconText } from '../common/IconText';

/**
 * The mothers at the well: the cups line and the water they take; "More info" shows the upkeep per
 * mother, the planting share, and who wakes or naps next.
 */
export function WellMothersRow({ s, now }: { s: GameState; now: number }) {
  if (!s.mothers?.length) return null;
  const w = wellMothers(s, now);
  if (!meadowDrinks(w)) return null;
  return (
    <div className="row well-mothers" data-role="well-mothers">
      <span className="stack"><CupsLine w={w} />
        <span className="muted"><IconText text={flowLineText(w)} /></span>
      </span>
      <MoreInfo action="well-mothers-details" role="well-mothers-details">
        <span><IconText text={upkeepEachText(w)} /></span>
        <span><IconText text={plantingShareText(w)} /></span>
        <span>{nextToWakeText(w)}</span>
      </MoreInfo>
    </div>
  );
}
