import { IconText } from '../common/IconText';
import type { DropKind, Mode } from './dewCatchKinds';
import { resultFor } from './dewCatchKinds';

/** What the friend got from this visit: the mark (icon and word, no numbers), the dew, and a way to the next visit. */
export function DewResultCard({ mode, kind, finds, onNext }: { mode: Mode; kind: DropKind | null; finds: number; onNext(): void }) {
  const r = resultFor(mode, kind);
  return (
    <div className="dew-result" role="status" data-result>
      <span className="dew-result-icon" aria-hidden="true">{r.mark.icon}</span>
      <h2>{r.mark.name}</h2>
      <p className="muted">{r.name}</p>
      <p>{r.words}</p>
      {finds > 0 && <p><IconText text="✨ A small find in the dew." /></p>}
      <button className="primary" data-action="dew-next" onClick={onNext} autoFocus>Next visit</button>
    </div>
  );
}
