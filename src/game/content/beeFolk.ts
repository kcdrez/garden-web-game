// The bees as someone (bee slice 1, D288; Meadow builds only): each bee has a name and one knack, quick or steady, that
// scales the build's flight and rest timers. Part of the content tables; see ./index.ts.
import { SECOND } from './time';

/** A bee's knack: `quick` flies short and tires, `steady` flies long and is always ready. */
export type Knack = 'quick' | 'steady';

/** What a bee says in each state it can be in, in its own voice. */
export interface BeeMoods {
  home: string;
  flying: string;
  resting: string;
  foraging: string;
}

/** A bee: its name, its knack, and its voice: `meet` (first lift-off toast), `says` (the pop-over line) and `moods`. */
export interface BeeFolk {
  name: string;
  knack: Knack;
  meet: string;
  says: string;
  moods: BeeMoods;
}

/** Bee `n`'s name, knack and voice, by the order they come; more bees than names repeat the last. [PLACEHOLDER: names, knacks, voice lines] */
export const BEE_FOLK: readonly BeeFolk[] = [
  {
    name: 'Pip', knack: 'quick',
    meet: 'Pip! Hi! Seeds? I’ll take them. Already going.',
    says: 'Fast legs, short trips. I like fast.',
    moods: { home: 'Ready! Ready! Point me anywhere.', flying: 'Zoom zoom zoom, nearly there!', resting: 'Just... a tiny... nap...', foraging: 'Treat! Treat! Back with something shiny!' },
  },
  {
    name: 'Mimsy', knack: 'steady',
    meet: 'Mimsy. Hello, friend. I’ll get it there, no hurry.',
    says: 'Slow wings, long trips. I like slow.',
    moods: { home: 'Settled in. Whenever you are.', flying: 'Humming along. Lovely light today.', resting: 'Only watching the clouds.', foraging: 'Wandering the clover. Back when I have something nice.' },
  },
  {
    name: 'Bram', knack: 'quick',
    meet: 'Bram. Short hops, big hums. Watch this.',
    says: 'Quick hops, then a snooze. Good trade.',
    moods: { home: 'Just stretching. Say the word.', flying: 'Hop, hop, hop... the next flower, please.', resting: 'Wings tired. Back in a blink. Mostly.', foraging: 'Hop, sniff, hop. I will find you something.' },
  },
];

/**
 * What each knack does to the ladder's steps: `flight` times the flight, `rest` times the rest after it, `minRestMs` the
 * least rest (so a quick bee tires even when the core's rests are none). Weakness is only time. [PLACEHOLDER: ×0.5 and
 * a 20 s nap for quick; ×1.5 and no rest for steady]
 */
export const KNACKS: Record<Knack, { flight: number; rest: number; minRestMs: number }> = {
  quick: { flight: 0.5, rest: 2, minRestMs: 20 * SECOND },
  steady: { flight: 1.5, rest: 0, minRestMs: 0 },
};
