import { DESKTOP, useMediaQuery } from '../common/useMediaQuery';
import { Dock } from '../garden/Dock';
import { MothersTab } from '../mothers/MothersTab';
import type { ViewProps } from '../viewProps';
import { BeesTab } from './BeesTab';
import { PlaceRail } from './PlaceRail';
import { LockedPlace } from './LockedPlace';
import { placeList, shownPlace } from './places';
import { ResearchTab } from './ResearchTab';
import { seedsEntry } from './seedsPlace';
import { WellTab } from './WellTab';

const BODIES = { seeds: Dock, well: WellTab, mothers: MothersTab, bees: BeesTab, research: ResearchTab };

/**
 * The places. Desktop: the rail (Seeds first, D47) and the chosen place's panel. Below 1200px the tab bar
 * picks the place (D120), so this is the room alone: its panel (or how to unlock it).
 */
export function Panels(props: ViewProps) {
  const { s, now, ui, actions } = props;
  const desktop = useMediaQuery(DESKTOP);
  const places = desktop ? [seedsEntry(s, ui, now), ...placeList(s, now)] : placeList(s, now);
  const place = shownPlace(places, ui.place);
  const Body = BODIES[place.id];
  return (
    <aside className="places">
      {desktop && <PlaceRail places={places} shown={place.id} actions={actions} />}
      <section className="place-panel" aria-label={place.name}>
        <h2 tabIndex={-1}><span className={`place-icon tint-${place.id}`} aria-hidden="true">{place.emoji}</span>{place.name}</h2>
        {place.open ? <Body {...props} /> : <LockedPlace {...props} place={place.id} />}
      </section>
    </aside>
  );
}
