import type { GameState } from '../../game/state';
import { wellMothers } from '../../game/wellMothers';
import { MoreInfo } from '../common/MoreInfo';
import { CupsLine } from './CupsLine';
import { nextToWakeText, plantingShareText, upkeepEachText } from './labels';
import { IconText } from '../common/IconText';

/**
 * The mothers at the well: the cups line and the water they take; "More info" shows the upkeep per
 * mother, the planting share, and who wakes or naps next.
 */
export function WellMothersRow({ s, now }: { s: GameState; now: number }) {
  if (!s.mothers?.length) return null;
  const w = wellMothers(s, now);
  return (
    <div className="row well-mothers" data-role="well-mothers">
      <span className="stack"><CupsLine w={w} />
        <span className="muted">−{w.upkeepAll} <span className="ic">💧</span>/hr from the flow</span>
      </span>
      <MoreInfo action="well-mothers-details" role="well-mothers-details">
        <span><IconText text={upkeepEachText(w)} /></span>
        <span><IconText text={plantingShareText(w)} /></span>
        <span>{nextToWakeText(w)}</span>
      </MoreInfo>
    </div>
  );
}
