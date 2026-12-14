import { useCallback, useState } from 'react';
import { DiscoveryTest } from './DiscoveryTest';

/** The Dev panel's button for the discovery test. Stays mounted while the panel is closed so the overlay survives. */
export function DiscoveryTestRow({ shown }: { shown: boolean }) {
  const [on, setOn] = useState(false);
  const close = useCallback(() => setOn(false), []);
  return (
    <>
      {shown && (
        <div className="dev-row">
          <span className="muted">Test</span>
          <button data-action="discovery-test" onClick={() => setOn(true)}>🐝 Discovery (test)</button>
        </div>
      )}
      {on && <DiscoveryTest onClose={close} />}
    </>
  );
}
