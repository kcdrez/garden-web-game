import { PLANTS } from '../../game/content';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { DetailsHead } from '../details/DetailsHead';
import { PlantFace } from '../PlantFace';
import { DigUpButton } from './DigUpButton';
import { DrinkBox } from './DrinkBox';
import { DIG_UP_NOTHING_BACK, FRUIT_PLANT_ICON, WAITING_SUBLINE } from './labels';

type WaitingDetailsProps = { s: GameState; now: number; actions: Actions; index: number };

/** A fruit plant waiting after a pick (S1): its drink, and dig up. */
export function WaitingDetails({ s, now, actions, index }: WaitingDetailsProps) {
  const plot = s.plots[index]!;
  const def = PLANTS[plot.plant];
  return (
    <>
      <DetailsHead title={def.name} sub={WAITING_SUBLINE}
        face={<PlantFace plant={def.id} colour={plot.colour} stage="grown" fallback={FRUIT_PLANT_ICON} />} />
      <div className="details-body">
        <DrinkBox s={s} now={now} actions={actions} index={index} />
        <DigUpButton action="remove" plot={index} sub={DIG_UP_NOTHING_BACK} onDigUp={() => actions.removePlant(index)} />
      </div>
    </>
  );
}
