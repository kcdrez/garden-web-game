import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { BuildButton } from '../common/BuildButton';
import { DetailsHead } from '../details/DetailsHead';
import { formatDuration } from '../format';
import { ClearCostBox } from './ClearCostBox';

type ClearPlotDetailsProps = { s: GameState; now: number; actions: Actions; index: number; cost: number; buildMs: number };

/**
 * A plot to clear's details (D37): what it costs and how close you are, how long the builder takes,
 * and 👷 Clear plot (D46). When it can't start, it's a real disabled button whose subline is the reason (R2 #15).
 */
export function ClearPlotDetails({ s, now, actions, index, cost, buildMs }: ClearPlotDetailsProps) {
  return (
    <>
      <DetailsHead title="Clear this plot" sub="Then you can plant here" face="🪨" />
      <div className="details-body">
        <ClearCostBox cost={cost} have={s.coins} />
        <div className="details-box">
          <div className="details-row">
            <span><span aria-hidden="true">👷 </span>Builder<span className="sr-only">:</span></span>
            <strong className="num">{formatDuration(buildMs)}</strong>
          </div>
        </div>
        <BuildButton s={s} now={now} action="unlock-plot" verb="Clear plot" cost={cost} wide plot={index} onClick={() => actions.unlockPlot(index)} />
      </div>
    </>
  );
}
