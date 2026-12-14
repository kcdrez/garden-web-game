import { createPortal } from 'react-dom';
import { DEV_TOOLS } from '../../mode';
import { JuggleTendCell } from './JuggleTendCell';
import { JuggleTendEnd } from './JuggleTendEnd';
import { COLS, DAY_MS, ROWS } from './juggleTendWorld';
import { STEP_MS } from './walkTendWorld';
import { useJuggleVisit } from './juggleTendStore';
import { JuggleTendSky } from './JuggleTendSky';
import { cellView, ghostFor, heldLabel, hintText, isDusk } from './juggleTendView';
import { useJuggleKeys } from './useJuggleKeys';
import { useJuggleTend } from './useJuggleTend';

const SPOTS = Array.from({ length: COLS * ROWS }, (_, i) => ({ col: i % COLS, row: Math.floor(i / COLS) }));

/**
 * Juggle-and-tend (Option A, a day with a price): a throwaway test, opened from the Dev panel. A ~2 minute day of calls
 * you cannot all answer; help friends, carry pollen between two glowing ones, and a seedling grows. Nothing is ever lost.
 */
export function JuggleTend({ onClose }: { onClose(): void }) {
  const visit = useJuggleVisit();
  const { at, moving, garden, walkTo, nudge, act, startNextDay } = useJuggleTend();
  useJuggleKeys(nudge, act, onClose);
  const secondsLeft = Math.max(0, Math.ceil((DAY_MS - garden.elapsedMs) / 1000));

  const ghost = ghostFor(garden, at, moving);
  const gardener = { left: `${(at.col / COLS) * 100}%`, top: `${(at.row / ROWS) * 100}%`, transitionDuration: `${STEP_MS}ms` };
  return createPortal(
    <div className="wt-overlay" role="dialog" aria-modal="true" aria-label="Juggle and tend (test)">
      <header className="wt-head">
        <span className="wt-tag">Day {garden.day} · visit {visit}</span>
        {DEV_TOOLS && <span className="wt-tag" data-dev-seconds>{secondsLeft}s left</span>}
        <span className="wt-tool" data-tool>{heldLabel(garden)}</span>
        <button className="wt-close" data-action="juggle-close" onClick={onClose} autoFocus>✕ Close</button>
      </header>
      <JuggleTendSky garden={garden} />
      <div className="wt-field">
        <div className={`jt-grid${isDusk(garden) ? ' dusk' : ''}`}>
          {SPOTS.map((s) => <JuggleTendCell key={`${s.col}${s.row}`} spot={s} view={cellView(s, garden, ghost)} onTap={walkTo} />)}
          <span className={`jt-gardener${moving ? ' walking' : ''}`} style={gardener} aria-hidden="true">🧑‍🌾</span>
        </div>
      </div>
      {garden.phase === 'end' && <JuggleTendEnd result={garden.result} onNext={startNextDay} />}
      <p className="wt-note jt-hint" data-act-hint>{hintText(garden, at, moving)}</p>
      <p className="wt-note" role="status">{garden.note}</p>
    </div>,
    document.body,
  );
}
