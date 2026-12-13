import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CAN_FULL_AT, CATCH_WIDTH } from './dewCatchTuning';
import { useDewCatchLoop, type DewReport } from './useDewCatchLoop';

const FX_POOL = 3;
const SPARKS = [0, 1, 2, 3, 4, 5];
const PIPS = Array.from({ length: CAN_FULL_AT }, (_, i) => i);

/** Locks the page behind the overlay: no scroll, no pull-to-refresh, while it is open. */
function useLockedPage() {
  useEffect(() => {
    const { overflow, overscrollBehavior } = document.body.style;
    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'none';
    return () => { document.body.style.overflow = overflow; document.body.style.overscrollBehavior = overscrollBehavior; };
  }, []);
}

/** The five little drops that show how full the can is. */
const Pips = ({ fill }: { fill: number }) => (
  <span className="dew-pips" aria-hidden="true">
    {PIPS.map((i) => <span key={i} className={`dew-pip${i < fill ? ' lit' : ''}`}>💧</span>)}
  </span>
);

/** A splash, ripple, sparkle or puff: one pooled element, moved and restarted by the loop. */
const Fx = () => (
  <div className="dew-fx" data-fx aria-hidden="true">
    <span className="ring" />
    <span className="ring two" />
    {SPARKS.map((i) => <span key={i} className="spark" style={{ '--a': `${i * 60 + 15}deg` } as React.CSSProperties} />)}
    <span className="puff" /><span className="puff b" /><span className="puff c" />
    <span className="wet" />
  </div>
);

/**
 * Dew catch: a throwaway feel test (a drop falls, slide the can under it). Opened from the Dev panel; it reads and writes
 * no game state and no save. The loop runs outside React (useDewCatchLoop); this only shows the counts it reports.
 */
export function DewCatch({ onClose }: { onClose(): void }) {
  const area = useRef<HTMLDivElement>(null);
  const [report, setReport] = useState<DewReport>({ caught: 0, fill: 0, full: false });
  const onReport = useCallback((r: DewReport) => setReport(r), []);
  useLockedPage();
  useDewCatchLoop(area, onReport);
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onClose]);
  const note = report.full ? 'The can is full. Lovely!' : report.caught === 0 ? 'Slide the can to catch the dew.' : '';
  return createPortal(
    <div className="dew-overlay" role="dialog" aria-modal="true" aria-label="Dew catch (test)">
      <div className="dew-area" ref={area}>
        <div className="dew-drop" data-drop aria-hidden="true">💧</div>
        <div className="dew-can" data-can style={{ '--catch-w': `${CATCH_WIDTH}px` } as React.CSSProperties} aria-hidden="true">
          <div className="dew-can-body"><span className="dew-can-glyph">🪣</span></div>
        </div>
        <div className="dew-ground" data-ground aria-hidden="true" />
        {Array.from({ length: FX_POOL }, (_, i) => <Fx key={i} />)}
      </div>
      <header className="dew-head">
        <span className="dew-tag">Caught: {report.caught}</span>
        <Pips fill={report.fill} />
        <button className="dew-close" data-action="dew-close" onClick={onClose} autoFocus>✕ Close</button>
      </header>
      <p className="dew-note" role="status">{note}</p>
    </div>,
    document.body,
  );
}
