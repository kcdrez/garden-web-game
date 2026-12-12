import { STAGE_MOMENTS, type Lean } from '../../game/content';

/** What a friend's raise left on their card for good: how they lean, and what they love (either may be missing). */
export function TraitLines({ lean, loves }: { lean?: Lean; loves?: string }) {
  if (!lean && !loves) return null;
  return (
    <div className="details-box" data-role="traits">
      {lean && <p className="details-row" data-role="lean">{STAGE_MOMENTS.leans[lean].card}</p>}
      {loves && <p className="details-row" data-role="loves">{STAGE_MOMENTS.lovesCard.replace('{thing}', loves)}</p>}
    </div>
  );
}
