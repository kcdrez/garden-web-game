import type { Seedling } from '../../game/hatch';
import type { Actions, Blocked } from '../actions/types';
import { BlockedButton } from '../common/BlockedButton';
import { PlantFace } from '../PlantFace';
import { SEEDS_FULL, SEEDS_FULL_HINT } from './labels';
import { PICK_ONE, seedWords } from './podLabels';

type PodPickProps = { pod: Seedling[]; spot: number; full: boolean; actions: Actions };

/** With the tray full, a seed's tap says so: `Your seeds are full` · `Plant one to make room` (it waits here, nothing lost). */
const FULL: Blocked = { why: { title: SEEDS_FULL, sub: SEEDS_FULL_HINT } };

/**
 * An opened pod (D221): its four seeds, one per cell of the square, each with its words; tapping one raises it (in place
 * of Take) and the others drift off (D223). [PLACEHOLDER: the pod's look and the drawn grid wait for the UI/UX pass, D215]
 */
export function PodPick({ pod, spot, full, actions }: PodPickProps) {
  const blocked = full ? FULL : null;
  return (
    <div>
      <p className="family-says" data-role="pick-one">{PICK_ONE}</p>
      <div className="who-rests-grid partners" data-role="pod">
        {pod.map((seed, i) => (
          <PodSeed key={i} seed={seed} blocked={blocked} onPick={() => actions.takeSeedling(spot, i)} onBlocked={actions.blockedTap} />
        ))}
      </div>
    </div>
  );
}

type PodSeedProps = { seed: Seedling; blocked: Blocked | null; onPick(): void; onBlocked: Actions['blockedTap'] };

/** One seed of the pod: its face and words (`Carries spots`). */
const PodSeed = ({ seed, blocked, onPick, onBlocked }: PodSeedProps) => (
  <BlockedButton data-action="pick-seed" blocked={blocked} onBlocked={onBlocked} onClick={onPick}>
    <span className="plot-icon"><PlantFace plant={seed.plant} colour={seed.colour} pattern={seed.pattern} stage="grown" /></span>
    {seed.copies ? seedWords(seed.copies) : null}
  </BlockedButton>
);
