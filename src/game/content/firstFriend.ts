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
  /** The gardener's lines in the Meadow (Desire's drafts, round 4; the spots line is KC's own). */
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
   * Each waiting elder's line by their bundle, from your first pick until their gift is earned (D243).
   * [PLACEHOLDER: words, the developer's stand-in until Desire drafts them]
   */
  promise: {
    spicy: 'Raise one of mine, and I’ll give you something worth having.',
    eager: 'Raise one of mine, and you get one of my very own!',
    generous: 'When one of mine flowers for you, dear, this is yours.',
  } as Record<PersonalityId, string>,
  /** Each elder's "pick me" line, tapped at the first choice. [PLACEHOLDER: not yet drafted by Desire] */
  pickMe: {
    spicy: 'Me. Obviously me. Mine come out with opinions.',
    eager: 'Pick me! Pick me! Mine grow so fast!',
    generous: 'If you like, dear. I’d be glad to.',
  } as Record<PersonalityId, string>,
  /** A parent greets their child once it's named (S3's lines, per voice). A cross gets both parents' lines. */
  greeting: {
    spicy: 'Look at that colour. That’s mine, that is.',
    eager: 'Welcome, little one! Grow fast!',
    generous: 'Welcome, little one.',
  } as Record<PersonalityId, string>,
  /** H1 (spicy only): a tease that ends warm in the same breath; never the same one twice in a row. */
  huff: [
    'HOW RUDE. A whole day! …Come here, look what the bee did.',
    'Oh, *now* you’re back. Fine. I saved you the sunny spot.',
    'I was about to send a search party. Of one bee. Hello!',
  ],
};
