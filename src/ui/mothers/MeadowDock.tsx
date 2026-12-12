import { useRef } from 'react';
import { useLinger } from '../common/useLinger';
import type { ViewProps } from '../viewProps';
import { FriendDockCard } from './FriendDockCard';
import { GuestBookCard } from './GuestBookCard';

const SLIDE_OUT_MS = 200;

/**
 * The card over the scene's right edge (D285, desktop): only there while the guest book or a friend is open, sliding in
 * and out. It never takes room from the scene. It keeps showing the last thing open while it slides out.
 */
export function MeadowDock(props: ViewProps) {
  const { s, ui, actions } = props;
  const open = ui.selected?.at === 'mother' ? ui.selected.index : null;
  const showing = ui.guestBook || open !== null;
  const { shown, lingering } = useLinger(showing, SLIDE_OUT_MS);
  const last = useRef({ guestBook: false, open: null as number | null });
  if (showing) last.current = { guestBook: ui.guestBook, open };
  if (!shown) return null;
  const { guestBook, open: index } = last.current;
  return (
    <aside className={`meadow-dock${lingering ? ' leaving' : ''}`} aria-label="Details">
      {guestBook && <GuestBookCard s={s} actions={actions} />}
      {!guestBook && index !== null && <FriendDockCard key={index} {...props} index={index} />}
    </aside>
  );
}
