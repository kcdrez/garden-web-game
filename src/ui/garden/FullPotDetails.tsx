import { PLANTS } from '../../game/content';
import type { Plot } from '../../game/growth';
import { pickPauseMs } from '../../game/herbs';
import { openPlotsAround } from '../../game/pots';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { DetailsHead } from '../details/DetailsHead';
import { potIcon } from './labels';
import { PotButtons } from './PotButtons';
import { pickPausesHelp, potHelpSub } from './potLabels';
import { PotTakeButtons } from './PotTakeButtons';

type FullPotDetailsProps = { s: GameState; now: number; actions: Actions; corner: number; herb: Plot };

/** A full herb's details (#101): who it helps, what picking costs (its help pauses), the takes, Pick up and Dig up. */
export function FullPotDetails({ s, now, actions, corner, herb }: FullPotDetailsProps) {
  return (
    <>
      <DetailsHead title={PLANTS[herb.plant].name} sub={potHelpSub(openPlotsAround(s, corner))} face={potIcon(herb.plant, true)} />
      <div className="details-body">
        <p className="details-note" data-role="pick-pauses">{pickPausesHelp(pickPauseMs(herb))}</p>
        <PotTakeButtons s={s} actions={actions} corner={corner} plant={herb.plant} />
        <PotButtons now={now} actions={actions} corner={corner} herb={herb} />
      </div>
    </>
  );
}
