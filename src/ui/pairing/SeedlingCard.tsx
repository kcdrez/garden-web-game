import { useEffect } from 'react';
import { takesAfter } from '../../game/hatch';
import type { Clearing } from '../../game/pairing';
import { seedlingTrayFull } from '../../game/seedlings';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { DetailsHead } from '../details/DetailsHead';
import { KindLine } from '../friends/KindLine';
import { PlantFace } from '../PlantFace';
import { ParentsLine } from './ParentsLine';
import { parentNames, SEEDS_FULL, seedlingName, TAKE_SEEDLING, takesAfterText } from './labels';

type SeedlingCardProps = { s: GameState; hatched: Extract<Clearing, { stage: 'hatched' }>; actions: Actions };

/**
 * Meeting the seedling (plan Step 8 §3): its parents' faces (`Pip × Moss`), its kind and personality, who it takes
 * after, and `Take the seedling` (disabled `Your seeds are full` with the tray full: it waits here, nothing lost).
 */
export function SeedlingCard({ s, hatched, actions }: SeedlingCardProps) {
  const { seedling } = hatched;
  const [a, b] = parentNames(s, seedling.parents);
  const full = seedlingTrayFull(s);
  const nameOf = (index: number) => s.mothers?.[index]?.name ?? '';
  useEffect(() => actions.meetSeedling(), []);
  return (
    <>
      <DetailsHead tone="friend" title={seedlingName(a, b)} face={<PlantFace plant={seedling.plant} colour={seedling.colour} stage="sprout" />}
        sub={<KindLine personality={seedling.personality} plant={seedling.plant} />} />
      <div className="details-body">
        <ParentsLine s={s} parents={seedling.parents} />
        <p className="details-note" data-role="takes-after">{takesAfterText(takesAfter(seedling, s.mothers ?? []), nameOf)}</p>
        <button className="primary wide friend" data-action="take-seedling" disabled={full} onClick={actions.takeSeedling}>
          {full ? SEEDS_FULL : TAKE_SEEDLING}
        </button>
      </div>
    </>
  );
}
