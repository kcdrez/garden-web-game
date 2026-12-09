import * as Popover from '@radix-ui/react-popover';
import type { ReactNode } from 'react';
import { EditableTitle } from './EditableTitle';

type DetailsHeadProps = {
  face: ReactNode;
  title: string;
  sub?: string;
  tone?: 'friend' | '';
  /** A name you can change: the title gets a ✏️ (KC #27). `role` tags it for tests and tools. */
  rename?: { onRename(name: string): boolean; role: string };
};

/** The popover's header: her face, name (✏️ to rename, if it can be) and a subline, and ✕. Rose for friends and mothers. */
export const DetailsHead = ({ face, title, sub, tone = '', rename }: DetailsHeadProps) => (
  <div className={`details-head ${tone}`}>
    <span className="details-hero" aria-hidden="true">{face}</span>
    <div className="details-head-text">
      {rename ? <EditableTitle name={title} {...rename} /> : <Popover.Title className="details-title" tabIndex={-1}>{title}</Popover.Title>}
      {sub && <p className="details-sub">{sub}</p>}
    </div>
    <Popover.Close className="details-close" data-action="close-details" aria-label="Close">✕</Popover.Close>
  </div>
);
