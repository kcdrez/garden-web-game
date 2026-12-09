import type { GameState } from '../../game/state';
import { wellMothers } from '../../game/wellMothers';
import { MoreInfo } from '../common/MoreInfo';
import { CupsLine } from './CupsLine';
import { nextToDrinkText, plantingShareText } from './labels';

/**
 * The mothers at the well: the cups line and the water they take; "More info" shows the upkeep per
 * mother, the planting share, and who drinks or naps next.
 */
export function WellMothersRow({ s, now }: { s: GameState; now: number }) {
  if (!s.mothers?.length) return null;
  const w = wellMothers(s, now);
  return (
    <div className="row well-mothers" data-role="well-mothers">
      <span className="stack"><CupsLine w={w} />
        <span className="muted">−{w.upkeepAll} 💧/hr from the flow</span>
      </span>
      <MoreInfo action="well-mothers-details" role="well-mothers-details">
        <span>Each drinking mother: {w.upkeepEach} 💧/hr. Napping and resting cost nothing.</span>
        <span>{plantingShareText(w)}</span>
        <span>{nextToDrinkText(w)}</span>
      </MoreInfo>
    </div>
  );
}
