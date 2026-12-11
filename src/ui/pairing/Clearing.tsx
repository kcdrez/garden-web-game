import { isNewSpot, spotAt } from '../../game/nursery';
import { NURSERY, WRAPPED_SEEDS } from '../../mode';
import type { ViewProps } from '../viewProps';
import { BusyClearing } from './BusyClearing';
import { clearingView } from './clearingView';
import { FreeSpot } from './FreeSpot';

type ClearingProps = ViewProps & { spot: number; many: boolean; arriving: boolean };

/**
 * One nursery spot, the Meadow's sunny clearing (D81, D183): while a bee pollinates two plants, or their seedling waits
 * to be taken, the busy clearing (test 2, hatch spec §2–3). Empty: a `Free` spot among many (Looks slice spec §5), or
 * the one clearing's decoration (two dot flowers).
 */
export function Clearing({ spot, many, arriving, ...props }: ClearingProps) {
  const { clearing } = spotAt(props.s, spot);
  if (clearing) return <BusyClearing {...props} view={clearingView(props.s, spot, clearing, props.now, WRAPPED_SEEDS)} />;
  if (many) return <FreeSpot spot={spot} fresh={isNewSpot(props.s, spot, NURSERY)} arriving={arriving} />;
  return <div className="meadow-clearing" data-role="clearing" data-spot={spot} data-stage="empty" aria-hidden="true" />;
}
