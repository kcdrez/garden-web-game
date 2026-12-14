// The nectar table (D271, Meadow builds only): nectar spent on a dish beside one friend; later a guest visits and is welcomed into
// the guest book. Part of the content tables; see ./index.ts. Three guests to start; no paid rerolls, ever.
// [PLACEHOLDER: all numbers, names and words; Simon sizes, Desireé drafts the words, Arthur the art]

import { MINUTE } from './time';
import type { Lean } from './stageMoments';

export type GuestId = 'butterfly' | 'moth' | 'hummingbird';

export interface GuestDef {
  emoji: string;
  name: string;
  /** Whose friend's dish visits them, by the friend's lean. */
  leans: Lean[];
  /** What they say as they leave. */
  line: string;
}

export const GUESTS: Record<GuestId, GuestDef> = {
  butterfly: { emoji: '🦋', name: 'Butterfly', leans: ['sun'], line: 'Sipped slowly, then danced a little circle round the dish.' },
  moth: { emoji: '🦉', name: 'Moth', leans: ['shade'], line: 'Came out at dusk, quiet as a whisper, and stayed a while.' },
  hummingbird: { emoji: '🐦', name: 'Hummingbird', leans: ['sun', 'shade'], line: 'Zipped in, hovered, zipped out. Left a tiny feather.' },
};

export const GUEST_IDS = Object.keys(GUESTS) as GuestId[];

export const TABLE = {
  /** The nectar one dish costs. */
  cost: 6,
  /** How long until a guest arrives after the dish is set out. */
  arriveMs: 2 * MINUTE,
  /** `{cost}` is the nectar. */
  setButton: '🍯 Set out a dish · {cost} nectar',
  /** The muted line under it: `{guests}` the kinds of guest this friend is likely to see. */
  guestsLine: 'Likely to visit: {guests}',
  arrived: 'A guest has come by!',
  /** `{time}` is the wait left. */
  waiting: '🍯 A dish is out · a guest comes in {time}',
  welcomeButton: '👋 Welcome your guest',
  tooLittle: 'Needs {cost} nectar · jar has {have}',
  oneDish: 'A dish is already out for another friend',
  /** `{emoji}` and `{guest}` the visitor, `{name}` the friend whose dish it was, `{line}` what they say. */
  welcomed: '{emoji} A {guest} visited {name}. {line}',
  alreadyMet: ' (already in your book)',
  /** The guest book's line: `{n}` met of `{total}`. */
  bookLine: 'Guest book · {n} / {total}',
  /** The top-bar chip: `{n}` and `{total}`. */
  bookChip: 'Guests {n}/{total}',
  bookMet: 'met',
  bookNotYet: 'not yet',
};
