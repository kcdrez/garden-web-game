import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CompanyArrival } from './CompanyArrival';
import { CompanySeat } from './CompanySeat';
import { moodAt } from './companyRules';
import { emptySeat } from './companyStore';
import { dawnLabel } from './companyView';
import { useCompanyGarden } from './useCompanyGarden';

/**
 * Company garden test (design/proposals/2026-12-14-company-garden-slice.md): a throwaway screen opened from the Dev panel.
 * Seat four friends; the bee crosses a comfortable pair at dawn. Its own save key.
 */
export function CompanyGarden({ onClose }: { onClose(): void }) {
  const g = useCompanyGarden();
  const [open, setOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onClose]);

  const { store } = g;
  const arrival = store.arrival;
  const mustSend = !!arrival && emptySeat(store) < 0;
  const doReset = () => { g.reset(); setConfirming(false); };
  return createPortal(
    <div className="dc-overlay" role="dialog" aria-modal="true" aria-label="Company garden test">
      <header className="dc-head">
        <span className="dc-tag">Company garden (test)</span>
        <button data-action="cg-fast" className={g.fast ? 'selected' : ''} onClick={g.toggleFast}>×60</button>
        <button data-action="cg-close" onClick={onClose} autoFocus>✕ Close</button>
      </header>
      <div className="dc-body">
        <h3>Your table</h3>
        <div className="cg-row">
          {store.seats.map((f, i) => (
            <CompanySeat key={i} index={i} friend={f} mood={moodAt(store.seats, i)} held={g.held === i} open={open}
              onTap={() => g.tapSeat(i)} onDrop={(from) => g.drop(from, i)} onSend={mustSend ? () => g.sendOld(i) : undefined} />
          ))}
        </div>
        <button data-action="cg-rules" aria-pressed={open} onClick={() => setOpen(!open)}>{open ? 'Hide' : 'Show'} what each one wants</button>
        <p className="cg-hint">{dawnLabel(store, g.now)}</p>
        {arrival && <CompanyArrival arrival={arrival} hasRoom={emptySeat(store) >= 0} onSeat={g.seat} onSend={g.sendNew} />}
        {store.meadow.length > 0 && <p className="cg-hint">In the meadow: {store.meadow.map((f) => f.name).join(', ')}</p>}
      </div>
      <footer className="dc-foot">
        <button data-action="cg-morning" onClick={g.morning}>Dev: make it morning</button>
        {confirming ? (
          <>
            <span>Start over?</span>
            <button data-action="cg-reset-yes" onClick={doReset}>Yes</button>
            <button data-action="cg-reset-no" onClick={() => setConfirming(false)}>No</button>
          </>
        ) : <button data-action="cg-reset" onClick={() => setConfirming(true)}>Start over</button>}
      </footer>
    </div>,
    document.body,
  );
}
