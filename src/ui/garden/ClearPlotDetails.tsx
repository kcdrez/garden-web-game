import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { builderFreeInMs } from '../common/builder';
import { DetailsHead } from '../details/DetailsHead';
import { formatDuration } from '../format';
import { ClearCostBox } from './ClearCostBox';
import { clearButtonSub } from './labels';

type ClearPlotDetailsProps = { s: GameState; now: number; actions: Actions; index: number; cost: number; buildMs: number };

/**
 * A plot to clear's details (D37): what it costs and how close you are, how long the builder takes,
 * and the Clear button. When it can't start, it's a real disabled button whose label is the reason (R2 #15).
 */
export function ClearPlotDetails({ s, now, actions, index, cost, buildMs }: ClearPlotDetailsProps) {
  const short = Math.max(0, cost - s.coins);
  const busyMs = builderFreeInMs(s, now);
  const sub = clearButtonSub(short, busyMs, cost, buildMs);
  return (
    <>
      <DetailsHead title="Clear this plot" sub="One more plot for the bed" face="🪨" />
      <div className="details-body">
        <ClearCostBox cost={cost} have={s.coins} />
        <div className="details-box"><div className="details-row"><span>🔨 Builder takes</span><strong>{formatDuration(buildMs)}</strong></div></div>
        <button className="primary wide" data-action="unlock-plot" data-plot={index} disabled={short > 0 || busyMs !== null}
          onClick={() => actions.unlockPlot(index)}>
          Clear plot<small>{sub}</small>
        </button>
      </div>
    </>
  );
}
