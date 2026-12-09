import { useState } from 'react';
import type { Actions } from '../actions/types';
import { NameField } from '../common/NameField';

/** ✏️ Rename a friend from their details (any time, free); the field opens in place. */
export function FriendName({ name, index, actions }: { name: string; index: number; actions: Pick<Actions, 'renameFriend'> }) {
  const [editing, setEditing] = useState(false);
  const save = (typed: string) => {
    if (actions.renameFriend(index, typed)) setEditing(false);
  };
  if (editing) return <NameField initial={name} label="Friend's name" confirm="Save" onSave={save} onCancel={() => setEditing(false)} role="rename-friend" />;
  return <button className="text-link" data-action="rename-friend" data-plot={index} onClick={() => setEditing(true)}>✏️ Rename {name}</button>;
}
