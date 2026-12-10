import * as Popover from '@radix-ui/react-popover';
import { useState, type ReactNode } from 'react';
import { NameField } from '../common/NameField';
import { EditableTitle } from './EditableTitle';
import { IconText } from '../common/IconText';

type Rename = { onRename(name: string): boolean; role: string };

type DetailsHeadProps = {
  face: ReactNode;
  title: string;
  sub?: ReactNode;
  /** A line across the whole head band, under face and name (a kept plant's personality, W1). */
  note?: string;
  tone?: 'friend' | '';
  /** A name you can change: the title gets a ✏️ (KC #27). `role` tags it for tests and tools. */
  rename?: Rename;
};

/**
 * The popover's header: her face, name (✏️ to rename, if it can be) and a subline, and ✕; `note` goes
 * across the band under them. Rose for kept plants. Renaming puts the field on its own row across
 * the head (#81), so a name fits.
 */
export function DetailsHead({ face, title, sub, note, tone = '', rename }: DetailsHeadProps) {
  const [renaming, setRenaming] = useState(false);
  return (
    <div className={`details-head ${tone}${renaming ? ' renaming' : ''}`}>
      <span className="details-hero" aria-hidden="true">{face}</span>
      <div className="details-head-text">
        {rename
          ? <EditableTitle name={title} editing={renaming} onEdit={() => setRenaming(true)} role={rename.role} />
          : <Popover.Title className="details-title" tabIndex={-1}>{title}</Popover.Title>}
        {sub && <p className="details-sub">{sub}</p>}
      </div>
      <Popover.Close className="details-close" data-action="close-details" aria-label="Close">✕</Popover.Close>
      {rename && renaming && <RenameField name={title} rename={rename} onDone={() => setRenaming(false)} />}
      {note && <p className="details-head-note"><IconText text={note} /></p>}
    </div>
  );
}

/** The rename field: Save (or Enter) keeps a valid name; Cancel (or Esc) leaves it as it was. */
const RenameField = ({ name, rename, onDone }: { name: string; rename: Rename; onDone(): void }) => (
  <NameField initial={name} label="Their name" confirm="Save" cancel="Cancel" role={rename.role}
    onSave={(typed) => rename.onRename(typed) && onDone()} onCancel={onDone} />
);
