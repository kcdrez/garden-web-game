import { LinkedLine } from '../common/LinkedLine';
import { LockLine } from '../common/LockLine';
import { MothersTab } from '../mothers/MothersTab';
import type { ViewProps } from '../viewProps';
import { BeesTab } from './BeesTab';
import { PlaceRail } from './PlaceRail';
import { lockedPlaceHint, placeList, shownPlace } from './places';
import { ResearchTab } from './ResearchTab';
import { WellTab } from './WellTab';

const BODIES = { well: WellTab, mothers: MothersTab, bees: BeesTab, research: ResearchTab };

/** The places: the rail, and the chosen place's panel (or how to unlock it). */
export function Panels(props: ViewProps) {
  const { s, now, ui, actions } = props;
  const places = placeList(s, now);
  const place = shownPlace(places, ui.place);
  const Body = BODIES[place.id];
  return (
    <aside className="places">
      <PlaceRail places={places} shown={place.id} actions={actions} />
      <section className="place-panel" aria-label={place.name}>
        <h2 tabIndex={-1}><span className={`place-icon tint-${place.id}`} aria-hidden="true">{place.emoji}</span>{place.name}</h2>
        {place.open ? <Body {...props} /> : <LockLine><LinkedLine text={lockedPlaceHint(place.id, s)} actions={actions} /></LockLine>}
      </section>
    </aside>
  );
}
