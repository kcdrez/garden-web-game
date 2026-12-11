import { nurseryLabel, opensAfterText } from './labels';

/** The next nursery spot, not open yet (Looks slice spec §5): a dashed oval and `Opens after 2 more pairings`. */
export const NextSpot = ({ pairings }: { pairings: number }) => (
  <div className="meadow-clearing next-spot" data-role="next-spot">
    <span className="spot-dimple" aria-hidden="true" />
    <span className="next-spot-text"><span className="sr-only">{nurseryLabel('')}</span>{opensAfterText(pairings)}</span>
  </div>
);
