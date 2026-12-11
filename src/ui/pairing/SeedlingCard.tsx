import { useEffect } from 'react';
import { takesAfter } from '../../game/hatch';
import { seedlingTrayFull } from '../../game/seedlings';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { BlockedButton } from '../common/BlockedButton';
import { DetailsHead } from '../details/DetailsHead';
import { KindLine } from '../friends/KindLine';
import { LookLine } from '../friends/LookLine';
import { seedlingPerkText } from '../friends/labels';
import { PlantFace } from '../PlantFace';
import type { ClearingView } from './clearingView';
import { FamilyRow, type FamilySide } from './FamilyRow';
import { opensInText, SEEDLING_WORD, seedlingKindText, SEEDS_FULL, SEEDS_FULL_HINT, TAKE_SEEDLING, takesAfterText } from './labels';
import { CALL_BEE_BACK, FIRST_FRIEND_SLICE } from '../../mode';
import { CallBeeBackButton } from './CallBeeBackButton';
import { NurserySign } from './NurserySign';
import { ParentsName } from './ParentsName';
import { PresentFaces } from './PresentFaces';
import { SeedShell } from './SeedArt';

type SeedlingCardProps = { s: GameState; view: ClearingView; actions: Actions };

/** The parents for the family row, first-picked on the left. */
const familySides = (s: GameState, [left, right]: [number, number]): [FamilySide, FamilySide] =>
  [{ m: s.mothers![left], index: left }, { m: s.mothers![right], index: right }];

/**
 * The clearing's card (hatch spec §4). Closed: `Pip × Moss`, `Opens in 40s`, the family row around the seed, and `Call the bee back` where built (D213).
 * Open: the seedling, `Generous hybrid · Seedling`, its perk line (D155 item 2), the family row, who it takes after, and
 * `Take the seedling` (disabled `Your seeds are full` with the tray full: it waits here, nothing lost).
 */
export function SeedlingCard({ s, view, actions }: SeedlingCardProps) {
  const { seedling } = view;
  const closed = view.stage === 'pairing';
  const near = closed ? null : takesAfter(seedling, s.mothers ?? []);
  const nameOf = (index: number) => s.mothers?.[index]?.name ?? '';
  const art = closed ? <SeedShell /> : <PlantFace plant={seedling.plant} colour={seedling.colour} pattern={seedling.pattern} stage="grown" />;
  // The first-friend slice holds the voice back until sprout (S2): the kind alone, and no perk.
  const kind = FIRST_FRIEND_SLICE ? seedlingKindText(seedling.plant) : <KindLine personality={seedling.personality} plant={seedling.plant} rest={` · ${SEEDLING_WORD}`} />;
  const perk = closed || FIRST_FRIEND_SLICE ? undefined : seedlingPerkText(seedling.personality);
  const child = closed ? art : <PresentFaces seedling={seedling} extras={view.extras} />;
  useEffect(() => { if (!closed) actions.meetSeedling(view.spot); }, [closed]);
  return (
    <>
      <DetailsHead tone="friend" title={view.names.join(' and ')} titleNode={<ParentsName names={view.names} />} face={art} eyebrow={<NurserySign />}
        sub={closed ? opensInText(view.remainingMs) : kind}
        lines={closed ? undefined : <LookLine plant={seedling.plant} colour={seedling.colour} pattern={seedling.pattern} />}
        note={perk} />
      <div className="details-body">
        <div>
          <FamilyRow sides={familySides(s, seedling.parents)} child={child} near={near} />
          {near && <p className="family-says" data-role="takes-after">{takesAfterText(near, nameOf)}</p>}
        </div>
        {!closed && <TakeButton full={seedlingTrayFull(s)} actions={actions} spot={view.spot} />}
        {closed && CALL_BEE_BACK && <CallBeeBackButton spot={view.spot} onCall={actions.callBeeBack} />}
      </div>
    </>
  );
}

/** `Take the seedling`, or blocked `Your seeds are full` · `Plant one to make room`. */
const TakeButton = ({ full, actions, spot }: { full: boolean; actions: Actions; spot: number }) => (
  <BlockedButton className="primary wide" data-action="take-seedling" blocked={full ? {} : null} onBlocked={actions.blockedTap}
    onClick={() => actions.takeSeedling(spot)}>
    {full ? <>{SEEDS_FULL}<small>{SEEDS_FULL_HINT}</small></> : TAKE_SEEDLING}
  </BlockedButton>
);
