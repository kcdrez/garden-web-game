import type { ReactNode } from 'react';
import { NewMark } from '../common/NewMark';

type DetailsBoxProps = { title: ReactNode; tone?: 'friend' | ''; role?: string; fresh?: boolean; children?: ReactNode };

/** A titled box inside a details popover ("Pip's gift", "Care", "Next step"); `fresh`: a `New` pill on its edge. */
export const DetailsBox = ({ title, tone = '', role, fresh = false, children }: DetailsBoxProps) => (
  <div className={`details-box ${tone}`} data-role={role}>
    {fresh && <NewMark />}
    <h4>{title}</h4>
    {children}
  </div>
);
