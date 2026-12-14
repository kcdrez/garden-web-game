import { useCallback, useState } from 'react';
import { WalkTend } from './WalkTend';

/** The Dev panel's button for the walk-and-tend test. Stays mounted while the panel is closed so the overlay survives. */
export function WalkTendRow({ shown }: { shown: boolean }) {
  const [on, setOn] = useState(false);
  const close = useCallback(() => setOn(false), []);
  return (
    <>
      {shown && (
        <div className="dev-row">
          <span className="muted">Test</span>
          <button data-action="walk-tend" onClick={() => setOn(true)}>🧑‍🌾 Walk and tend (test)</button>
        </div>
      )}
      {on && <WalkTend onClose={close} />}
    </>
  );
}
