import { useEffect, useState } from 'react';
import { modeLetter } from './dewCatchKinds';
import type { DewTally } from './useDewTally';

/** The dev tally: how many times each mode was chosen, the last visits as letters, and a two-step reset. */
export function DewTallyFoot({ tally, onReset }: { tally: DewTally; onReset(): void }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const id = setTimeout(() => setArmed(false), 3000);
    return () => clearTimeout(id);
  }, [armed]);
  const press = () => { if (armed) { onReset(); setArmed(false); } else setArmed(true); };
  const { visits } = tally;
  return (
    <footer className="dew-foot">
      <p className="dew-tally" data-tally>Tap {visits.tap} · Catch {visits.catch} · Pick {visits.pick}</p>
      <p className="dew-recent" data-recent aria-label="Latest visits">
        {tally.recent.map((m, i) => <span key={i} className="dew-letter">{modeLetter(m)}</span>)}
      </p>
      <p className="muted" data-extras>Soaked in {tally.soaked} · Finds {tally.finds}</p>
      <button className="text-link" data-action="dew-reset" onClick={press}>{armed ? 'Tap again to clear' : 'Reset tally'}</button>
    </footer>
  );
}
