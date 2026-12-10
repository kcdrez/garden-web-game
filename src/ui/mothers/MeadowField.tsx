import type { MotherState } from '../../game/drinking';
import type { ViewProps } from '../viewProps';
import { MotherSpot } from './MotherSpot';

/**
 * The Meadow (D81, B lively): one fenced field. Sky band with hill and fence, a strip of dot flowers,
 * the clearing (test 2's hatch lands there; decoration for now), the spots, a flower verge. Only the
 * spots are seen by screen readers; everything else is a still picture.
 */
export function MeadowField({ states, ...props }: ViewProps & { states: MotherState[] }) {
  return (
    <div className="meadow-field" data-role="meadow-field">
      <div className="meadow-sky" aria-hidden="true"><span className="meadow-fence" /><span className="dot-flowers" /></div>
      <div className="meadow-clearing" aria-hidden="true" />
      <div className="meadow-spots">
        {states.map((state, i) => <MotherSpot key={i} {...props} index={i} state={state} />)}
      </div>
      <div className="meadow-verge" aria-hidden="true"><span className="dot-flowers" /></div>
    </div>
  );
}
