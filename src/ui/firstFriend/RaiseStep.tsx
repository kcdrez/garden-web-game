import type { Raise } from '../../game/raising';
import { IconText } from '../common/IconText';
import { flowerWaitText } from './labels';

/** A friend being raised in the cradle row (R2, D225), on their card: the wait for their flower (then they bloom, #108). */
export function RaiseStep({ raise, now }: { raise: Raise; now: number }) {
  return (
    <div className="details-box" data-role="next-stage">
      <div className="details-row"><span><IconText text={flowerWaitText(raise.flowerAt - now)} /></span></div>
    </div>
  );
}
