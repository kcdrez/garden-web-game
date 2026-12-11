import type { Seedling } from '../../game/hatch';
import type { Actions, Blocked } from '../actions/types';
import { BlockedButton } from '../common/BlockedButton';
import { PlantFace } from '../PlantFace';
import { SEEDS_FULL, SEEDS_FULL_HINT } from './labels';
import { looksLikeText, PICK_ONE, seedWords } from './podLabels';

type PodPickProps = { pod: Seedling[]; lookalikes?: (string | null)[]; line?: string; blocked: Blocked | null; onPick(seed: number): void; onBlocked: Actions['blockedTap'] };

/** With the tray full, a seed's tap says so: `Your seeds are full` · `Plant one to make room` (it waits here, nothing lost). */
export const SEEDS_FULL_BLOCK: Blocked = { why: { title: SEEDS_FULL, sub: SEEDS_FULL_HINT } };

/**
 * An opened pod (D221): its seeds, one per cell of the square, each with its words, under `line`; tapping one raises it
 * and the others drift off (D223); `lookalikes` names the friend each seed looks like (D231). [PLACEHOLDER: the pod's look and the drawn grid wait for the UI/UX pass, D215]
 */
export function PodPick({ pod, lookalikes, line = PICK_ONE, blocked, onPick, onBlocked }: PodPickProps) {
  return (
    <div>
      <p className="family-says" data-role="pick-one">{line}</p>
      <div className="who-rests-grid partners" data-role="pod">
        {pod.map((seed, i) => <PodSeed key={i} seed={seed} lookalike={lookalikes?.[i] ?? null} blocked={blocked} onPick={() => onPick(i)} onBlocked={onBlocked} />)}
      </div>
    </div>
  );
}

type PodSeedProps = { seed: Seedling; lookalike: string | null; blocked: Blocked | null; onPick(): void; onBlocked: Actions['blockedTap'] };

/** One seed of the pod: its face and words (`Carries spots`), and `Looks like Thimble` for a repeat (D231). */
const PodSeed = ({ seed, lookalike, blocked, onPick, onBlocked }: PodSeedProps) => (
  <BlockedButton data-action="pick-seed" blocked={blocked} onBlocked={onBlocked} onClick={onPick}>
    <span className="plot-icon"><PlantFace plant={seed.plant} colour={seed.colour} pattern={seed.pattern} stage="grown" /></span>
    {seed.copies ? seedWords(seed.copies) : null}
    {lookalike && <small data-role="looks-like">{looksLikeText(lookalike)}</small>}
  </BlockedButton>
);
