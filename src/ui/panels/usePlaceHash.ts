// The browser side of a hash URL per place (#29): each place change pushes one history entry; back, forward or a
// pasted hash opens the place it names. Popovers and seed picks never touch the URL (routing plan, UX notes).

import { useEffect, useRef } from 'react';
import type { Place } from '../uiState';
import { hashPlace, placeHash } from './placeHash';

/** The place the address bar names, or null. */
export const linkedPlace = (): Place | null => hashPlace(window.location.hash);

/** One history entry per place change (a fragment-only URL keeps the path and any `?dev` query). */
export function pushPlaceHash(place: Place): void {
  if (linkedPlace() !== place) window.history.pushState(null, '', placeHash(place));
}

/** Rewrite the address bar without a new entry: on load, and over a hash that names no place. */
const replacePlaceHash = (place: Place): void => window.history.replaceState(null, '', placeHash(place));

/** Keep the URL on the open place; open the place a back, forward or pasted hash names (an unknown one keeps the place). */
export function usePlaceHash(place: Place, open: (place: Place) => void): void {
  const latest = useRef({ place, open });
  latest.current = { place, open };

  useEffect(() => {
    replacePlaceHash(latest.current.place);
    const onHashChange = () => {
      const to = linkedPlace();
      if (to === null) replacePlaceHash(latest.current.place);
      else if (to !== latest.current.place) latest.current.open(to);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
}
