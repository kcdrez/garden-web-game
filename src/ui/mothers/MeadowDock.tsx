import type { ViewProps } from '../viewProps';
import { FriendDockCard } from './FriendDockCard';
import { GuestBookCard } from './GuestBookCard';

/** The docked right column (D274, desktop): the guest book or the open friend's card, else empty; it keeps its width so the scene never shifts. */
export function MeadowDock(props: ViewProps) {
  const { s, ui, actions } = props;
  const open = ui.selected?.at === 'mother' ? ui.selected.index : null;
  return (
    <aside className="meadow-dock" aria-label="Details">
      {ui.guestBook && <GuestBookCard s={s} actions={actions} />}
      {!ui.guestBook && open !== null && <FriendDockCard key={open} {...props} index={open} />}
    </aside>
  );
}
