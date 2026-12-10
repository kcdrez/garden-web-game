import type { Actions } from '../actions/types';
import type { Place } from '../uiState';
import { PlaceEntry } from './PlaceEntry';
import type { PlaceInfo } from './places';

/** The place rail (layout pass L3; desktop only, the tab bar is its phone and tablet form, D120): every place with why to go there. */
export const PlaceRail = ({ places, shown, actions }: { places: PlaceInfo[]; shown: Place; actions: Actions }) => (
  <nav className="rail" aria-label="Places">
    {places.map((p) => <PlaceEntry key={p.id} place={p} current={p.id === shown} onPick={() => actions.setPlace(p.id)} />)}
  </nav>
);
