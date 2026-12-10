import { potPos } from './potPos';

/**
 * A corner with a pot being made (D52): sunken, dashed, 🛠️. Not a button (as a plot being cleared);
 * focusable from code so the busy builder chip can bring it into view. The time is on the chip; no hover tip (D151 item 6).
 */
export const PotMaking = ({ corner }: { corner: number }) => (
  <div className="pot making" style={potPos(corner)} data-corner={corner} tabIndex={-1} role="img" aria-label="Pot being made">
    <span aria-hidden="true">🛠️</span>
  </div>
);
