import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { NAMES } from '../../game/content';

type NameFieldProps = {
  /** What the field starts with (a suggestion or the current name), all selected so typing replaces it. */
  initial: string;
  label: string;
  /** The confirm button's words. */
  confirm: string;
  onSave(name: string): void;
  onCancel(): void;
  role: string;
};

/** Type a name: Enter or the button saves, Esc cancels. Used for your garden and your friends. */
export function NameField({ initial, label, confirm, onSave, onCancel, role }: NameFieldProps) {
  const [name, setName] = useState(initial);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSave(name);
  };
  const escape = (e: KeyboardEvent) => {
    if (e.key !== 'Escape') return;
    e.stopPropagation(); // Esc closes the field, not the popover around it
    onCancel();
  };
  return (
    <form className="name-field" data-role={role} onSubmit={submit} onKeyDown={escape}>
      <input aria-label={label} value={name} maxLength={NAMES.maxLength} autoFocus onFocus={(e) => e.currentTarget.select()}
        onChange={(e) => setName(e.target.value)} />
      <button type="submit" className="primary" data-action="save-name">{confirm}</button>
    </form>
  );
}
