// A tab's badge (D120): only for things that are ready for you, never "you could…". Text only
// (`✓ N` or `New`); `says` is what a screen reader hears after the tab's name. Pure.

import { giftsReadyLabel, type PlaceInfo } from './places';

export type TabBadge = { text: string; says: string };

/** `✓ N`, read as `says`. */
const count = (n: number, says: string): TabBadge => ({ text: `✓ ${n}`, says });

/**
 * The badge on a tab, or null. None on the open tab (what it counts is on screen). The Garden: its ready
 * pips. The Meadow: a new seedling wins over ripe gifts. A place that opened on screen: `New` until
 * first visited (`fresh`).
 */
export function tabBadge(place: PlaceInfo, current: boolean, fresh: boolean): TabBadge | null {
  if (current) return null;
  if (place.ready) return count(place.ready, `${place.ready} ready`);
  if (place.seedling) return { text: 'New', says: 'new seedling' };
  if (place.gifts) return count(place.gifts, giftsReadyLabel(place.gifts));
  return fresh ? { text: 'New', says: 'new' } : null;
}

/** What a screen reader hears after the tab's name: its badge, or that it opens later (`Hive, opens later`). */
export function tabSays(place: PlaceInfo, badge: TabBadge | null): string {
  if (!place.open) return ', opens later';
  return badge ? `, ${badge.says}` : '';
}
