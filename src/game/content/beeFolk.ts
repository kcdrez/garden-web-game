// The bees as someone (bee slice 1, D288; Meadow builds only): each bee has a name and one knack, quick or steady, that
// scales the build's flight and rest timers. Part of the content tables; see ./index.ts.
import { SECOND } from './time';

/** A bee's knack: `quick` flies short and tires, `steady` flies long and is always ready. */
export type Knack = 'quick' | 'steady';

/** What a bee says in each state it can be in, in its own voice: variants, the original first (pick: variants.ts). */
export interface BeeMoods {
  home: string[];
  flying: string[];
  resting: string[];
  foraging: string[];
}

/** A bee: its name, its knack, and its voice: `meet` (first lift-off toast), `says` (the pop-over line) and `moods`, each with variants. */
export interface BeeFolk {
  name: string;
  knack: Knack;
  meet: string[];
  says: string[];
  moods: BeeMoods;
}

/** Bee `n`'s name, knack and voice, by the order they come; more bees than names repeat the last. [PLACEHOLDER: names, knacks, voice lines] */
export const BEE_FOLK: readonly BeeFolk[] = [
  {
    name: 'Pip', knack: 'quick',
    meet: ['Pip! Hi! Seeds? I’ll take them. Already going.', 'Pip! That’s me! Seeds first, questions later!'],
    says: ['Fast legs, short trips. I like fast.', 'Short trips are the best trips.', 'I’d go farther but my legs say no.'],
    moods: {
      home: ['Ready! Ready! Point me anywhere.', 'Where to? Where to?', 'Wings warmed up! Point!', 'Any seed, any time!'],
      flying: ['Zoom zoom zoom, nearly there!', 'Whee! Nearly there!', 'Wind in my fuzz!', 'Fast, fast, faster!'],
      resting: ['Just... a tiny... nap...', 'Zzz... just... a minute...', 'Resting. Not sleeping. Zzz.', 'Recharging my zoom...'],
      foraging: ['Treat! Treat! Back with something shiny!', 'Sniff sniff! Something shiny!', 'Looking! Looking! Almost!', 'Treat hunt! Back soon!'],
    },
  },
  {
    name: 'Mimsy', knack: 'steady',
    meet: ['Mimsy. Hello, friend. I’ll get it there, no hurry.', 'Mimsy. Pleased to help. The seeds will get there.'],
    says: ['Slow wings, long trips. I like slow.', 'No rush. The flowers wait for me.', 'The long way round is the nice way.'],
    moods: {
      home: ['Settled in. Whenever you are.', 'All quiet. Ready whenever.', 'Comfy here. Just say when.', 'No hurry at all. Ready, though.'],
      flying: ['Humming along. Lovely light today.', 'Such a lovely breeze.', 'Drifting along nicely.', 'Nearly there. No rush.'],
      resting: ['Only watching the clouds.', 'Just counting petals.', 'A little rest, a lot of sky.', 'Watching the light move.'],
      foraging: ['Wandering the clover. Back when I have something nice.', 'Clover is very good today.', 'Looking slowly. That’s best.', 'I’ll find something nice, I promise.'],
    },
  },
  {
    name: 'Bram', knack: 'quick',
    meet: ['Bram. Short hops, big hums. Watch this.', 'Bram. Small hops, big plans. Hold on.'],
    says: ['Quick hops, then a snooze. Good trade.', 'Hop, hop, rest. That’s my whole plan.', 'Big hum, short hop. It works.'],
    moods: {
      home: ['Just stretching. Say the word.', 'Hop-ready. Just say.', 'Wings loose. Where to?', 'Stretching. Ready on your word.'],
      flying: ['Hop, hop, hop... the next flower, please.', 'Another hop. Another flower.', 'Humming. Hopping. Nearly.', 'Hop... hop... almost.'],
      resting: ['Wings tired. Back in a blink. Mostly.', 'Short snooze. Don’t wait up.', 'Resting. Hum later.', 'Wings sore. Blink, I’m back.'],
      foraging: ['Hop, sniff, hop. I will find you something.', 'Searching. Humming. Searching.', 'I’ll find it. Give me a hop or two.', 'Hop, sniff, hop. Something’s near.'],
    },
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
