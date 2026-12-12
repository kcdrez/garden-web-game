import { PESTS, STAGE_MOMENTS, type Drinks, type Lean, type PestKind } from '../../game/content';

type TraitLinesProps = { lean?: Lean; loves?: string; marks?: readonly PestKind[]; drinks?: Drinks };

/** What a friend's raise left on their card for good: how they lean, what they love, and what they lived through (any may be missing). */
export function TraitLines({ lean, loves, marks = [], drinks }: TraitLinesProps) {
  if (!lean && !loves && !drinks && !marks.length) return null;
  return (
    <div className="details-box" data-role="traits">
      {lean && <p className="details-row" data-role="lean">{STAGE_MOMENTS.leans[lean].card}</p>}
      {loves && <p className="details-row" data-role="loves">{STAGE_MOMENTS.lovesCard.replace('{thing}', loves)}</p>}
      {drinks && <p className="details-row" data-role="drinks">{PESTS.drinks[drinks]}</p>}
      {marks.map((kind) => <p key={kind} className="details-row" data-role="mark">{PESTS.kinds[kind].mark}</p>)}
    </div>
  );
}
