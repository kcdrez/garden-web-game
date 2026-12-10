import { giftsReadyLabel, type PlaceInfo } from './places';
import type { SeedsPick } from './seedsStatus';

/** Ripe gifts in a place's status slot (KC #39 option A): the ripe gift chip, "🎁 3 ready", read as "3 gifts ready". */
const PlaceGifts = ({ n }: { n: number }) => (
  <span className="place-status gift-chip ripe place-gifts">
    <span aria-hidden="true"><span className="place-gifts-glyph">🎁</span> {n} ready</span>
    <span className="sr-only">{giftsReadyLabel(n)}</span>
  </span>
);

/** The Seeds entry's status (D47): the plant, then the detail that never breaks inside itself; read as one sentence, not live. */
const PickStatus = ({ pick }: { pick: SeedsPick }) => (
  <span className="place-status">
    <span aria-hidden="true">{pick.plant} <span className="pick-detail">{pick.detail}</span></span>
    <span className="sr-only">{pick.words}</span>
  </span>
);

/** A place's status slot: its ripe gifts, the Seeds pick, or its status words. */
function PlaceStatus({ place }: { place: PlaceInfo }) {
  if (place.gifts) return <PlaceGifts n={place.gifts} />;
  if (place.pick) return <PickStatus pick={place.pick} />;
  return <span className="place-status">{place.status}</span>;
}

/** One place on the rail: tinted icon, name and live status (or its ripe gifts). One that isn't open yet is "later" (R2) but still opens, to say how to unlock it. */
export const PlaceEntry = ({ place, current, onPick }: { place: PlaceInfo; current: boolean; onPick(): void }) => (
  <button className={`place${current ? ' current' : ''}${place.open ? '' : ' later'}`} data-action="tab" data-tab={place.id}
    aria-current={current ? 'page' : undefined} onClick={onPick}>
    <span className={`place-icon tint-${place.id}`} aria-hidden="true">{place.emoji}</span>
    <span className="place-name">{place.name}</span>
    <PlaceStatus place={place} />
  </button>
);
