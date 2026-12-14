import { useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { JuggleTendCell } from './JuggleTendCell';
import { COLS, ROWS } from './juggleTendWorld';
import { useJuggleVisit } from './juggleTendStore';
import { cellView, heldLabel } from './juggleTendView';
import { useJuggleTend } from './useJuggleTend';

const SPOTS = Array.from({ length: COLS * ROWS }, (_, i) => ({ col: i % COLS, row: Math.floor(i / COLS) }));

/**
 * Juggle-and-tend (Option E): a throwaway test, opened from the Dev panel. Friends call out in their own voices; you pick
 * the order and run one slow errand (sprigs, a bee, a seed) between them. No score, no bars, nothing is ever lost.
 */
export function JuggleTend({ onClose }: { onClose(): void }) {
  const visit = useJuggleVisit();
  const { at, walkMs, garden, walkTo } = useJuggleTend();
  const close = useCallback((e: KeyboardEvent) => e.key === 'Escape' && onClose(), [onClose]);
  useEffect(() => {
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [close]);

  const gardener = { left: `${(at.col / COLS) * 100}%`, top: `${(at.row / ROWS) * 100}%`, transitionDuration: `${walkMs}ms` };
  return createPortal(
    <div className="wt-overlay" role="dialog" aria-modal="true" aria-label="Juggle and tend (test)">
      <header className="wt-head">
        <span className="wt-tag">Calls · visit {visit}</span>
        <span className="wt-tool" data-tool>{heldLabel(garden.held)}</span>
        <button className="wt-close" data-action="juggle-close" onClick={onClose} autoFocus>✕ Close</button>
      </header>
      <div className="wt-field">
        <div className="jt-grid">
          {SPOTS.map((s) => <JuggleTendCell key={`${s.col}${s.row}`} spot={s} view={cellView(s, garden)} onTap={walkTo} />)}
          <span className={`jt-gardener${walkMs ? ' walking' : ''}`} style={gardener} aria-hidden="true">🧑‍🌾</span>
        </div>
      </div>
      <p className="wt-note" role="status">{garden.note}</p>
    </div>,
    document.body,
  );
}
