// The elders' voices (D301, R3): your history with an elder picks the tier (new friends, then old friends once enough of
// their children have bloomed), the visit picks the line inside it; a fresh bloom of theirs or your return brings a
// reaction instead. Pure rules: `now` and the visit come in as arguments. Nothing new is saved: the tier is the family tree.

import { CARRIES_WORD, FIRST_FRIEND, type PersonalityId } from './content';
import type { Mother } from './mothers';
import type { GameState } from './state';
import { variantIndex } from './variants';

/** This visit: a key that changes on each return (so the lines are fresh), and when that return was (game time), if any. */
export type Visit = { key: number; backAt: number | null };

/** The stable pick among `lines` for these ids (rule A2, order 0: each elder's personality is their own). */
const pick = (lines: readonly string[], ids: readonly (string | number)[]): string => lines[variantIndex(lines.length, ids)];

/** Elder `elder`'s children who have bloomed (rooted in the Garden), oldest first. */
export const bloomedChildren = (s: GameState, elder: number): Mother[] =>
  (s.mothers ?? []).filter((m) => !m.elder && !!m.parents?.includes(elder));

/** The newest child of theirs wearing a pattern, as its word (`spots`), or null. */
function familyPattern(children: readonly Mother[]): string | null {
  const kind = children.map((m) => m.pattern?.kind).filter((k) => k && k !== 'plain').pop();
  return kind && kind !== 'plain' ? CARRIES_WORD[kind] : null;
}

const withPattern = (line: string, word: string): string => {
  const said = line.replaceAll('{pattern}', word);
  return line.startsWith('{pattern}') ? said[0].toUpperCase() + said.slice(1) : said;
};

/** Elder `elder`'s line once their seed is yours: a reaction if one is due, else their tier's line for this visit. */
export function givenText(s: GameState, elder: number, visit: Visit, now: number): string {
  const m = s.mothers![elder];
  const p: PersonalityId = m.personality;
  const { given, givenOld, elderReacts, reactMs } = FIRST_FRIEND;
  const children = bloomedChildren(s, elder);
  const newest = children.at(-1);
  if (newest && now - newest.since < reactMs) return pick(elderReacts.bloomed[p], [m.name, 'bloomed', newest.name]);
  if (visit.backAt !== null && now - visit.backAt < reactMs) return pick(elderReacts.back[p], [m.name, 'back', visit.key]);
  const word = familyPattern(children);
  const lines = [
    ...given[p],
    ...(children.length >= FIRST_FRIEND.oldFriendsAt ? givenOld[p] : []),
    ...(word ? elderReacts.pattern[p].map((line) => withPattern(line, word)) : []),
  ];
  return pick(lines, [m.name, 'given', visit.key]);
}

/** Elder `name`'s "pick me" line at the first choice, for this visit. */
export const pickMeText = (name: string, p: PersonalityId, visit: Visit): string => pick(FIRST_FRIEND.pickMe[p], [name, 'pickMe', visit.key]);

/** A waiting elder's line by their bundle (D243), for this visit. */
export const promiseText = (name: string, p: PersonalityId, visit: Visit): string => pick(FIRST_FRIEND.promise[p], [name, 'promise', visit.key]);

/** A parent's greeting to their named child: one line per child, the same every time their card opens. */
export const greetingText = (name: string, p: PersonalityId, child: string): string => pick(FIRST_FRIEND.greeting[p], [name, 'greeting', child]);
