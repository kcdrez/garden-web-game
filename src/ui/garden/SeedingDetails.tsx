import { PLANTS } from '../../game/content';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { Bar } from '../common/Bar';
import { IconText } from '../common/IconText';
import { DetailsBox } from '../details/DetailsBox';
import { DetailsHead } from '../details/DetailsHead';
import { PlantFace } from '../PlantFace';
import { DigUpButton } from './DigUpButton';
import { DIG_UP_NOTHING_BACK } from './labels';
import type { Seeding } from './SeedingPlot';
import { SEED_HEAD_TITLE, SEEDING_SUBLINE, seedingDetailsText } from './seedingLabels';

type SeedingDetailsProps = { s: GameState; actions: Actions; index: number; status: Seeding };

/** A seeding plot's details: the `Seed head` box, `Birds bring 🪻 lavender in 2m` with the striped bar, and dig up (frees the plot, nothing comes back, O4). */
export function SeedingDetails({ s, actions, index, status }: SeedingDetailsProps) {
  const def = PLANTS[status.plant];
  return (
    <>
      <DetailsHead title={def.name} sub={SEEDING_SUBLINE} face={<PlantFace plant={def.id} colour={s.plots[index]?.colour} stage="grown" />} />
      <div className="details-body">
        <DetailsBox title={SEED_HEAD_TITLE} role="seeding">
          <div className="details-row"><IconText text={seedingDetailsText(status.gives, status.remainingMs)} /></div>
          <Bar progress={status.progress} cls="wide seed" />
        </DetailsBox>
        <DigUpButton action="remove" plot={index} sub={DIG_UP_NOTHING_BACK} onDigUp={() => actions.removePlant(index)} />
      </div>
    </>
  );
}
