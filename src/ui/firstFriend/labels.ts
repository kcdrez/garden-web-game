// Words for the first-friend slice (Meadow builds): the gardener's note, the elders' offers, raising a friend and the
// huff. Pure: state and names in, words out. The lines themselves live in content.ts (FIRST_FRIEND).
// [PLACEHOLDER: words; names last]

import { FIRST_FRIEND, PLANTS, type PatternId, type PersonalityId, type PlantId } from '../../game/content';
import { firstPickMade, offeredElders } from '../../game/elderSeeds';
import { familyMembers, hasCrossed, yourRooted } from '../../game/family';
import { nextPattern } from '../../game/patterns';
import { sharedPattern } from '../pairing/sharedPattern';
import type { RaiseStage } from '../../game/raising';
import type { GameState } from '../../game/state';
import { formatDuration } from '../format';

/** A spotted seed from outside, opened, waits in the nursery (the spots moment): the gardener says so on the open (D214). */
const sportWaiting = (s: GameState): boolean =>
  s.nursery.some(({ clearing }) => clearing?.stage === 'hatched' && clearing.seen && clearing.seedling.sport);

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
 * What the gardener says at the top of the Meadow now, or null: the spots line while that seed waits, an elder's offer,
 * the first choice, a pattern two friends share (B2-1), or your first friend's first pollination (until the first cross).
 */
export function gardenerLine(s: GameState): string | null {
  const { gardener } = FIRST_FRIEND;
  if (sportWaiting(s)) return gardener.spots;
  if (!firstPickMade(s)) return gardener.pick;
  const offer = offeredElders(s)[0];
  if (offer !== undefined) return gardener.offer.replace('{elder}', s.mothers![offer].name);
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

/** The toast when the leaves are tapped: `🌿 Fern has leaves`. */
export const leavesMessage = (name: string): string => `🌿 ${name} has leaves`;

/** The raise's next step on a friend's details: a wait (`Leaves in 45s`), or the tap (`🌿 Leaves`, `🌸 Flower`). */
export type RaiseView = { wait: string } | { tap: 'leaves' | 'flower'; label: string; sub: string };

/** What the raise box shows for this stage. */
export function raiseView(stage: RaiseStage): RaiseView {
  switch (stage.kind) {
    case 'sprout':
      return { wait: `🌿 Leaves in ${formatDuration(stage.leavesInMs)}` };
    case 'leavesDue':
      return { tap: 'leaves', label: '🌿 Leaves', sub: 'They’re ready to show you' };
    case 'leaves':
      return { wait: `🌸 Flower in ${formatDuration(stage.flowerInMs)}` };
    case 'flowerDue':
      return { tap: 'flower', label: '🌸 Flower', sub: 'Then they move to the Meadow' };
  }
}
