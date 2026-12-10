import * as Popover from '@radix-ui/react-popover';
import { RenameField } from '../common/RenameField';
import { useRefocusAfter } from '../common/useRefocusAfter';

type EditableTitleProps = {
  name: string;
  /** The name is being changed: the field sits in its place (#58, D98). */
  editing: boolean;
  onEdit(): void;
  onRename(name: string): boolean;
  onDone(): void;
  /** Tags the name button for tests and tools. */
  role: string;
};

/**
 * A popover title you can rename (KC #27, #58): the name and its ✏️ are one button; tapping it turns the name
 * into the field in the same spot. After, focus returns to the name. The dialog's own name stays the name alone.
 */
export function EditableTitle({ name, editing, onEdit, onRename, onDone, role }: EditableTitleProps) {
  const button = useRefocusAfter<HTMLButtonElement>(editing);
  if (editing) {
    return (
      <div className="details-title-row">
        <RenameField initial={name} label="Their name" onSave={onRename} onDone={onDone} role={role} />
      </div>
    );
  }
  return (
    <div className="details-title-row">
      <button ref={button} className="details-rename" data-action={role} aria-label={`Rename ${name}`} onClick={onEdit}>
        <Popover.Title asChild><span className="details-title" tabIndex={-1}>{name}</span></Popover.Title>
        <span className="details-pencil" aria-hidden="true">✏️</span>
      </button>
    </div>
  );
}
