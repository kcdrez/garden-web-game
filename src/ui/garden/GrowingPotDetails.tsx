import { PLANTS } from '../../game/content';
import type { Plot, PlotStatus } from '../../game/growth';
import type { Actions } from '../actions/types';
import { Bar } from '../common/Bar';
import { DetailsBox } from '../details/DetailsBox';
import { DetailsHead } from '../details/DetailsHead';
import { formatDuration } from '../format';
import { HerbHelpLine } from './HerbHelpLine';
import { potIcon } from './labels';
import { PotButtons } from './PotButtons';
import { GROWING_POT_SUB, HELPS_IN } from './potLabels';

type Growing = Extract<PlotStatus, { kind: 'growing' }>;
type GrowingPotDetailsProps = { now: number; actions: Actions; corner: number; herb: Plot; status: Growing };

/** A growing herb's details (#101): how it will help (D147 item 6), when it starts, then Pick up and Dig up. */
export function GrowingPotDetails({ now, actions, corner, herb, status }: GrowingPotDetailsProps) {
  return (
    <>
      <DetailsHead title={PLANTS[herb.plant].name} sub={GROWING_POT_SUB} face={potIcon(herb.plant, false)} />
      <div className="details-body">
        <HerbHelpLine herb={herb.plant} />
        <DetailsBox title="Growing" role="growing">
          <div className="details-row"><span>{HELPS_IN}</span><span className="num">{formatDuration(status.remainingMs)}</span></div>
          <Bar progress={status.progress} cls="wide" />
        </DetailsBox>
        <PotButtons now={now} actions={actions} corner={corner} herb={herb} />
      </div>
    </>
  );
}
