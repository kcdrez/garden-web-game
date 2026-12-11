import { useState } from 'react';
import { PLANTS, type PlantId } from '../../game/content';
import { harvestChoices, isHarvestUse, newChoices } from '../../game/harvestChoices';
import { seedOffer } from '../../game/seeding';
import { waitsForHive } from '../../game/hive';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { LinkedLine } from '../common/LinkedLine';
import { NewMark } from '../common/NewMark';
import { DetailsHead } from '../details/DetailsHead';
import { HatchSub } from '../pairing/HatchSub';
import { PlantFace } from '../PlantFace';
import { DigUpButton } from './DigUpButton';
import { LetItStayButton } from './LetItStayButton';
import { NameFriendStep } from './NameFriendStep';
import { TakeButtons } from './TakeButtons';
import { GoToSeedButton } from './GoToSeedButton';
import { DIG_UP_GIVEN, newChoiceLine, readyTitle, waitForHiveText } from './labels';
import { IconText } from '../common/IconText';
import { HIDDEN_USES, SHOWS } from '../../mode';

type ReadyDetailsProps = { s: GameState; now: number; actions: Actions; index: number; plant: PlantId };

/**
 * A ready crop's details: where it goes (with gains), 💛 Let it stay, and for a fruit plant, dig up.
 * A choice it hasn't shown before is marked "New", with one guide line led by the same pill (rails 3A, #77). Let it stay
 * first asks for a name (prefilled), in place of the choices.
 */
export function ReadyDetails({ s, now, actions, index, plant }: ReadyDetailsProps) {
  const [naming, setNaming] = useState(false);
  const def = PLANTS[plant];
  const hatch = s.plots[index]?.hatch;
  const sub = hatch && <HatchSub s={s} hatch={hatch} stage="ready" />;
  return (
    <>
      <DetailsHead title={readyTitle(def)} sub={sub} face={<PlantFace plant={plant} colour={s.plots[index]?.colour} pattern={s.plots[index]?.pattern} stage="grown" />} />
      <div className="details-body">
        {naming && <NameFriendStep s={s} onStay={(name) => actions.letItStay(index, name)} onCancel={() => setNaming(false)} />}
        {!naming && <ReadyChoices s={s} now={now} actions={actions} index={index} plant={plant} onStay={() => setNaming(true)} />}
      </div>
    </>
  );
}

/**
 * The choices themselves: a flower's wait for the Hive (D65), a guide line for a new one, where it can go, going to seed
 * (D76), Let it stay, dig up (a fruit plant).
 */
function ReadyChoices({ s, now, actions, index, plant, onStay }: ReadyDetailsProps & { onStay(): void }) {
  const choices = harvestChoices(s, index, now, HIDDEN_USES);
  const fresh = newChoices(s, choices);
  const uses = choices.filter(isHarvestUse);
  const child = seedOffer(s, index, now);
  return (
    <>
      {SHOWS.honey && waitsForHive(s, plant) && <p className="details-note" data-role="wait-for-hive"><LinkedLine text={waitForHiveText(PLANTS[plant])} actions={actions} /></p>}
      {fresh.length > 0 && <p className="details-note" data-role="new-choice"><NewMark /><IconText text={newChoiceLine(fresh[0], child)} /></p>}
      <TakeButtons s={s} now={now} actions={actions} index={index} plant={plant} uses={uses} fresh={fresh} />
      {child && <GoToSeedButton index={index} parent={plant} child={child} fresh={fresh.includes('seed')} onSeed={() => actions.goToSeed(index)} />}
      {choices.includes('stay') && <LetItStayButton index={index} def={PLANTS[plant]} fresh={fresh.includes('stay')} onStay={onStay} />}
      {/* A fruit plant stays after picking; digging it up frees the plot. */}
      {PLANTS[plant].kind === 'fruit' && <DigUpButton action="remove" plot={index} sub={DIG_UP_GIVEN} onDigUp={() => actions.removePlant(index)} />}
    </>
  );
}
