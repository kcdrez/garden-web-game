import { useEffect } from 'react';
import { PERSONALITIES } from '../../game/content';
import { takesAfter } from '../../game/hatch';
import { seedlingTrayFull } from '../../game/seedlings';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { DetailsHead } from '../details/DetailsHead';
import { KindLine } from '../friends/KindLine';
import { PlantFace } from '../PlantFace';
import type { ClearingView } from './clearingView';
import { FamilyRow, type FamilySide } from './FamilyRow';
import { opensInText, SEEDLING_WORD, SEEDS_FULL, SEEDS_FULL_HINT, TAKE_SEEDLING, takesAfterText } from './labels';
import { ParentsName } from './ParentsName';
import { SeedShell } from './SeedArt';

type SeedlingCardProps = { s: GameState; view: ClearingView; actions: Actions };

/** The parents as the clearing shows them, for the family row. */
const familySides = (s: GameState, [left, right]: ClearingView['sides']): [FamilySide, FamilySide] =>
  [{ m: s.mothers![left], index: left }, { m: s.mothers![right], index: right }];

/**
 * The clearing's card (hatch spec §4). Closed: `Pip × Moss`, `Opens in 40s`, the family row around the seed, no button.
 * Open: the seedling, `Generous hybrid · Seedling`, its personality, the family row, who it takes after, and
 * `Take the seedling` (disabled `Your seeds are full` with the tray full: it waits here, nothing lost).
 */
export function SeedlingCard({ s, view, actions }: SeedlingCardProps) {
  const { seedling } = view;
  const closed = view.stage === 'pairing';
  const near = closed ? null : takesAfter(seedling, s.mothers ?? []);
  const nameOf = (index: number) => s.mothers?.[index]?.name ?? '';
  const art = closed ? <SeedShell /> : <PlantFace plant={seedling.plant} colour={seedling.colour} stage="grown" />;
  const kind = <KindLine personality={seedling.personality} plant={seedling.plant} rest={` · ${SEEDLING_WORD}`} />;
  const child = closed ? art : <span className="plot-icon">{art}</span>;
  useEffect(() => { if (!closed) actions.meetSeedling(); }, [closed]);
  return (
    <>
      <DetailsHead tone="friend" title={view.names.join(' and ')} titleNode={<ParentsName names={view.names} />} face={art}
        sub={closed ? opensInText(view.remainingMs) : kind}
        note={closed ? undefined : PERSONALITIES[seedling.personality].note} />
      <div className="details-body">
        <div>
          <FamilyRow sides={familySides(s, view.sides)} child={child} near={near} />
          {near && <p className="family-says" data-role="takes-after">{takesAfterText(near, nameOf)}</p>}
        </div>
        {!closed && <TakeButton full={seedlingTrayFull(s)} onTake={actions.takeSeedling} />}
      </div>
    </>
  );
}

/** `Take the seedling`, or disabled `Your seeds are full` · `Plant one to make room`. */
const TakeButton = ({ full, onTake }: { full: boolean; onTake(): void }) => (
  <button className="primary wide" data-action="take-seedling" disabled={full} onClick={onTake}>
    {full ? <>{SEEDS_FULL}<small>{SEEDS_FULL_HINT}</small></> : TAKE_SEEDLING}
  </button>
);
