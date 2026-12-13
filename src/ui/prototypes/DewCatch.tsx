import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { MODES, type DropKind, type Mode } from './dewCatchKinds';
import { DewModeStrip } from './DewModeStrip';
import { DewResultCard } from './DewResultCard';
import { DewStage } from './DewStage';
import { DewTallyFoot } from './DewTallyFoot';
import { DewTapStage } from './DewTapStage';
import { totalVisits, useDewTally } from './useDewTally';
import type { DewEvent } from './useDewCatchLoop';

/** [PLACEHOLDER: wording] Said after a miss: kind, no penalty. */
const SOAK_NOTE = 'That one soaked into the garden. More are coming.';

type Visit = { key: number; mode: Mode; result: { kind: DropKind | null } | null; finds: number; soaked: boolean };

/** Locks the page behind the overlay: no scroll, no pull-to-refresh, while it is open. */
function useLockedPage() {
  useEffect(() => {
    const { overflow, overscrollBehavior } = document.body.style;
    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'none';
    return () => { document.body.style.overflow = overflow; document.body.style.overscrollBehavior = overscrollBehavior; };
  }, []);
}

/**
 * The dew need, three ways (Tap, Catch, Pick): a throwaway comparison test opened from the Dev panel. It reads and writes
 * no game state and no game save; only its own tally key. One visit = one completed need. The loops run outside React.
 */
export function DewCatch({ onClose }: { onClose(): void }) {
  const { tally, recordVisit, recordSoak, recordFind, reset } = useDewTally();
  const [visit, setVisit] = useState<Visit>({ key: 0, mode: 'tap', result: null, finds: 0, soaked: false });
  useLockedPage();
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onClose]);

  const { mode } = visit;
  const begin = useCallback((next: Mode) => setVisit((v) => ({ key: v.key + 1, mode: next, result: null, finds: 0, soaked: false })), []);
  const complete = useCallback((kind: DropKind | null) => {
    recordVisit(mode);
    setVisit((v) => ({ ...v, result: { kind } }));
  }, [mode, recordVisit]);
  const onEvent = useCallback((e: DewEvent) => {
    if (e.type === 'done') complete(e.kind);
    else if (e.type === 'find') { recordFind(); setVisit((v) => ({ ...v, finds: v.finds + 1 })); }
    else { recordSoak(); setVisit((v) => ({ ...v, soaked: true })); }
  }, [complete, recordFind, recordSoak]);

  const hint = MODES.find((m) => m.id === mode)!.hint;
  const note = visit.result ? '' : visit.soaked ? SOAK_NOTE : hint;
  const number = totalVisits(tally) + (visit.result ? 0 : 1);
  return createPortal(
    <div className="dew-overlay" role="dialog" aria-modal="true" aria-label="Dew need (test)">
      <header className="dew-head">
        <span className="dew-tag" data-visit>Visit {number}</span>
        <button className="dew-close" data-action="dew-close" onClick={onClose} autoFocus>✕ Close</button>
      </header>
      <DewModeStrip mode={mode} onMode={(m) => (m !== mode || visit.result) && begin(m)} />
      <div className="dew-stage">
        {mode === 'tap'
          ? <DewTapStage key={visit.key} onTap={() => complete(null)} done={!!visit.result} />
          : <DewStage key={visit.key} mode={mode} onEvent={onEvent} />}
        <p className="dew-note" role="status">{note}</p>
        {visit.result && <DewResultCard mode={mode} kind={visit.result.kind} finds={visit.finds} onNext={() => begin(mode)} />}
      </div>
      <DewTallyFoot tally={tally} onReset={reset} />
    </div>,
    document.body,
  );
}
