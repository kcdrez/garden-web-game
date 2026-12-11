import { useEffect } from 'react';
import { canDrift } from '../../game/cradle';
import { lookalikeOf } from '../../game/lookalike';
import { spotAt } from '../../game/nursery';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { DetailsHead } from '../details/DetailsHead';
import { ParentsName } from '../pairing/ParentsName';
import { PodPick } from '../pairing/PodPick';
import { seedlingKindText } from '../pairing/labels';
import { SeedShell } from '../pairing/SeedArt';
import { DRIFT_SUB, LET_DRIFT, RAISE_THIS_ONE } from './labels';
import type { CellView } from './rowView';

type PodCardProps = { s: GameState; cell: CellView; actions: Actions };

/**
 * A ready pod's card (D221, D232): its seeds to raise one (an all-alike pod shows its one), and `Let them all drift`
 * (D228); a seed like a friend you have says so (D231). Opening it meets the pod (no longer new). The pick is the
 * planting (D225).
 */
export function PodCard({ s, cell, actions }: PodCardProps) {
  const clearing = spotAt(s, cell.spot).clearing!;
  const seeds = clearing.pod ?? [clearing.seedling];
  const lookalikes = seeds.map((seed) => lookalikeOf(s, seed));
  useEffect(() => actions.meetSeedling(cell.spot), []);
  return (
    <>
      <DetailsHead tone="friend" title={cell.names.join(' and ')} titleNode={<ParentsName names={cell.names} />} face={<SeedShell />}
        sub={seedlingKindText(cell.seedling.plant)} />
      <div className="details-body">
        <PodPick pod={seeds} lookalikes={lookalikes} line={seeds.length > 1 ? undefined : RAISE_THIS_ONE} blocked={null} onBlocked={actions.blockedTap}
          onPick={(i) => actions.plantSeed(cell.spot, clearing.pod ? i : undefined)} />
        {canDrift(s, cell.spot) && <DriftButton onDrift={() => actions.letDrift(cell.spot)} />}
      </div>
    </>
  );
}

/** `Let them all drift` · `Off on the wind, to grow somewhere else` (D228; light, never a loss). */
const DriftButton = ({ onDrift }: { onDrift(): void }) => (
  <button className="wide" data-action="let-drift" onClick={onDrift}>{LET_DRIFT}<small>{DRIFT_SUB}</small></button>
);
