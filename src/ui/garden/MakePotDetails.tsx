import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { BuildButton } from '../common/BuildButton';
import { BuilderTimeBox } from '../common/BuilderTimeBox';
import { DetailsHead } from '../details/DetailsHead';
import { ClearCostBox } from './ClearCostBox';

type MakePotDetailsProps = { s: GameState; now: number; actions: Actions; corner: number; cost: number; buildMs: number };

/**
 * A ＋ corner's "Make a pot here" (D52): a copy of the clear-plot details. What it costs and how close
 * you are, how long the builder takes, and 👷 Make pot (D46), disabled with the reason as its subline.
 */
export function MakePotDetails({ s, now, actions, corner, cost, buildMs }: MakePotDetailsProps) {
  return (
    <>
      <DetailsHead title="Make a pot here" sub="Then plant an herb in it" face="🪴" />
      <div className="details-body">
        <ClearCostBox cost={cost} have={s.coins} />
        <BuilderTimeBox buildMs={buildMs} />
        <BuildButton s={s} now={now} action="build-pot" verb="Make pot" cost={cost} wide onClick={() => actions.buildPot(corner)} />
      </div>
    </>
  );
}
