import { HERBS, PLANTS } from '../../game/content';
import type { Plot } from '../../game/growth';
import { pickPauseMs } from '../../game/herbs';
import { openPlotsAround } from '../../game/pots';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { DetailsBox } from '../details/DetailsBox';
import { DetailsHead } from '../details/DetailsHead';
import { HerbHelpLine } from './HerbHelpLine';
import { potIcon } from './labels';
import { PotButtons } from './PotButtons';
import { potHelpSub, SNIP, snipNote } from './potLabels';
import { PotTakeButtons } from './PotTakeButtons';

type FullPotDetailsProps = { s: GameState; now: number; actions: Actions; corner: number; herb: Plot };

/**
 * A full herb's details (#101): who it helps and how (D147 item 6), the Snip box (D150: what a snip costs, its help
 * stops while it regrows, then Sell / Notes; not while herbs are off, D167), Pick up and Dig up.
 */
export function FullPotDetails({ s, now, actions, corner, herb }: FullPotDetailsProps) {
  return (
    <>
      <DetailsHead title={PLANTS[herb.plant].name} sub={potHelpSub(openPlotsAround(s, corner))} face={potIcon(herb.plant, true)} />
      <div className="details-body">
        <HerbHelpLine herb={herb.plant} />
        {HERBS.enabled && (
          <DetailsBox title={SNIP} role="snip">
            <span className="muted" data-role="snip-note">{snipNote(pickPauseMs(herb))}</span>
            <PotTakeButtons s={s} actions={actions} corner={corner} plant={herb.plant} />
          </DetailsBox>
        )}
        <PotButtons now={now} actions={actions} corner={corner} herb={herb} />
      </div>
    </>
  );
}
