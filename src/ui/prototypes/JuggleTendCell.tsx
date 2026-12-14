import type { CellView } from './juggleTendView';
import type { Spot } from './walkTendWorld';

export function JuggleTendCell({ spot, view, onTap }: { spot: Spot; view: CellView; onTap(s: Spot): void }) {
  return (
    <button className={`jt-cell ${view.classes}`} data-action="juggle-cell" aria-label={view.label} onClick={() => onTap(spot)}>
      <span className="jt-icon" aria-hidden="true">{view.icon}</span>
      {view.badge && <span className="jt-badge" aria-hidden="true">{view.badge}</span>}
      {view.call && <span className="jt-call" aria-hidden="true">{view.call}</span>}
      {view.ghost && (
        <span className="jt-ghost" role="status">
          <span className="jt-ghost-face" aria-hidden="true">{view.ghost.face}</span>
          <span className="jt-ghost-name">{view.ghost.name} <em>{view.ghost.tag}</em>{view.ghost.fresh && <span title="New to the book"> 📖</span>}</span>
          <span className="jt-ghost-line">{view.ghost.line}</span>
        </span>
      )}
      {view.bubble && <span className="jt-bubble" role="status" style={{ animationDuration: `${view.bubbleMs}ms` }}>{view.bubble}</span>}
    </button>
  );
}
