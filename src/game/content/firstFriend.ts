// The first-friend slice: offers, raising, the spots moment, gifts and the huff. Part of the content tables; see ./index.ts.
import type { PersonalityId } from './personalities';
import { HOUR, MINUTE } from './time';

/**
 * The first-friend slice (Meadow builds only; brief 2026-12-11, D189–D209): the gardener's offers, raising a friend
 * (R2), the spots moment (T2), the earned gifts (D243), returns and the huff (H1). All [PLACEHOLDER: numbers and lines; names last] (#96).
 */
export const FIRST_FRIEND = {
  /** The personalities a seedling's 1-in-5 "any" roll draws from in the Meadow builds (the elders' three, D208). */
  voices: ['spicy', 'eager', 'generous'] as PersonalityId[],
  /** The pairing (all pairings, the gardener's offers included; PM call 1) whose seed comes out spotted (T2, D207). */
  spotsAtPairing: 4,
  /**
   * The nudge (D243, PM addition 2): from your pairing this many on (the first pick's seed not counted), with an elder's
   * gift still unearned, the gardener points at each waiting elder once. [PLACEHOLDER: the 3rd pairing]
   */
  nudgeAfterPairings: 3,
  /** A return: the first open this long after the game was last seen open (PM call 5; it only brings the huff now, D243). */
  returnMs: 4 * HOUR,
  /** A return this long after brings a huff (H1, D186 item 1). */
  huffMs: 24 * HOUR,
  /** How often an open game notes that it's being seen (a return is measured from the last note). */
  seenEveryMs: 1 * MINUTE,
  /** The gardener's lines in the Meadow (Desmond's drafts, round 4; the spots line is KC's own). */
  gardener: {
    pick: 'Each of my old things can set a seed on their own. Pick one, and it’s yours.',
    firstFlower: 'Your {name}’s flowered, and the bee’s buzzing about. Who should it visit?',
    /** The nudge (D243): once per waiting elder. [PLACEHOLDER: words, Paige's draft] */
    nudge: '{elder}’s been hoping to meet one of yours.',
    spots: 'You got spots! There must be something else pollinating nearby…',
    /** Once, while two of your friends' pod would step from a pattern no seed has gone past yet (B2-1, D220, D223). [PLACEHOLDER: words] */
    patternsMeet: 'Two with {pattern}… when {pattern} meet, one of their seeds is never {pattern}. I wonder what it’ll be.',
  },
  /**
   * The elders' voices (D301, the elder voices proposal 2026-12-13, KC's edits): three old friends who grew up in another
   * garden and are visiting this one for good. They/them, and "garden", never the Meadow. Variant 1 of `pickMe`, `promise`
   * and `greeting` is the old line. Picks: R3 (labels.ts), the tier from your history with them, the visit inside it.
   * [PLACEHOLDER: lines; names last]
   */
  /** A waiting elder's line by their bundle, from your first pick until their gift is earned (D243). */
  promise: {
    spicy: [
      'Raise one of mine, and I’ll give you something worth having.',
      'Grow one of mine up and I’ll hand over a seed of my own. Don’t dawdle.',
      'I’m not saying I’m waiting. I’m waiting.',
      'Get one of mine to flower. Then we’ll talk.',
      'Don’t mind me. Just standing here, being worth choosing.',
    ],
    eager: [
      'Raise one of mine, and you get one of my very own!',
      'When one of mine blooms, I get to give you something! Hurry! Or don’t! Hurry!',
      'Any time! I’ll be right here! Not moving! Mostly!',
      'One of mine, flowering, and my seed is yours! I can’t wait!',
      'Psst. I’ve got something for you. Just raise one of mine first!',
    ],
    generous: [
      'When one of mine flowers for you, dear, this is yours.',
      'No hurry. I’ve kept a place warm.',
      'I’ve something for you, once one of mine has flowered. It’ll keep.',
      'Whenever it suits you. Raise one of mine, and it’s yours.',
      'A seed, set aside. It’s not going anywhere. Neither am I.',
    ],
  } as Record<PersonalityId, readonly string[]>,
  /** Each elder's "pick me" line, tapped at the first choice. */
  pickMe: {
    spicy: [
      'Me. Obviously me. Mine come out with opinions.',
      'Pick me and you’ll never be bored. Annoyed, maybe. Never bored.',
      'Go on, then. Best red in any garden I’ve visited, and I’ll say so.',
      'Careful. Mine talk back.',
      'Finally, someone with taste.',
    ],
    eager: [
      'Pick me! Pick me! Mine grow so fast!',
      'Me! Me! I’ve been ready since breakfast!',
      'Mine’s the sunniest, I promise! Pick me!',
      'Oh, I’ll be so good at this! Well, mine will!',
      'Ooh, you’re looking at me! Are you looking at me?',
    ],
    generous: [
      'If you like, dear. I’d be glad to.',
      'Mine’s a quiet one, but it’s good company.',
      'Take your time. There’s no wrong seed here.',
      'I’d be honoured. Mine will keep you company.',
      'Whichever you choose, I’ll be glad. If it’s mine, a little gladder.',
    ],
  } as Record<PersonalityId, readonly string[]>,
  /** An elder's line once their seed is yours (picked or earned): the new-friends tier. */
  given: {
    spicy: [
      'Mine’s out there somewhere, being difficult. Good.',
      'Go and see mine. I’ll be here. I’m in no hurry to go home.',
      'A decent garden, this. Don’t tell them back home I said so.',
      'Mine’s got my colour. Yours will do better. Possibly.',
      'I’ve found the sunny spot. Guests get first pick, I’ve decided.',
    ],
    eager: [
      'Mine’s growing! I can tell! Can you tell?',
      'Ooh, what’s everyone up to? Tell me everything!',
      'I’ve visited so many gardens, and this is the best one! Isn’t it?',
      'Have you seen mine lately? Go on! I’ll wait! Not long!',
      'Back home it was never this busy! I love it!',
    ],
    generous: [
      'Mine’s in good hands. I can tell.',
      'Sit a while, if you like. The garden will keep.',
      'I’ve visited many gardens. This is a happy one.',
      'There’s always room by me.',
      'Everything I had to give is out there growing now. That’s a fine feeling.',
    ],
  } as Record<PersonalityId, readonly string[]>,
  /** The old-friends tier (R3): once `oldFriendsAt` of their children have bloomed, these join the `given` lines. */
  givenOld: {
    spicy: ['Look at all that red going about. Mine’s everywhere. Insufferable.', 'I’ll admit it. You’re good at this. Once. Don’t ask twice.'],
    eager: ['So many of mine! And they’re all so big! Look at them!', 'We’re a whole family now! Isn’t that the best?'],
    generous: ['It’s a full garden now. I’m glad I got to see it.', 'Look how far we’ve come, you and I. Slowly, and well.'],
  } as Record<PersonalityId, readonly string[]>,
  /** Children of an elder bloomed (in the Garden) before they're old friends. [PLACEHOLDER: 2 (D301)] */
  oldFriendsAt: 2,
  /**
   * The elders' reactions (D301), said in their card in place of a `given` line: a child of theirs bloomed in the last
   * `reactMs`; you came back (a return, returnMs) in the last `reactMs`; a child of theirs wears `{pattern}` (joins the
   * rotation). [PLACEHOLDER: reactMs 10 min (D301)]
   */
  reactMs: 10 * MINUTE,
  elderReacts: {
    bloomed: {
      spicy: ['Mine flowered. Of course it did.', 'Don’t look at me, I’m not crying; it’s pollen.'],
      eager: ['Mine flowered! Mine flowered! Did you see?!', 'Petals! Look at its petals!'],
      generous: ['There it goes. Doesn’t it look lovely?', 'Oh, how nicely they’ve opened.'],
    } as Record<PersonalityId, readonly string[]>,
    back: {
      spicy: ['Oh. You’re back. Good. The sun was getting wasted.', 'There you are. Come look at the bee.'],
      eager: ['You’re back! You’re back! Tell me everything!', 'I saved my best news for you!'],
      generous: ['Welcome back. Your garden kept your place. I made sure.', 'There you are. The kettle’s on, so to speak.'],
    } as Record<PersonalityId, readonly string[]>,
    pattern: {
      spicy: ['{pattern}? Mine started that. I’m sure of it.'],
      eager: ['Oh! Oh! {pattern}! That’s so us!'],
      generous: ['A bit of {pattern} in the family. Lovely.'],
    } as Record<PersonalityId, readonly string[]>,
  },
  /** A parent greets their child once it's named (S3's lines, per voice). A cross gets both parents' lines. */
  greeting: {
    spicy: ['Look at that colour. That’s mine, that is.', 'Hm. Good petals. Good.', 'Not bad. Don’t tell anyone I said so.', 'Another one with my nerve, I hope.'],
    eager: ['Welcome, little one! Grow fast!', 'Hello, hello! You’re here!', 'Oh, look at you! Look at you!', 'A new one! Hello, new one!'],
    generous: ['Welcome, little one.', 'Hello, you. There’s a place in the sun for you.', 'There you are. We’ve been expecting you.', 'Welcome. You’re in good company.'],
  } as Record<PersonalityId, readonly string[]>,
  /** H1 (spicy only): a tease that ends warm in the same breath; never the same one twice in a row. */
  huff: [
    'HOW RUDE. A whole day! …Come here, look what the bee did.',
    'Oh, *now* you’re back. Fine. I saved you the sunny spot.',
    'I was about to send a search party. Of one bee. Hello!',
  ],
};
