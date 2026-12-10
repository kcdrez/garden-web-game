import { useRef } from 'react';
import { useBecameTrue } from '../common/useBecameTrue';
import { useSeenOnce } from '../common/useSeenOnce';
import type { PlaceInfo } from './places';
import { tabBadge, tabSays } from './tabBadges';
import { HOME } from './tabs';
import { useFreshTab } from './useFreshTab';

/** The tab's classes: the raised Garden (`home`), "later" (not open yet), and `opening` (it just opened: one glow). */
const tabClass = (home: boolean, open: boolean, opening: boolean): string =>
  `tab${home ? ' home' : ''}${open ? '' : ' later'}${opening ? ' opening' : ''}`;

/** A room's disc wears the rail's tint; the Garden's disc is coloured by its state (away / current) in CSS. */
const discClass = (place: PlaceInfo, home: boolean): string => `tab-icon${home ? '' : ` tint-${place.id}`}`;

/**
 * One tab on the phone and tablet bar (D120): a tinted disc, the name, and a badge only for things ready for
 * you. A place that isn't open yet wears the rail's "later" look but still opens, to its lock line. One that
 * opens on screen glows once and says `New` until visited. The Garden (home) is the raised disc in the centre.
 */
export function Tab({ place, current, onPick }: { place: PlaceInfo; current: boolean; onPick(): void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const opened = useBecameTrue(place.open);
  const opening = useSeenOnce(ref, opened);
  const badge = tabBadge(place, current, useFreshTab(place.open, current));
  const home = place.id === HOME;
  return (
    <button ref={ref} className={tabClass(home, place.open, opening)} data-action="tab" data-tab={place.id}
      aria-current={current ? 'page' : undefined} onClick={onPick}>
      <span className={discClass(place, home)} aria-hidden="true">{place.emoji}</span>
      <span className="tab-name">{place.name}</span>
      {badge && <span className="tab-badge" aria-hidden="true">{badge.text}</span>}
      <span className="sr-only">{tabSays(place, badge)}</span>
    </button>
  );
}
