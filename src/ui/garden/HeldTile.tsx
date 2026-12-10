import { HELD_PLOT_LABEL, HELD_PLOT_TAG } from './labels';

/**
 * A plot that opens when the tutorial ends (D64): staked-out sand, a dotted edge, 🪧 and `after 🎃`.
 * Never a price or a lock; a tap says its gate in a callout (nothing shakes: saving wouldn't help).
 */
export const HeldTile = ({ t, onTap }: { t: string; onTap(at: Element): void }) => (
  <button className={`plot held${t}`} data-action="held-plot" aria-disabled="true" aria-label={HELD_PLOT_LABEL}
    onClick={(e) => onTap(e.currentTarget)}>
    <span className="plot-icon held-sign" aria-hidden="true">🪧</span>
    <span className="tag" aria-hidden="true">{HELD_PLOT_TAG}</span>
  </button>
);
