import { hiveStatus } from '../../game/hive';
import { MothersTab } from '../mothers/MothersTab';
import type { ViewProps } from '../viewProps';
import { BeesTab } from './BeesTab';
import { PlaceRail } from './PlaceRail';
import { lockedPlaceHint, placeList, shownPlace } from './places';
import { ResearchTab } from './ResearchTab';
import { ShopTab } from './ShopTab';
import { WellTab } from './WellTab';

const BODIES = { well: WellTab, mothers: MothersTab, bees: BeesTab, research: ResearchTab, shop: ShopTab };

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
        <h2><span className={`place-icon tint-${place.id}`} aria-hidden="true">{place.emoji}</span>{place.name}</h2>
        {place.open ? <Body {...props} /> : <p className="unlock-hint">{lockedPlaceHint(hiveStatus(s, now))}</p>}
      </section>
    </aside>
  );
}
