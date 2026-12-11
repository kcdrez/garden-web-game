import { FREE_SPOT, nurseryLabel } from './labels';

type FreeSpotProps = { spot: number; arriving: boolean };

/**
 * An open, empty nursery spot (Looks slice spec §5): the sunny oval, an empty soil dimple and a `Free` pill. Not a
 * button: pairing starts from a friend. A spot that opens pops once if it opened while on screen (`arriving`); no `New`
 * pill (#204, D220: it sat over the cell above and read as that spot's).
 */
export const FreeSpot = ({ spot, arriving }: FreeSpotProps) => (
  <div className={`meadow-clearing free-spot${arriving ? ' arriving' : ''}`} data-role="clearing" data-spot={spot} data-stage="empty">
    <span className="spot-dimple" aria-hidden="true" />
    <span className="free-word"><span className="sr-only">{nurseryLabel('')}</span>{FREE_SPOT}</span>
  </div>
);
