import { useEffect, useState } from 'react';

/** Stays `shown` for `ms` after `on` turns off, with `lingering` true meanwhile (a line that fades, a card that slides out). */
export function useLinger(on: boolean, ms: number): { shown: boolean; lingering: boolean } {
  const [held, setHeld] = useState(on);
  useEffect(() => {
    if (on) {
      setHeld(true);
      return;
    }
    const t = setTimeout(() => setHeld(false), ms);
    return () => clearTimeout(t);
  }, [on, ms]);
  return { shown: on || held, lingering: !on && held };
}
