// Words for the first-friend slice (Meadow builds): the gardener's note, the first choice, the elders' gift bundles,
// raising a friend and the huff. Pure: state and names in, words out. The lines themselves live in content.ts (FIRST_FRIEND).
// [PLACEHOLDER: words; names last]

import { FIRST_FRIEND, PLANTS, type PatternId, type PersonalityId, type PlantId } from '../../game/content';
import { giftCountedFor, nudgedElder, waitingElders } from '../../game/elderGifts';
import { firstPickMade } from '../../game/elderSeeds';
import { familyMembers, hasCrossed, yourRooted } from '../../game/family';
import { nextPattern } from '../../game/patterns';
import { sharedPattern } from '../pairing/sharedPattern';
import type { RaiseStage } from '../../game/raising';
import { spotsWaiting } from '../../game/sport';
import type { GameState } from '../../game/state';
import { formatDuration } from '../format';

/** Every pattern two of your Meadow friends share (once per pair). */
function sharedByFriends(s: GameState): PatternId[] {
  const friends = yourRooted(s).map((i) => s.mothers![i]);
  return friends.flatMap((a, i) => friends.slice(i + 1).flatMap((b) => sharedPattern(a, b) ?? []));
}

/**
 * A pattern two of your Meadow friends share while nothing in the family wears the one after it yet, or null: the
 * gardener's hint (B2-1) lasts until that pairing's seed exists, so it's said for each pattern once.
 */
function meetingPattern(s: GameState): PatternId | null {
  const family = familyMembers(s);
  return sharedByFriends(s).find((p) => !family.some((m) => m.pattern?.kind === nextPattern(p))) ?? null;
}

/**
 * What the gardener says at the top of the Meadow now, or null: the spots line while that seed waits, the first choice,
 * the nudge toward a waiting elder (D243), a pattern two friends share (B2-1), or your first friend's first pollination
 * (until the first cross).
 */
export function gardenerLine(s: GameState): string | null {
  const { gardener } = FIRST_FRIEND;
  if (spotsWaiting(s)) return gardener.spots;
  if (!firstPickMade(s)) return gardener.pick;
  const nudged = nudgedElder(s);
  if (nudged !== null) return gardener.nudge.replace('{elder}', s.mothers![nudged].name);
  const meeting = meetingPattern(s);
  if (meeting) return gardener.patternsMeet.replaceAll('{pattern}', meeting);
  const first = yourRooted(s)[0];
  return first !== undefined && !hasCrossed(s) ? gardener.firstFlower.replace('{name}', s.mothers![first].name) : null;
}

/** Who says the gardener's line, for screen readers. */
export const GARDENER = 'The master gardener';

/** The huff's words (H1). */
export const huffText = (line: number): string => FIRST_FRIEND.huff[line];

/** An elder's line when tapped: their "pick me" while their seed is on offer. */
export const pickMeText = (personality: PersonalityId): string => FIRST_FRIEND.pickMe[personality];

/** A waiting elder's line by their bundle (D243). */
export const promiseText = (personality: PersonalityId): string => FIRST_FRIEND.promise[personality];

/** A waiting elder's bundle (D243): `🎁 Old Linden's seed`, and its condition, `When a child of Old Linden blooms`. */
export const bundleTitle = (elder: string): string => `🎁 ${elder}’s seed`;
export const bundleCondition = (elder: string): string => `When a child of ${elder} blooms`;

/** The bundle by elder `index` in the field, read out too: its condition while their gift waits, else null. */
export const bundleBy = (s: GameState, index: number): string | null =>
  (waitingElders(s).includes(index) ? bundleCondition(s.mothers![index].name) : null);

/**
 * The bundle's mark on the elder's spot, short enough for one line on a phone (the full condition is read out, and shown
 * in their details). [PLACEHOLDER: words and look, Arthur, D215]
 */
export const BUNDLE_MARK = '🎁 Raise a child';

/** The picker's line on a pairing whose child's bloom earns a gift (D243): `Counts for Old Linden's gift`. */
export const countsForGiftText = (elder: string): string => `Counts for ${elder}’s gift`;

/** The picker's gift line for a pairing of `a` and `b`, or null when it earns none. */
export function countsForGift(s: GameState, a: number, b: number): string | null {
  const elder = giftCountedFor(s, a, b);
  return elder === null ? null : countsForGiftText(s.mothers![elder].name);
}

/** The mark under an elder's name in the Meadow (they're the gardener's, PM call 8's "a mark"). */
export const ELDER_MARK = 'The gardener’s';

/** The offer's button and its subline: `Take Bramble's seed` · `Their own seed · 10s`. */
export const takeSeedText = (name: string): string => `Take ${name}’s seed`;
export const ownSeedSubline = (ms: number): string => `Their own seed · ${formatDuration(ms)}`;

/** A parent's greeting to their named child (S3), and who says it. */
export const greetingText = (personality: PersonalityId): string => FIRST_FRIEND.greeting[personality];

/** The unnamed sprout's tile label: short, so it fits a phone's plot (Arthur's spot-check). */
export const SPROUT_LABEL = 'Sprout';

/** The unnamed sprout's details title: `Corn sprout`. */
export const sproutTitle = (plant: PlantId): string => `${PLANTS[plant].name} sprout`;

/** The raise's next step on a friend's card: a wait (`Leaves in 45s`), or the bloom tap (`🌸 Bloom`); the leaves come on their own (L1). */
export type RaiseView = { wait: string } | { tap: 'flower'; label: string; sub: string };

/** What the raise box shows for this stage. */
export function raiseView(stage: RaiseStage): RaiseView {
  switch (stage.kind) {
    case 'sprout':
      return { wait: `🌿 Leaves in ${formatDuration(stage.leavesInMs)}` };
    case 'leaves':
      return { wait: `🌸 Flower in ${formatDuration(stage.flowerInMs)}` };
    case 'flowerDue':
      return { tap: 'flower', label: '🌸 Bloom', sub: 'They join the Meadow' };
  }
}
