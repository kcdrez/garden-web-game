import type { Clearing as ClearingState } from '../../game/pairing';
import type { ViewProps } from '../viewProps';
import { ClosedSeed } from './ClosedSeed';
import { SeedlingSpot } from './SeedlingSpot';

/**
 * The Meadow's sunny clearing (D81), where test 2's hatch lands: empty (decoration), a pair's closed seed with the
 * time left, or their seedling, which you tap to meet. [PLACEHOLDER: plain look until the artist's hatch spec]
 */
export function Clearing(props: ViewProps) {
  const clearing: ClearingState | null = props.s.clearing;
  return (
    <div className="meadow-clearing" data-role="clearing" data-stage={clearing?.stage ?? 'empty'}>
      {clearing?.stage === 'pairing' && <ClosedSeed s={props.s} pairing={clearing} now={props.now} />}
      {clearing?.stage === 'hatched' && <SeedlingSpot {...props} hatched={clearing} />}
    </div>
  );
}
