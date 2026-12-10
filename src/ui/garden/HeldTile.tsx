import { HELD_PLOT_LABEL } from './labels';

/**
 * A plot that opens when the tutorial ends (D64): staked-out sand, a dotted edge and 🪧, no tag (D144). Never a price
 * or a lock; a tap nudges it and says its gate in a callout (D144 item 1), no currency pulse.
 */
export const HeldTile = ({ t, onTap }: { t: string; onTap(at: Element): void }) => (
  <button className={`plot held${t}`} data-action="held-plot" aria-disabled="true" aria-label={HELD_PLOT_LABEL}
    onClick={(e) => onTap(e.currentTarget)}>
    <span className="plot-icon held-sign" aria-hidden="true">🪧</span>
  </button>
);
