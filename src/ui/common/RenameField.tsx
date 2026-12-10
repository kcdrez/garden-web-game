import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type KeyboardEvent } from 'react';
import { NAMES } from '../../game/content';
import { cleanName } from '../../game/names';
import { markNudged } from '../callout/useNudge';

type RenameFieldProps = {
  /** The current name, all selected so typing replaces it. */
  initial: string;
  label: string;
  /** Keep a new name; false if the rules refused it. */
  onSave(name: string): boolean;
  /** The field turns back into the name. */
  onDone(): void;
  role: string;
};

/**
 * A name edited in place (#58, D98): the field sits where the name was, with a ✓ inside its right edge.
 * Enter, Done, ✓ or tapping away saves; Esc cancels. An empty name nudges on Enter or ✓, and on tapping
 * away the old name silently comes back. If tapping away closes what holds the field, the name still saves.
 */
export function RenameField({ initial, label, onSave, onDone, role }: RenameFieldProps) {
  const [name, setName] = useState(initial);
  const input = useRef<HTMLInputElement>(null);
  const latest = useRef(name);
  latest.current = name;
  const done = useRef(false);
  const changed = (typed: string) => ![null, initial].includes(cleanName(typed));
  const finish = (save: boolean) => {
    if (done.current) return;
    done.current = true;
    if (save && changed(latest.current)) onSave(latest.current);
    onDone();
  };
  // Unmounted without finishing (a tap outside closed the popover): that tap still saves.
  useEffect(() => () => {
    if (!done.current && changed(latest.current)) onSave(latest.current);
  }, []);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (cleanName(name) === null || (changed(name) && !onSave(name))) return markNudged(input.current!);
    done.current = true;
    onDone();
  };
  const escape = (e: KeyboardEvent) => e.key === 'Escape' && finish(false);
  const type = (e: ChangeEvent<HTMLInputElement>) => {
    e.currentTarget.removeAttribute('data-nudged'); // typing again clears a "not yet"
    setName(e.target.value);
  };
  return (
    <form className="rename-field" data-role={role} onSubmit={submit} onKeyDown={escape}>
      <input ref={input} aria-label={label} value={name} maxLength={NAMES.maxLength} autoFocus onFocus={(e) => e.currentTarget.select()}
        enterKeyHint="done" autoCapitalize="words" autoComplete="off" spellCheck={false}
        onChange={type} onBlur={() => finish(true)} />
      {/* Keeps the focus in the field on press, so ✓ submits rather than blurs. */}
      <button type="submit" className="rename-ok" data-action="save-name" aria-label="Save name" onPointerDown={(e) => e.preventDefault()} />
    </form>
  );
}
