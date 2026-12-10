import { useEffect } from 'react';
import { loadPlace } from '../../storage';
import { DESKTOP, useMediaQuery } from '../common/useMediaQuery';
import type { Place, UiState } from '../uiState';
import { placeAfterResize } from './seedsPlace';

/** Crossing 1200px (D47): going down with Seeds open shows the remembered place; going up keeps the place. */
export function usePlaceForWidth(place: Place, patchUi: (p: Partial<UiState>) => void): void {
  const desktop = useMediaQuery(DESKTOP);
  useEffect(() => {
    const next = placeAfterResize(desktop, place, loadPlace());
    if (next !== place) patchUi({ place: next });
  }, [desktop]);
}
