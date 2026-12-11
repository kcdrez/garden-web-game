import { raiseStage, type Raise } from '../../game/raising';
import type { Actions } from '../actions/types';
import { IconText } from '../common/IconText';
import { raiseView } from './labels';

type RaiseStepProps = { raise: Raise; now: number; index: number; actions: Actions };

/**
 * A friend being raised (R2), on the front of their details: the wait for their next step, or the step to tap once it's
 * due (🌿 Leaves; 🌸 Flower, which moves them to the Meadow).
 */
export function RaiseStep({ raise, now, index, actions }: RaiseStepProps) {
  const view = raiseView(raiseStage(raise, now));
  if ('wait' in view) {
    return <div className="details-box" data-role="next-stage"><div className="details-row"><span><IconText text={view.wait} /></span></div></div>;
  }
  const tap = view.tap === 'leaves' ? () => actions.growLeaves(index) : () => actions.graduate(index);
  return (
    <button className="primary friend wide" data-action={`raise-${view.tap}`} data-plot={index} onClick={tap}>
      <span><IconText text={view.label} /></span><small>{view.sub}</small>
    </button>
  );
}
