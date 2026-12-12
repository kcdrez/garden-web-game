import { STAGE_MOMENTS, type Lean } from '../../game/content';

const LEANS: readonly Lean[] = ['sun', 'shade'];

/** The leaves stage's one question, two taps to pick from: the answer is theirs for good (batch 2; no nag, no lean if skipped). */
export const LeanAsk = ({ onLean }: { onLean(lean: Lean): void }) => (
  <div className="details-box" data-role="lean-ask">
    <p className="details-row">{STAGE_MOMENTS.leanAsk}</p>
    {LEANS.map((lean) => (
      <button key={lean} className="wide" data-action="lean" data-lean={lean} onClick={() => onLean(lean)}>
        {STAGE_MOMENTS.leans[lean].button}
      </button>
    ))}
  </div>
);
