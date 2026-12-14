// The gardener's flavour lines (D300, Option B "sometimes", from the gardener flavour proposal 2026-12-13): the
// gardener notices a moment and enjoys it; never teaches, never counts. Index 0 of each list is the safe fallback.
// `{name}` is the friend's name (sprout, bloom, lens only). `speaker` is there so Option 3 (plants and bees speak for
// themselves) can move a trigger to another voice later without changing the rules.

import { SECOND } from './time';

export type FlavourTrigger = 'sprout' | 'bloom' | 'pest' | 'bee' | 'errand' | 'pairing' | 'lens' | 'idle';

export const GARDENER_FLAVOUR = {
  speaker: {
    sprout: 'gardener', bloom: 'gardener', pest: 'gardener', bee: 'gardener',
    errand: 'gardener', pairing: 'gardener', lens: 'gardener', idle: 'gardener',
  } as Record<FlavourTrigger, 'gardener'>,
  lines: {
    sprout: [
      'There they are. A new one pokes through.',
      'Well, look who’s up. Hello, {name}.',
      'A little green head. They always surprise me.',
      'Up already. Nobody ever told them to hurry.',
    ],
    bloom: [
      '{name} is open. Isn’t that something.',
      'Oh, that’s a good one. I’ll just stand here a minute.',
      'Every time, and I still stop to look.',
      'Look at the colour on {name}.',
      'Funny how a bloom makes the whole garden feel bigger.',
    ],
    pest: [
      'Something’s nibbling in there. It happens in the best gardens.',
      'A little visitor on the leaves. Plants have seen worse.',
      'Mm, a bit of trouble. It does pass.',
      'That one looks a touch thirsty.',
    ],
    bee: [
      'Bee’s back. Dusty to the knees.',
      'Home again. Busy little thing.',
      'Hear that humming? That’s a happy bee.',
      'They’ve been all over the garden, by the look of them.',
    ],
    errand: [
      'Your bee’s back from their wander. I do wonder what they found.',
      'They’re carrying something home. Go and see.',
      'A long trip, that one. They look pleased.',
      'Someone’s been out exploring.',
    ],
    pairing: [
      'Two good friends, and now a new little seed. That’s how it goes.',
      'Well, that’s a nice surprise.',
      'I wonder who this one will take after.',
      'A bit of both of them in there, I’d say.',
    ],
    lens: [
      'Hm. {name} said something worth remembering.',
      'Funny, the things they notice about each other.',
      'That’s a thing to keep in your pocket.',
      'You can learn a lot, just listening.',
    ],
    idle: [
      'Quiet in the garden. I like it.',
      'Nothing to do and all afternoon to do it.',
      'A breeze, a bee, a bit of sun. Not bad.',
      'I could stay here all day.',
      'Everything’s growing, so we may as well sit.',
    ],
  } as Record<FlavourTrigger, readonly string[]>,
  rules: {
    /** How long a tutorial tip stays before it goes by itself (a tip is never a required action). [PLACEHOLDER: 15 s] */
    tipMs: 15 * SECOND,
    /** Real time between any two flavour lines. [PLACEHOLDER: 90 s, felt in play (D300)] */
    cooldownMs: 90 * SECOND,
    /** Flavour lines per visit (a visit = the page open; not saved). [PLACEHOLDER: 4, felt in play (D300)] */
    capPerVisit: 4,
    /** No moment and no tap for this long: the idle line, once per visit. [PLACEHOLDER: 60 s (D300)] */
    idleMs: 60 * SECOND,
    /** A moment that lands while a toast is up waits this long for it to go, then is dropped. [PLACEHOLDER: 10 s (D300)] */
    holdMs: 10 * SECOND,
    /** A flavour line fades by itself after this long. [PLACEHOLDER: ~6 s (D295)] */
    fadeMs: 6 * SECOND,
    /** Two moments at once: the first here wins, the rest are dropped. [PLACEHOLDER: order, judged in play (D300)] */
    priority: ['errand', 'bee', 'bloom', 'pairing', 'lens', 'pest', 'sprout', 'idle'] as readonly FlavourTrigger[],
  },
};
