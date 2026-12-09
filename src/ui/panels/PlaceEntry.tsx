import type { PlaceInfo } from './places';

/** One place on the rail: tinted icon, name and live status. One that isn't open yet is "later" (R2) but still opens, to say how to unlock it. */
export const PlaceEntry = ({ place, current, onPick }: { place: PlaceInfo; current: boolean; onPick(): void }) => (
  <button className={`place${current ? ' current' : ''}${place.open ? '' : ' later'}`} data-action="tab" data-tab={place.id}
    aria-current={current ? 'page' : undefined} onClick={onPick}>
    <span className={`place-icon tint-${place.id}`} aria-hidden="true">{place.emoji}</span>
    <span className="place-name">{place.name}</span>
    <span className="place-status">{place.status}</span>
    {place.badge && <span className="place-badge">{place.badge}</span>}
  </button>
);
