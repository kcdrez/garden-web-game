// A kept plant's voice (D50, speaking plants A): which line they say now, whether the player has
// heard it yet, and its words. Pure rules: `now` comes in as an argument. A line is a moment and
// when it happened; things you do are stored on the plant (`said`), the rest is read from time.

import { VOICE, type PersonalityId, type VoiceLineId } from './content';
import { variantIndex } from './variants';

/** A build's lines: every moment, in every voice (VOICE, or the Meadow builds' over it, see mode.ts). */
export type VoiceLines = Record<VoiceLineId, Record<PersonalityId, string[]>>;
import type { MotherState } from './drinking';
import { stageTimes, type Friend } from './friends';
import type { Plot } from './growth';
import type { Mother } from './mothers';
import type { GameState } from './state';

/** A moment a kept plant speaks at. The first meeting (`named`) has two lines: `named`, then `intro`. */
export type VoiceMoment = Exclude<VoiceLineId, 'intro'>;

/** A line from something the player did, stored on the plant: named, first gift collected, watered. */
export interface Said {
  line: 'named' | 'firstGift' | 'watered';
  at: number;
  /** This watering also said their lens line (lensLines.ts): a second bubble after the first. */
  tells?: true;
}

/** The line a kept plant says now, and when its moment happened. */
export interface VoiceEvent {
  moment: VoiceMoment;
  at: number;
  tells?: true;
}

/** The newest of these (the first one wins a tie). */
const latest = (events: VoiceEvent[]): VoiceEvent => events.reduce((a, b) => (b.at > a.at ? b : a));

/**
 * A kept plant's latest line: what you did last, or growing up, or being ready, whichever came last (one being raised
 * keeps their naming line until they bloom; an old save's leaves line, D190, is no longer said, D246).
 */
export function friendVoice(plot: Pick<Plot, 'plant'>, friend: Friend, now: number): VoiceEvent {
  if (friend.raise) return { moment: 'named', at: friend.since };
  const said = friend.said ?? { line: 'named', at: friend.since };
  const { grownMs, readyMs } = stageTimes(plot, friend);
  const grown: VoiceEvent = { moment: 'grown', at: friend.since + grownMs };
  const ready: VoiceEvent = { moment: 'ready', at: friend.since + readyMs };
  return latest([{ moment: said.line, at: said.at, ...(said.tells ? { tells: true as const } : {}) }, ...[grown, ready].filter((e) => e.at <= now)]);
}

/** A rooted plant's line: napping while they nap (since their gift paused), else putting down roots or their pairing's latest. */
export function motherVoice(mother: Mother, state: MotherState): VoiceEvent {
  if (state === 'napping') return { moment: 'napping', at: mother.pausedAt ?? mother.graduatedAt };
  const roots: VoiceEvent = { moment: 'roots', at: mother.graduatedAt };
  return mother.said ? latest([roots, { moment: mother.said.line, at: mother.said.at }]) : roots;
}

/** Is this line new to the player (said after the newest one they've seen)? */
export const isNewLine = (event: VoiceEvent, heard: number | undefined): boolean => heard === undefined || event.at > heard;

/**
 * The bubbles to show: one per line. The first meeting shows both beats while it's new; later, only
 * who they are (beat 2), until a new moment replaces it.
 */
export function voiceBubbles(moment: VoiceMoment, fresh: boolean): VoiceLineId[] {
  if (moment !== 'named') return [moment];
  return fresh ? ['named', 'intro'] : ['intro'];
}

/**
 * The variant they say (dialogue variety, rule A2): stable for this name and line, moved on by `order` (the friends of
 * their personality before them; see friendOrder), so the card, the toast and the screen-reader text agree.
 */
const variantOf = (line: VoiceLineId, personality: PersonalityId, name: string, lines: VoiceLines, order: number): string => {
  const variants = lines[line][personality];
  return variants[variantIndex(variants.length, [name, line], order)];
};

/** A line's words with their name in: `Pip. I like that. Thank you.` */
export const voiceText = (line: VoiceLineId, personality: PersonalityId, name: string, lines: VoiceLines = VOICE, order = 0): string =>
  variantOf(line, personality, name, lines, order).replace('{name}', name);

/** A line as screen readers hear it after "Pip says:": a leading name is dropped (`I like that. Thank you.`). */
export const spokenText = (line: VoiceLineId, personality: PersonalityId, name: string, lines: VoiceLines = VOICE, order = 0): string =>
  variantOf(line, personality, name, lines, order).replace(/^\{name\}[.!,]?\s*/, '').replace('{name}', name);

/** The player has seen the line said `at` on the kept plant on this tile (same state if nothing changes). */
export function hearFriend(s: GameState, tile: number, at: number): GameState {
  const plot = s.plots[tile];
  if (!plot?.friend || (plot.friend.heard ?? -Infinity) >= at) return s;
  const plots = s.plots.slice();
  plots[tile] = { ...plot, friend: { ...plot.friend, heard: at } };
  return { ...s, plots };
}

/** The player has seen the line said `at` on this rooted plant (same state if nothing changes). */
export function hearMother(s: GameState, index: number, at: number): GameState {
  const mother = s.mothers?.[index];
  if (!mother || (mother.heard ?? -Infinity) >= at) return s;
  const mothers = s.mothers!.slice();
  mothers[index] = { ...mother, heard: at };
  return { ...s, mothers };
}

/** The voice toast just said the newest rooted plant's roots line: it's heard, so their details don't replay it. */
export function hearNewestRoots(s: GameState): GameState {
  const index = (s.mothers?.length ?? 0) - 1;
  return index < 0 ? s : hearMother(s, index, s.mothers![index].graduatedAt);
}

/** Is this the first kept plant with their personality (no rooted one, and none kept before them)? Their word gets `New`. */
export function firstOfPersonality(s: GameState, friend: Friend): boolean {
  const same = (p: { personality: PersonalityId }) => p.personality === friend.personality;
  if ((s.mothers ?? []).some(same)) return false;
  return !s.plots.some((p) => p?.friend && p.friend !== friend && same(p.friend) && p.friend.since < friend.since);
}

const samePersonality = (personality: PersonalityId) => (p: { personality: PersonalityId }) => p.personality === personality;

/** How many rooted plants have this personality: the order the next one to root gets (what the roots toast uses). */
export const rootedCount = (s: GameState, personality: PersonalityId): number => (s.mothers ?? []).filter(samePersonality(personality)).length;

/** A kept plant's place among their personality (rooted ones first, then kept ones that came before): its variant offset. */
export function friendOrder(s: GameState, friend: Friend): number {
  const before = s.plots.filter((p) => p?.friend && p.friend !== friend && samePersonality(friend.personality)(p.friend) && p.friend.since < friend.since);
  return rootedCount(s, friend.personality) + before.length;
}

/** A rooted plant's place among their personality's rooted plants (those before them in the Meadow). */
export const motherOrder = (s: GameState, index: number): number => {
  const mothers = s.mothers ?? [];
  return mothers.slice(0, index).filter(samePersonality(mothers[index]?.personality)).length;
};

/** How many kept and rooted plants have this personality: the order a sprout's first words get (they have no name yet). */
export const keptCount = (s: GameState, personality: PersonalityId): number =>
  rootedCount(s, personality) + s.plots.filter((p) => p?.friend && samePersonality(personality)(p.friend)).length;
