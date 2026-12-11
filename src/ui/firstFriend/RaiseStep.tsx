import { raiseStage, type Raise } from '../../game/raising';
import { IconText } from '../common/IconText';
import { raiseView } from './labels';

type RaiseStepProps = { raise: Raise; now: number; onBloom(): void };

/**
 * A friend being raised in the cradle row (R2, D225), on their card: the wait for their next step, or the bloom tap once
 * it's due (🌸 Bloom: they join the Meadow; the leaves come on their own, L1).
 */
export function RaiseStep({ raise, now, onBloom }: RaiseStepProps) {
  const view = raiseView(raiseStage(raise, now));
  if ('wait' in view) {
    return <div className="details-box" data-role="next-stage"><div className="details-row"><span><IconText text={view.wait} /></span></div></div>;
  }
  return (
    <button className="primary friend wide" data-action="bloom" onClick={onBloom}>
      <span><IconText text={view.label} /></span><small>{view.sub}</small>
    </button>
  );
}
