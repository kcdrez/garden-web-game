import type { ReactNode } from 'react';

/** A titled box inside a details popover ("Her gift", "Petals", "Next step"). */
export const DetailsBox = ({ title, tone = '', role, children }: { title: string; tone?: 'friend' | ''; role?: string; children: ReactNode }) => (
  <div className={`details-box ${tone}`} data-role={role}>
    <h4>{title}</h4>
    {children}
  </div>
);
