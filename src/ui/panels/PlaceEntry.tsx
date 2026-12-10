import { giftsReadyLabel, type PlaceInfo } from './places';

/** Ripe gifts in a place's status slot (KC #39 option A): the ripe gift chip, "🎁 3 ready", read as "3 gifts ready". */
const PlaceGifts = ({ n }: { n: number }) => (
  <span className="place-status gift-chip ripe place-gifts">
    <span aria-hidden="true"><span className="place-gifts-glyph">🎁</span> {n} ready</span>
    <span className="sr-only">{giftsReadyLabel(n)}</span>
  </span>
);

/** One place on the rail: tinted icon, name and live status (or its ripe gifts). One that isn't open yet is "later" (R2) but still opens, to say how to unlock it. */
export const PlaceEntry = ({ place, current, onPick }: { place: PlaceInfo; current: boolean; onPick(): void }) => (
  <button className={`place${current ? ' current' : ''}${place.open ? '' : ' later'}`} data-action="tab" data-tab={place.id}
    aria-current={current ? 'page' : undefined} onClick={onPick}>
    <span className={`place-icon tint-${place.id}`} aria-hidden="true">{place.emoji}</span>
    <span className="place-name">{place.name}</span>
    {place.gifts ? <PlaceGifts n={place.gifts} /> : <span className="place-status">{place.status}</span>}
  </button>
);
