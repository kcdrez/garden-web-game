import { PLANTS, type PlantId } from '../../game/content';
import type { HarvestUse } from '../../game/harvest';
import { harvestChoices, newChoices } from '../../game/harvestChoices';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { DetailsHead } from '../details/DetailsHead';
import { PlantFace } from '../PlantFace';
import { DigUpButton } from './DigUpButton';
import { LetItStayButton } from './LetItStayButton';
import { TakeButtons } from './TakeButtons';
import { DIG_UP_NOTHING_BACK, NEW_CHOICE_LINE, readyTitle } from './labels';

type ReadyDetailsProps = { s: GameState; now: number; actions: Actions; index: number; plant: PlantId };

/**
 * A ready crop's details: where it goes (with gains), 💛 Let it stay, and for a fruit plant, dig up.
 * A choice it hasn't shown before is marked "New", with one guide line (rails 3A).
 */
export function ReadyDetails({ s, now, actions, index, plant }: ReadyDetailsProps) {
  const def = PLANTS[plant];
  const choices = harvestChoices(s, index, now);
  const fresh = newChoices(s, choices);
  const uses = choices.filter((c): c is HarvestUse => c !== 'stay');
  return (
    <>
      <DetailsHead title={readyTitle(def)} face={<PlantFace plant={plant} colour={s.plots[index]?.colour} stage="grown" />} />
      <div className="details-body">
        {fresh.length > 0 && <p className="details-note" data-role="new-choice">{NEW_CHOICE_LINE[fresh[0]]}</p>}
        <TakeButtons s={s} now={now} actions={actions} index={index} plant={plant} uses={uses} fresh={fresh} />
        {choices.includes('stay') && <LetItStayButton actions={actions} index={index} fresh={fresh.includes('stay')} />}
        {/* A fruit plant stays after picking; digging it up frees the plot. */}
        {def.kind === 'fruit' && <DigUpButton index={index} actions={actions} sub={DIG_UP_NOTHING_BACK} />}
      </div>
    </>
  );
}
