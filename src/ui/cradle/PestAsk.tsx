import { useEffect } from 'react';
import { PESTS, type PestKind } from '../../game/content';
import { pestOutcomeLines, sendHelperText } from './labels';

type PestAskProps = { kind: PestKind; seen: boolean; ignored: boolean; first: boolean; helperBusyMs: number; onSee(): void; onTend(): void; onIgnore(): void };

/** A pest on the friend: what they say (the player sees it, so it's seen), both outcomes up front (3A), a first-time-safe note (3C), and one tap to send the one helper (busy a while; batch 3). */
export function PestAsk({ kind, seen, ignored, first, helperBusyMs, onSee, onTend, onIgnore }: PestAskProps) {
  useEffect(() => {
    if (!seen) onSee();
  });
  return (
    <div className="details-box" data-role="pest">
      <p className="details-row">{PESTS.kinds[kind].icon} {PESTS.kinds[kind].line}</p>
      {pestOutcomeLines().map((line) => <p key={line} className="details-row muted" data-role="pest-outcome">{line}</p>)}
      {first && <p className="details-note" data-role="pest-safe">{PESTS.outcomes.firstTime}</p>}
      {ignored ? <p className="details-row" data-role="pest-ignored">{PESTS.outcomes.ignored}</p> : (
        <>
          <button className="wide" data-action="tend" disabled={helperBusyMs > 0} onClick={onTend}>{sendHelperText(kind, helperBusyMs)}</button>
          <button className="wide" data-action="ignore-pest" onClick={() => onIgnore()}>{PESTS.outcomes.ignoreButton}</button>
        </>
      )}
    </div>
  );
}
