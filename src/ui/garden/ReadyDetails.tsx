import { PLANTS, type PlantId } from '../../game/content';
import { canBefriend } from '../../game/friends';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { DetailsHead } from '../details/DetailsHead';
import { PlantFace } from '../PlantFace';
import { DigUpButton } from './DigUpButton';
import { LetItStayButton } from './LetItStayButton';
import { TakeButtons } from './TakeButtons';
import { DIG_UP_NOTHING_BACK, readyTitle } from './labels';

type ReadyDetailsProps = { s: GameState; now: number; actions: Actions; index: number; plant: PlantId };

/** A ready crop's details: where it goes (with gains), 💛 Let it stay, and for a fruit plant, dig up. */
export function ReadyDetails({ s, now, actions, index, plant }: ReadyDetailsProps) {
  const def = PLANTS[plant];
  return (
    <>
      <DetailsHead title={readyTitle(def)} face={<PlantFace plant={plant} colour={s.plots[index]?.colour} stage="grown" />} />
      <div className="details-body">
        <TakeButtons s={s} now={now} actions={actions} index={index} plant={plant} />
        {canBefriend(s, index, now) && <LetItStayButton actions={actions} index={index} />}
        {/* A fruit plant stays after picking; digging it up frees the plot. */}
        {def.kind === 'fruit' && <DigUpButton index={index} actions={actions} sub={DIG_UP_NOTHING_BACK} />}
      </div>
    </>
  );
}
