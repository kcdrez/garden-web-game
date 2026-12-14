import { useCallback, useState } from 'react';
import { JuggleTend } from './JuggleTend';

/** The Dev panel's button for the juggle-and-tend test. Stays mounted while the panel is closed so the overlay survives. */
export function JuggleTendRow({ shown }: { shown: boolean }) {
  const [on, setOn] = useState(false);
  const close = useCallback(() => setOn(false), []);
  return (
    <>
      {shown && (
        <div className="dev-row">
          <span className="muted">Test</span>
          <button data-action="juggle-tend" onClick={() => setOn(true)}>🗣️ Juggle and tend (test)</button>
        </div>
      )}
      {on && <JuggleTend onClose={close} />}
    </>
  );
}
