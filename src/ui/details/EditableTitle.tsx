import * as Popover from '@radix-ui/react-popover';
import { useEffect, useRef } from 'react';

type EditableTitleProps = {
  name: string;
  /** The name is being changed (the field is on its own row below, #81): the ✏️ steps aside. */
  editing: boolean;
  onEdit(): void;
  /** Tags the ✏️ button for tests and tools. */
  role: string;
};

/** A popover title with a ✏️ pencil beside it (KC #27). While renaming, the title stays so you see what you're changing; after, focus returns to the ✏️. */
export function EditableTitle({ name, editing, onEdit, role }: EditableTitleProps) {
  const pencil = useRef<HTMLButtonElement>(null);
  const wasEditing = useRef(false);
  useEffect(() => {
    if (wasEditing.current && !editing) pencil.current?.focus();
    wasEditing.current = editing;
  }, [editing]);
  return (
    <div className="details-title-row">
      <Popover.Title className="details-title" tabIndex={-1}>{name}</Popover.Title>
      {!editing && <button ref={pencil} className="details-rename" data-action={role} aria-label={`Rename ${name}`} onClick={onEdit}>✏️</button>}
    </div>
  );
}
