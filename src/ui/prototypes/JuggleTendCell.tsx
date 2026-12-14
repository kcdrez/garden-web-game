import type { CellView } from './juggleTendView';
import type { Spot } from './walkTendWorld';

export function JuggleTendCell({ spot, view, onTap }: { spot: Spot; view: CellView; onTap(s: Spot): void }) {
  return (
    <button className={`jt-cell ${view.classes}`} data-action="juggle-cell" aria-label={view.label} onClick={() => onTap(spot)}>
      <span className={`jt-icon${view.mark ? ` ${view.mark}` : ''}`} aria-hidden="true">{view.icon}</span>
      {view.call && <span className="jt-call" aria-hidden="true">{view.call}</span>}
      {view.bubble && <span className="jt-bubble" role="status" style={{ animationDuration: `${view.bubbleMs}ms` }}>{view.bubble}</span>}
    </button>
  );
}
