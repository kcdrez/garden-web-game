import { NewMark } from '../common/NewMark';
import { FREE_SPOT, nurseryLabel } from './labels';

type FreeSpotProps = { spot: number; fresh: boolean; arriving: boolean };

/**
 * An open, empty nursery spot (Looks slice spec §5): the sunny oval, an empty soil dimple and a `Free` pill. Not a
 * button: pairing starts from a friend. A spot that opened wears `New` until a pairing lands in it (`fresh`), and pops
 * once if it opened while on screen (`arriving`).
 */
export const FreeSpot = ({ spot, fresh, arriving }: FreeSpotProps) => (
  <div className={`meadow-clearing free-spot${arriving ? ' arriving' : ''}`} data-role="clearing" data-spot={spot} data-stage="empty">
    {fresh && <NewMark />}
    <span className="spot-dimple" aria-hidden="true" />
    <span className="free-word"><span className="sr-only">{nurseryLabel('')}</span>{FREE_SPOT}</span>
  </div>
);
