import { useState } from 'react';
import type { Actions } from '../actions/types';
import { NameField } from '../common/NameField';

/** The header: your garden's name (KC, rails Q4). Tap it to change it. */
export function GardenName({ name, actions }: { name: string; actions: Pick<Actions, 'renameGarden'> }) {
  const [editing, setEditing] = useState(false);
  const save = (typed: string) => {
    if (actions.renameGarden(typed)) setEditing(false);
  };
  if (editing) return <NameField initial={name} label="Garden name" confirm="Save" cancel="Cancel" onSave={save} onCancel={() => setEditing(false)} role="garden-name" />;
  return (
    <h1>
      <button className="garden-name" data-action="rename-garden" title="Rename your garden" onClick={() => setEditing(true)}>
        <span aria-hidden="true">🌼</span> {name}
      </button>
    </h1>
  );
}
