import { useState } from 'react';
import type { Actions } from '../actions/types';
import { RenameField } from '../common/RenameField';
import { useRefocusAfter } from '../common/useRefocusAfter';

/**
 * Your garden's name (KC, rails Q4): tap it to rename it in place (#58, D98). 760px+: a fixed slot in the top bar,
 * the same while renaming. Phones: a tag hanging from the bar's left ledge.
 */
export function GardenName({ name, actions }: { name: string; actions: Pick<Actions, 'renameGarden'> }) {
  const [editing, setEditing] = useState(false);
  const button = useRefocusAfter<HTMLButtonElement>(editing);
  return (
    <h1 className={`garden-name-slot${editing ? ' editing' : ''}`}>
      {editing
        ? <RenameField initial={name} label="Garden name" onSave={actions.renameGarden} onDone={() => setEditing(false)} role="garden-name" />
        : (
          <button ref={button} className="garden-name" data-action="rename-garden" aria-label={`Rename your garden, ${name}`} onClick={() => setEditing(true)}>
            <span className="ic" aria-hidden="true">🌼</span><span className="garden-name-text">{name}</span>
          </button>
        )}
    </h1>
  );
}
