import { useRef } from 'react';
import { GardenerNote } from './firstFriend/GardenerNote';
import { GuestBookCard } from './mothers/GuestBookCard';
import { MeadowDock } from './mothers/MeadowDock';
import { MothersTab } from './mothers/MothersTab';
import { DESKTOP, useMediaQuery } from './common/useMediaQuery';
import { FIRST_FRIEND_SLICE } from '../mode';
import { useDeselect } from './mothers/useDeselect';
import { usePanClear } from './mothers/usePanClear';
import type { ViewProps } from './viewProps';

/**
 * One place (D225): the page under the top bar is the garden's friends alone (D276: "Garden", not "Meadow"), no title row (D274), the cradle row at its top.
 * Desktop: the card overlays the right edge (D285), the scene panning clear of it if it would cover the friend. Below that a friend's card is a popover; the guest book opens above the field.
 */
export function MeadowRoom(props: ViewProps & { toastUp?: boolean }) {
  const desktop = useMediaQuery(DESKTOP);
  const { ui, actions } = props;
  const picked = ui.selected?.at === 'mother' ? ui.selected.index : null;
  useDeselect(picked, () => picked !== null && actions.showDetails('mother', picked, false));
  const panel = useRef<HTMLElement>(null);
  usePanClear(picked, desktop, panel);
  return (
    <main className="one-place">
      <section className="place-panel" aria-label="Garden" ref={panel}>
        {!desktop && props.ui.guestBook && <GuestBookCard s={props.s} actions={props.actions} />}
        <MothersTab {...props} />
      </section>
      {FIRST_FRIEND_SLICE && <GardenerNote s={props.s} now={props.now} dismissed={ui.gardenerDismissed} quiet={!!ui.selected || ui.guestBook} toastUp={!!props.toastUp} actions={actions} />}
      {desktop && <MeadowDock {...props} />}
    </main>
  );
}
