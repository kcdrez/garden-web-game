import type { PlantId } from '../../game/content';
import { seedNeeds } from '../../game/seedNeeds';
import type { GameState } from '../../game/state';
import { tankBatch } from '../../game/well';
import type { Actions } from '../actions/types';
import { LinkedLine } from '../common/LinkedLine';
import { plainText } from '../common/links';
import { DetailsHead } from '../details/DetailsHead';
import { needLine } from './needLines';
import { PotButtons } from './PotButtons';
import { EMPTY_POT_TITLE, nextTapPlants } from './potLabels';

type EmptyPotDetailsProps = { s: GameState; now: number; actions: Actions; corner: number; picked: PlantId | null };

/**
 * An empty pot's details (#101): what the next tap plants, a need line for each thing the picked herb is
 * short of (D36), and 🪴 Pick up pot, the only way to move an empty pot.
 */
export function EmptyPotDetails({ s, now, actions, corner, picked }: EmptyPotDetailsProps) {
  const batch = tankBatch(s).amount;
  const needs = picked ? seedNeeds(s, picked, now).map((n) => needLine(n, batch)) : [];
  return (
    <>
      <DetailsHead title={EMPTY_POT_TITLE} sub={picked ? nextTapPlants(picked) : undefined} face="🪴" />
      <div className="details-body">
        {needs.map((need) => <div key={plainText(need)} className="ledger-need" data-role="need"><span><LinkedLine text={need} actions={actions} /></span></div>)}
        <PotButtons now={now} actions={actions} corner={corner} herb={null} />
      </div>
    </>
  );
}
