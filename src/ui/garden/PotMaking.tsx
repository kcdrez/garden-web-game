import { potMakingTip } from './potLabels';
import { potPos, tipSide } from './potPos';

/**
 * A corner with a pot being made (D52): sunken, dashed, 🛠️. Not a button (as a plot being cleared);
 * focusable from code so the busy builder chip can bring it into view. The time is on the chip.
 */
export function PotMaking({ corner, remainingMs }: { corner: number; remainingMs: number }) {
  return (
    <div className="pot making" style={potPos(corner)} data-tip-side={tipSide(corner)} data-corner={corner} tabIndex={-1} role="img"
      aria-label="Pot being made" data-tip={potMakingTip(remainingMs)}>
      <span aria-hidden="true">🛠️</span>
    </div>
  );
}
