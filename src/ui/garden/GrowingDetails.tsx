import { PLANTS } from '../../game/content';
import type { PlotStatus } from '../../game/growth';
import { plotSeedComesBack } from '../../game/plots';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { Bar } from '../common/Bar';
import { DetailsBox } from '../details/DetailsBox';
import { DetailsHead } from '../details/DetailsHead';
import { HatchSub } from '../pairing/HatchSub';
import { formatDuration } from '../format';
import { PlantFace } from '../PlantFace';
import { DigUpButton } from './DigUpButton';
import { digUpSubline, growingSubline, READY_IN } from './labels';

type Growing = Extract<PlotStatus, { kind: 'growing' }>;
type GrowingDetailsProps = { s: GameState; now: number; actions: Actions; index: number; status: Growing };

/** A growing crop's details: its time left, basil's help, and dig up. */
export function GrowingDetails({ s, now, actions, index, status }: GrowingDetailsProps) {
  const plot = s.plots[index];
  const def = PLANTS[status.plant];
  const sub = plot?.hatch ? <HatchSub s={s} hatch={plot.hatch} stage="growing" /> : growingSubline(status.boosted);
  return (
    <>
      <DetailsHead title={def.name} sub={sub}
        face={<PlantFace plant={def.id} colour={plot?.colour} pattern={plot?.pattern} stage="sprout" />} />
      <div className="details-body">
        <DetailsBox title="Growing" role="growing">
          <div className="details-row"><span>{READY_IN}</span><span className="num">{formatDuration(status.remainingMs)}</span></div>
          <Bar progress={status.progress} cls="wide" />
        </DetailsBox>
        <DigUpButton action="remove" plot={index} sub={digUpSubline(plotSeedComesBack(s, index, now))} onDigUp={() => actions.removePlant(index)} />
      </div>
    </>
  );
}
