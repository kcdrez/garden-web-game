import { NO_PLOT_SPOT, SET_DOWN_SPOT } from './potLabels';
import { potPos, tipSide } from './potPos';

type PotSpotProps = { corner: number; hasOpenPlot: boolean; onPlace(c: number, at: Element): void };

/**
 * A ＋ corner while a pot waits (D52): one tap sets it down (with Undo). One with every plot beside it
 * locked (KC #38) is dimmed and answers with a callout (R2 #14).
 */
export function PotSpot({ corner, hasOpenPlot, onPlace }: PotSpotProps) {
  const words = hasOpenPlot ? SET_DOWN_SPOT : NO_PLOT_SPOT;
  return (
    <button className="pot-spot" style={potPos(corner)} data-tip-side={tipSide(corner)} data-action="place-pot" data-corner={corner}
      aria-disabled={hasOpenPlot ? undefined : true} aria-label={words.label} data-tip={words.tip}
      onClick={(e) => onPlace(corner, e.currentTarget)}>＋</button>
  );
}
