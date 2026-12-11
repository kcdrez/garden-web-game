// Each place's about line (D139, words: design/ui/2026-12-10-place-words.md): one muted sentence saying what the place
// is for, the same words while it's locked (under its lock line, D140) and once it's open. Pure: game in, words out.

import type { GameState } from '../../game/state';
import { linkIfThere, type LinkedText } from '../common/links';
import type { Place } from '../uiState';
import { SHOWS } from '../../mode';

/** The about lines without a link; Seeds has none (the seed card does that job, D139). */
const ABOUT: Partial<Record<Place, string>> = {
  well: 'All your 💧 Water comes from here, and a bigger Well holds more.',
  research: 'Study here and your garden grows: more land, busier bees, new seeds.',
  mothers: SHOWS.gifts ? "Plants you keep live here and bring gifts while they're awake." : 'Plants you keep live here.',
};

/** The Hive's (#107's line, kept by D139): "flowers" links the Flowers seeds once there are some (D40, #64). */
const hiveAbout = (s: GameState): LinkedText =>
  linkIfThere(s, 'Bees turn ', { to: 'kind', kind: 'flower' }, ' into 🍯 Honey: when you harvest one, choose Hive.');

/** A place's about line, or null for none. */
export function placeAbout(place: Place, s: GameState): LinkedText | null {
  if (place === 'bees') return hiveAbout(s);
  const about = ABOUT[place];
  return about ? { before: about } : null;
}
