import { spotAt } from '../../game/nursery';
import { WRAPPED_SEEDS } from '../../mode';
import type { ViewProps } from '../viewProps';
import { BusyClearing } from './BusyClearing';
import { clearingView } from './clearingView';

/**
 * One place in the nursery, the Meadow's sunny clearing (D81, D183): while a bee pollinates two plants, or their seedling
 * waits to be taken, the busy clearing (test 2, hatch spec §2–3). Empty (the normal game's one clearing), its decoration
 * (two dot flowers).
 */
export function Clearing({ spot, ...props }: ViewProps & { spot: number }) {
  const { clearing } = spotAt(props.s, spot);
  if (clearing) return <BusyClearing {...props} view={clearingView(props.s, spot, clearing, props.now, WRAPPED_SEEDS)} />;
  return <div className="meadow-clearing" data-role="clearing" data-spot={spot} data-stage="empty" aria-hidden="true" />;
}
