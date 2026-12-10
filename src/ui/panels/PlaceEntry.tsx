import { useRef } from 'react';
import { useBecameTrue } from '../common/useBecameTrue';
import { useSeenOnce } from '../common/useSeenOnce';
import { giftsReadyLabel, type PlaceInfo } from './places';
import type { SeedsPick } from './seedsStatus';
import { IconText } from '../common/IconText';
import { SEEDLING_CHIP, SEEDLING_CHIP_SAYS } from '../pairing/labels';

/** Ripe gifts in a place's status slot (KC #39 option A): the ripe gift chip, "🎁 3 ready", read as "3 gifts ready". */
const PlaceGifts = ({ n }: { n: number }) => (
  <span className="place-status gift-chip ripe place-gifts">
    <span aria-hidden="true"><span className="ic">🎁</span> {n} ready</span>
    <span className="sr-only">{giftsReadyLabel(n)}</span>
  </span>
);

/** An unmet seedling in the Meadow (hatch spec §3): a ripe-style chip `🌱 Seedling`, read as "New seedling in the Meadow". */
const PlaceSeedling = () => (
  <span className="place-status gift-chip ripe place-gifts" data-role="place-seedling">
    <span aria-hidden="true"><IconText text={SEEDLING_CHIP} /></span>
    <span className="sr-only">{SEEDLING_CHIP_SAYS}</span>
  </span>
);

/**
 * The Seeds entry's status (D47): the pick on one line (cut off with `…` if it must, D144), then `Need a 🪴 pot` on its
 * own line when that's the detail; read as one sentence, not live.
 */
const PickStatus = ({ pick }: { pick: SeedsPick }) => (
  <span className="place-status">
    <span aria-hidden="true"><span className="pick-plant"><IconText text={pick.plant} /></span>
      {pick.detail && <span className="pick-detail"><IconText text={pick.detail} /></span>}</span>
    <span className="sr-only">{pick.words}</span>
  </span>
);

/** A place's status slot: an unmet seedling, its ripe gifts, the Seeds pick, or its status words. */
function PlaceStatus({ place }: { place: PlaceInfo }) {
  if (place.seedling) return <PlaceSeedling />;
  if (place.gifts) return <PlaceGifts n={place.gifts} />;
  if (place.pick) return <PickStatus pick={place.pick} />;
  return <span className="place-status"><IconText text={place.status} /></span>;
}

/** The entry's classes: current, "later" (not open yet), and `opening` (it just opened: one glow). */
const entryClass = (current: boolean, open: boolean, opening: boolean): string =>
  `place${current ? ' current' : ''}${open ? '' : ' later'}${opening ? ' opening' : ''}`;

/**
 * One place on the rail: tinted icon, name and live status (or its ripe gifts). One that isn't open yet is "later" (R2)
 * but still opens, to say how to unlock it. When it opens on screen it glows once, the first time it's in view (D65).
 */
export function PlaceEntry({ place, current, onPick }: { place: PlaceInfo; current: boolean; onPick(): void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const opening = useSeenOnce(ref, useBecameTrue(place.open));
  return (
    <button ref={ref} className={entryClass(current, place.open, opening)} data-action="tab" data-tab={place.id}
      aria-current={current ? 'page' : undefined} onClick={onPick}>
      <span className={`place-icon tint-${place.id}`} aria-hidden="true">{place.emoji}</span>
      <span className="place-name">{place.name}</span>
      <PlaceStatus place={place} />
    </button>
  );
}
