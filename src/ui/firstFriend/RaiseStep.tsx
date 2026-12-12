import type { StageNow } from '../../game/stages';
import { stageRowText } from '../cradle/labels';
import { IconText } from '../common/IconText';

/** A friend being raised in the cradle row (R2, D225), on their card: their stage and the wait for the next (D263). */
export function RaiseStep({ stage }: { stage: StageNow }) {
  return (
    <div className="details-box" data-role="next-stage">
      <div className="details-row"><span><IconText text={stageRowText(stage)} /></span></div>
    </div>
  );
}
