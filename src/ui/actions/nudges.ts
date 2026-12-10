// Callout words for "not yet" taps (R2 #14/#15). Pure: amounts in, words out.
// [PLACEHOLDER: sublines, until the UI designer's copy pass]

import { researchName, type ResearchId } from '../../game/content';
import type { PlantShortfall } from '../../game/plots';
import type { CalloutInfo } from '../callout/useCallout';
import { formatDuration } from '../format';
import type { Resource } from '../header/labels';

/** `Need 2 more 🪙` and how to earn them. */
export const coinsShortCallout = (missing: number, sub = 'Sell a harvest to earn them'): CalloutInfo =>
  ({ title: `Need ${missing} more 🪙`, sub });

/** The shortcut to the Well (#51): where you make it bigger. */
export const wellShortcut = (onGo: () => void): CalloutInfo['go'] => ({ label: 'Well ›', onGo });

/** What a plant tap is short of, said where you tapped, and the currency to pulse; a well too small has a shortcut to it (`goWell`). */
export function shortfallCallout(short: PlantShortfall, batch: number, goWell: () => void): { info: CalloutInfo; resource: Resource } {
  switch (short.kind) {
    case 'coins':
      return { info: coinsShortCallout(short.missing), resource: 'coins' };
    case 'water': {
      const next = short.nextInMs === null ? '' : ` · next +${batch} in ${formatDuration(short.nextInMs)}`;
      return { info: { title: `The well needs ${short.missing} more 💧`, sub: `Wait for it to fill${next}` }, resource: 'water' };
    }
    case 'well':
      return {
        info: { title: `Needs ${short.needs} 💧`, sub: `Your well holds ${short.capacity}: make it bigger at the Well`, go: wellShortcut(goWell) },
        resource: 'water',
      };
  }
}

/** Land or a level that research opens: `Opens with 🌱 Soil 2` and a shortcut to the Almanac. */
export const researchCallout = (id: ResearchId, onGo: () => void): CalloutInfo =>
  ({ title: `Opens with ${researchName(id)}`, sub: 'Study it in the Almanac', go: { label: 'Almanac ›', onGo } });

/** A corner whose plots are all locked can't take a pot (KC #38). */
export const potNeedsPlotCallout: CalloutInfo = { title: 'No open plot beside it', sub: 'A pot helps the plots around it: open one first' };

/** A ＋ corner tapped with no loose pot (D52). [PLACEHOLDER: until the ＋ corner's build details are specced] */
export const noLoosePotCallout: CalloutInfo = { title: 'No pot waiting', sub: 'Pick one up from the bed, or have the 👷 builder make one' };
