import { useCallback, useState } from 'react';
import { CompanyGarden } from './CompanyGarden';

/** The Dev panel's button for the company garden test. Stays mounted while the panel is closed so the overlay survives. */
export function CompanyGardenRow({ shown }: { shown: boolean }) {
  const [on, setOn] = useState(false);
  const close = useCallback(() => setOn(false), []);
  return (
    <>
      {shown && (
        <div className="dev-row">
          <span className="muted">Test</span>
          <button data-action="company-garden" onClick={() => setOn(true)}>🪑 Company garden (test)</button>
        </div>
      )}
      {on && <CompanyGarden onClose={close} />}
    </>
  );
}
