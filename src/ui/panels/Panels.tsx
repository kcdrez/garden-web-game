import { DESKTOP, useMediaQuery } from '../common/useMediaQuery';
import { Dock } from '../garden/Dock';
import { MothersTab } from '../mothers/MothersTab';
import type { Place } from '../uiState';
import type { ViewProps } from '../viewProps';
import { BeesTab } from './BeesTab';
import { PlaceRail } from './PlaceRail';
import { LockedPlace } from './LockedPlace';
import { PlaceAbout } from './PlaceAbout';
import { placeList, shownPlace } from './places';
import { ResearchTab } from '../almanac/ResearchTab';
import { seedsEntry } from './seedsPlace';
import { usePanelScroll } from './usePanelScroll';
import { WellTab } from './WellTab';

const BODIES = { seeds: Dock, well: WellTab, mothers: MothersTab, bees: BeesTab, research: ResearchTab };

/**
 * The places. Desktop: the rail (Seeds first, D47) and the chosen place's panel, the page's only scroll (D151 item 4).
 * Below 1200px the tab bar picks the place (D120), so this is the room alone: its panel (or how to unlock it). An open place starts with its
 * about line (D139); a locked one shows it under its lock line (D140).
 */
export function Panels(props: ViewProps) {
  const { s, now, ui, actions } = props;
  const desktop = useMediaQuery(DESKTOP);
  const places = desktop ? [seedsEntry(s, ui, now), ...placeList(s, now)] : placeList(s, now);
  const place = shownPlace(places, ui.place);
  const panel = usePanelScroll(place.id, desktop);
  return (
    <aside className="places">
      {desktop && <PlaceRail places={places} shown={place.id} actions={actions} />}
      <section className="place-panel" aria-label={place.name} ref={panel} tabIndex={-1}>
        <h2 tabIndex={-1}><span className={`place-icon tint-${place.id}`} aria-hidden="true">{place.emoji}</span>{place.name}</h2>
        {place.open ? <OpenPlace {...props} place={place.id} /> : <LockedPlace {...props} place={place.id} />}
      </section>
    </aside>
  );
}

/** An open place: its about line (D139), then its own panel. */
function OpenPlace(props: ViewProps & { place: Place }) {
  const Body = BODIES[props.place];
  return <><PlaceAbout place={props.place} s={props.s} actions={props.actions} /><Body {...props} /></>;
}
