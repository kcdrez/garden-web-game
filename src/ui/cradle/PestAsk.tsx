import { useEffect } from 'react';
import { PESTS, type PestKind } from '../../game/content';
import { sendHelperText } from './labels';

type PestAskProps = { kind: PestKind; seen: boolean; helperBusyMs: number; onSee(): void; onTend(): void };

/** A pest on the friend: what they say (the player sees it, so it's seen), and one tap to send the one helper (busy a while; batch 3). */
export function PestAsk({ kind, seen, helperBusyMs, onSee, onTend }: PestAskProps) {
  useEffect(() => {
    if (!seen) onSee();
  });
  return (
    <div className="details-box" data-role="pest">
      <p className="details-row">{PESTS.kinds[kind].icon} {PESTS.kinds[kind].line}</p>
      <button className="wide" data-action="tend" disabled={helperBusyMs > 0} onClick={onTend}>{sendHelperText(kind, helperBusyMs)}</button>
    </div>
  );
}
