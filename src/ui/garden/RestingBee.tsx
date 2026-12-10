import type { BeeState } from './useBee';

/** The bee on the first bloom (D65), in the plant's sprite slot so it rides the ready bob. Decoration: the tile's words say it. */
export const RestingBee = ({ bee, onLeft }: { bee: Exclude<BeeState, null>; onLeft(): void }) => (
  <span className={`bee ${bee}`} aria-hidden="true" onAnimationEnd={bee === 'leaving' ? onLeft : undefined}>🐝</span>
);
