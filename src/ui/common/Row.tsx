import type { ReactNode } from 'react';

/** A row in a side panel tab. */
export const Row = ({ children, cls = '', tip }: { children: ReactNode; cls?: string; tip?: string }) => (
  <div className={`row${cls ? ` ${cls}` : ''}`} title={tip}>{children}</div>
);
