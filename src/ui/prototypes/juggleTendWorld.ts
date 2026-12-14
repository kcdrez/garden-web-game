/** The juggle-and-tend test's little world (Option A, "a day with a price"): a 5x4 grid, six friends, one day's pace. Everything [PLACEHOLDER]. */
import type { Spot } from './walkTendWorld';

export type Need = 'thirst' | 'aphids';
export type Personality = 'panicker' | 'stoic' | 'sulker' | 'patient';
export type CellKind = 'grass' | 'well' | 'shed' | 'friend';
export type Friend = { id: string; name: string; emoji: string; personality: Personality; at: Spot; /** A child's "Corn's face, Radish's calm" line, the friend they want to meet, whether they have, and the look parent's name. */ history?: string; want?: string; met?: boolean; told?: boolean; parent?: string };

export const COLS = 5;
export const ROWS = 4;
export const START: Spot = { col: 2, row: 1 };
export const WELL: Spot = { col: 0, row: 0 };
export const SHED: Spot = { col: 4, row: 0 };

/**
 * [PLACEHOLDER: pace] A day is about 2 minutes; a call every 3-5 s (avg 4 s = ~30 spawn attempts), at most CAP showing,
 * so about 24 are really demanded (the cap skips a spawn when 4 are up). Reach: ~1.2 s between friends plus a ~7 s
 * well/shed round trip per refill. With 2 pours and 1 ladybug use that is ~6 s per answer (~19 a day, ~16 with
 * misjudged trips); with 3 and 2 it was ~3.5 s (~30+), so nothing was ever missed. Target: ~24 asked, ~16 reached.
 */
export const DAY_MS = 120000;
export const CAP = 4;
export const CALL_MIN_MS = 3000;
export const CALL_SPREAD_MS = 2000;
/** [PLACEHOLDER: pace] A call only counts as "left waiting" at day end if it has been showing this long. */
export const LEFT_MS = 15000;
/** [PLACEHOLDER: pace] The sulker turns cool after this long unanswered; standing with them this long warms them. */
export const SULK_MS = 25000;
export const COMPANY_MS = 3000;
/** [PLACEHOLDER: pace] After pollen reaches a second friend, the seedling sprouts this long later. */
export const SPROUT_MS = 15000;

/** [PLACEHOLDER: art] Voices: the panicker is loud and forgives, the stoic is quiet, the sulker turns cool, the patient shrugs. */
export const PERSONALITIES: Record<Personality, { bubbleMs: number; says: Record<Need, string>; thanks: string }> = {
  panicker: { bubbleMs: 6000, says: { thirst: 'AHH! So thirsty! Water! Help!', aphids: 'BUGS! BUGS! Get them off!' }, thanks: 'Oh thank you!! All forgiven!' },
  stoic: { bubbleMs: 2000, says: { thirst: '...a little dry.', aphids: '...something is chewing.' }, thanks: 'Mm. Thanks.' },
  sulker: { bubbleMs: 3000, says: { thirst: 'Hmph. Parched, not that you noticed.', aphids: 'Aphids. Typical.' }, thanks: '...fine. Thank you.' },
  patient: { bubbleMs: 3000, says: { thirst: 'A sip would be nice. No rush.', aphids: 'A few aphids. Take your time.' }, thanks: 'Lovely. No hurry at all.' },
};

export const START_FRIENDS: Friend[] = [
  { id: 'corn', name: 'Corn', emoji: '🌽', personality: 'panicker', at: { col: 1, row: 0 } },
  { id: 'radish', name: 'Radish', emoji: '🥕', personality: 'stoic', at: { col: 3, row: 0 } },
  { id: 'sunflower', name: 'Sunflower', emoji: '🌻', personality: 'sulker', at: { col: 1, row: 2 } },
  { id: 'herb', name: 'Herb', emoji: '🌿', personality: 'patient', at: { col: 3, row: 2 } },
  { id: 'tomato', name: 'Tomato', emoji: '🍅', personality: 'panicker', at: { col: 0, row: 3 } },
  { id: 'lavender', name: 'Lavender', emoji: '🪻', personality: 'stoic', at: { col: 4, row: 3 } },
];
/** [PLACEHOLDER: art] The sulker says why they went cool: the unanswered need. */
export const COOL_SAYS: Record<Need, string> = { thirst: 'Still dry. I did ask.', aphids: 'Still buggy. I did say.' };

export const NEED_EMOJI: Record<Need, string> = { thirst: '💧', aphids: '🐛' };
export const NEED_WORD: Record<Need, string> = { thirst: 'is thirsty', aphids: 'has aphids' };
/** Which carried tool answers which need. */
export const ANSWERS: Record<'can' | 'box', Need> = { can: 'thirst', box: 'aphids' };

/** [PLACEHOLDER: pace] How many uses a carried tool holds before it is used up. */
export const TOOL_USES: Record<'can' | 'box', number> = { can: 2, box: 1 };
/** [PLACEHOLDER: art] One small icon per remaining use, shown beside the carried tool. */
export const USE_ICON: Record<'can' | 'box', string> = { can: '💧', box: '🐞' };
/** [PLACEHOLDER: art] One-word personality tags for the ghost card. */
export const PERSONALITY_WORD: Record<Personality, string> = { stoic: 'calm', panicker: 'loud', sulker: 'cool', patient: 'easy' };

export const same = (a: Spot, b: Spot) => a.col === b.col && a.row === b.row;
export const friendAt = (friends: Friend[], s: Spot) => friends.find((f) => same(f.at, s));
export const friendById = (friends: Friend[], id: string) => friends.find((f) => f.id === id)!;
export function cellKind(s: Spot, friends: Friend[]): CellKind {
  if (same(s, WELL)) return 'well';
  if (same(s, SHED)) return 'shed';
  return friendAt(friends, s) ? 'friend' : 'grass';
}
