import { useCallback, useState } from 'react';
import { DewCatch } from './DewCatch';

/** The Dev panel's button for the dew-catch feel test. Stays mounted while the panel is closed so the overlay survives. */
export function DewCatchRow({ shown }: { shown: boolean }) {
  const [on, setOn] = useState(false);
  const close = useCallback(() => setOn(false), []);
  return (
    <>
      {shown && (
        <div className="dev-row">
          <span className="muted">Test</span>
          <button data-action="dew-catch" onClick={() => setOn(true)}>💧 Dew catch (test)</button>
        </div>
      )}
      {on && <DewCatch onClose={close} />}
    </>
  );
}
