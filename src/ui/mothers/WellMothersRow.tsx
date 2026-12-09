import { useState } from 'react';
import type { GameState } from '../../game/state';
import { wellMothers } from '../../game/wellMothers';
import { nextToDrinkText, plantingShareText } from './labels';

/**
 * `mothers N of M drinking` on the well; "More info" shows the upkeep per mother, the planting
 * share, and who drinks or naps next.
 */
export function WellMothersRow({ s, now }: { s: GameState; now: number }) {
  const [open, setOpen] = useState(false);
  if (!s.mothers?.length) return null;
  const w = wellMothers(s, now);
  return (
    <div className="row well-mothers" data-role="well-mothers">
      <span className="stack">mothers {w.drinking} of {w.total} drinking
        <span className="muted">−{w.upkeepAll} 💧/hr from the flow</span>
      </span>
      <button className={open ? 'selected' : ''} data-action="well-mothers-details" aria-expanded={open}
        onClick={() => setOpen(!open)}>
        More info {open ? '▾' : '▸'}
      </button>
      {open && (
        <span className="friend-details" data-role="well-mothers-details">
          <span>Each drinking mother: {w.upkeepEach} 💧/hr. Napping and resting cost nothing.</span>
          <span>{plantingShareText(w)}</span>
          <span>{nextToDrinkText(w)}</span>
        </span>
      )}
    </div>
  );
}
