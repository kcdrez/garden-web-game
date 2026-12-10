// Callout words for "not yet" taps (R2 #14/#15). Pure: amounts in, words out.
// [PLACEHOLDER: sublines, until the UI designer's copy pass]

import { researchName, researchTitle, type ResearchId } from '../../game/content';
import type { PlantShortfall } from '../../game/plots';
import type { CalloutInfo } from '../callout/useCallout';
import { formatDuration } from '../format';
import type { Resource } from '../header/labels';

/** `Need 2 more 🪙`: only what's short (D57). */
export const coinsShortCallout = (missing: number): CalloutInfo => ({ title: `Need ${missing} more 🪙` });

/** The shortcut to the Well (#51): where you make it bigger. */
export const wellShortcut = (onGo: () => void): CalloutInfo['go'] => ({ label: 'Well ›', onGo });

/** What a plant tap is short of, said where you tapped, and the currency to pulse; a well too small has a shortcut to it (`goWell`). */
export function shortfallCallout(short: PlantShortfall, batch: number, goWell: () => void): { info: CalloutInfo; resource: Resource } {
  switch (short.kind) {
    case 'coins':
      return { info: coinsShortCallout(short.missing), resource: 'coins' };
    case 'water': {
      const next = short.nextInMs === null ? '' : ` · Next +${batch} in ${formatDuration(short.nextInMs)}`;
      return { info: { title: `The Well needs ${short.missing} more 💧`, sub: `Wait for it to fill${next}` }, resource: 'water' };
    }
    case 'well':
      return {
        info: { title: `Needs ${short.needs} 💧`, sub: `Your Well holds ${short.capacity}: make it bigger there`, go: wellShortcut(goWell) },
        resource: 'water',
      };
  }
}

/** Land or a level that research opens: `Opens with 🌱 Soil 2` and a shortcut to the Almanac. */
export const researchCallout = (id: ResearchId, onGo: () => void): CalloutInfo =>
  ({ title: `Opens with ${researchName(id)}`, sub: 'Study it in the Almanac', go: { label: 'Almanac ›', onGo } });

/** A tap on a level that waits on another chapter (Almanac shelf spec §4): `Needs 🌱 Soil 2`, with a shortcut to it. */
export const lockedLevelCallout = (id: ResearchId, onGo: () => void): CalloutInfo =>
  ({ title: `Needs ${researchName(id)}`, go: { label: `${researchTitle(id)} ›`, onGo } });
