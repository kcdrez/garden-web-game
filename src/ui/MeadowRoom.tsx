import { GuestBookCard } from './mothers/GuestBookCard';
import { MeadowDock } from './mothers/MeadowDock';
import { MothersTab } from './mothers/MothersTab';
import { DESKTOP, useMediaQuery } from './common/useMediaQuery';
import type { ViewProps } from './viewProps';

/**
 * One place (D225): the page under the top bar is the garden's friends alone (D276: "Garden", not "Meadow"), no title row (D274), the cradle row at its top.
 * Desktop: the dock is the column on the right. Below that a friend's card is a popover; the guest book opens above the field.
 */
export function MeadowRoom(props: ViewProps) {
  const desktop = useMediaQuery(DESKTOP);
  return (
    <main className="one-place">
      <section className="place-panel" aria-label="Garden">
        {!desktop && props.ui.guestBook && <GuestBookCard s={props.s} actions={props.actions} />}
        <MothersTab {...props} />
      </section>
      {desktop && <MeadowDock {...props} />}
    </main>
  );
}
