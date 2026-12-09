import * as Popover from '@radix-ui/react-popover';
import { useState } from 'react';
import { NameField } from '../common/NameField';

type EditableTitleProps = {
  name: string;
  /** Save a new name; false (the reason is shown) keeps the field open. */
  onRename(name: string): boolean;
  /** Tags the ✏️ button and the field for tests and tools. */
  role: string;
};

/** A popover title with a ✏️ pencil beside it (KC #27): tap it and the name becomes a field in place. */
export function EditableTitle({ name, onRename, role }: EditableTitleProps) {
  const [editing, setEditing] = useState(false);
  const save = (typed: string) => {
    if (onRename(typed)) setEditing(false);
  };
  if (editing) return <NameField initial={name} label="Friend's name" confirm="Save" onSave={save} onCancel={() => setEditing(false)} role={role} />;
  return (
    <div className="details-title-row">
      <Popover.Title className="details-title" tabIndex={-1}>{name}</Popover.Title>
      <button className="details-rename" data-action={role} aria-label={`Rename ${name}`} onClick={() => setEditing(true)}>✏️</button>
    </div>
  );
}
