import type { ReactNode } from 'react';

/** A lock line (#62): 🔒 and one sentence saying what opens this; screen readers hear "Locked:" first. */
export const LockLine = ({ children }: { children: ReactNode }) => (
  <p className="unlock-hint"><span aria-hidden="true"><span className="ic">🔒</span> </span><span className="sr-only">Locked: </span>{children}</p>
);
