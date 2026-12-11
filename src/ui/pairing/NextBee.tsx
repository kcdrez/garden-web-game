import { nextBeeText } from './labels';

/** The next bee, not come yet (B4-1; drawn as the Looks slice's next spot): a dashed oval and `Another bee after 2 more pairings`. */
export const NextBee = ({ pairings }: { pairings: number }) => (
  <div className="meadow-clearing next-spot" data-role="next-bee">
    <span className="spot-dimple" aria-hidden="true" />
    <span className="next-spot-text">{nextBeeText(pairings)}</span>
  </div>
);
