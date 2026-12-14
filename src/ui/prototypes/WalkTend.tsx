import { useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { WalkTendCell, plantWant } from './WalkTendCell';
import { useWalkTally } from './useWalkTally';
import { useWalkTend } from './useWalkTend';
import { COLS, ROWS, TOOLS } from './walkTendWorld';

const SPOTS = Array.from({ length: COLS * ROWS }, (_, i) => ({ col: i % COLS, row: Math.floor(i / COLS) }));

/**
 * Walk-and-tend (D308-D311): a throwaway test, opened from the Dev panel. A gardener walks the grid on tap and tends
 * plants with one tool at a time. It reads and writes no game state; only its own tally key.
 */
export function WalkTend({ onClose }: { onClose(): void }) {
  const { tally, add, reset } = useWalkTally();
  const countSteps = useCallback((n: number) => add('steps', n), [add]);
  const countTend = useCallback(() => add('tends'), [add]);
  const { at, walkMs, tool, wants, note, walkTo } = useWalkTend(countSteps, countTend);
  useEffect(() => { add('visits'); }, [add]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onClose]);

  const gardener = { left: `${(at.col / COLS) * 100}%`, top: `${(at.row / ROWS) * 100}%`, transitionDuration: `${walkMs}ms` };
  return createPortal(
    <div className="wt-overlay" role="dialog" aria-modal="true" aria-label="Walk and tend (test)">
      <header className="wt-head">
        <span className="wt-tag">Dawn · visit {tally.visits}</span>
        <span className="wt-tool" data-tool>{tool ? `${TOOLS[tool].emoji} ${TOOLS[tool].label}` : 'Hands empty'}</span>
        <button className="wt-close" data-action="walk-close" onClick={onClose} autoFocus>✕ Close</button>
      </header>
      <div className="wt-field">
        <div className="wt-grid">
          {SPOTS.map((s) => <WalkTendCell key={`${s.col}${s.row}`} spot={s} want={plantWant(s, wants)} onTap={walkTo} />)}
          <span className={`wt-gardener${walkMs ? ' walking' : ''}`} style={gardener} aria-hidden="true">🧑‍🌾</span>
        </div>
      </div>
      <p className="wt-note" role="status">{note}</p>
      <footer className="wt-foot">
        <span className="muted">{tally.steps} cells walked · {tally.tends} tended</span>
        <button data-action="walk-reset" onClick={reset}>Reset tally</button>
      </footer>
    </div>,
    document.body,
  );
}
