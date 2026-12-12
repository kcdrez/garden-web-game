// Words for the cradle row (D225, Arthur's layout note). Pure: views in, words out. [PLACEHOLDER: words; the look waits
// for the UI/UX pass, D215]

import type { NextBee } from '../../game/bees';
import { BITE, PESTS, STAGE_MOMENTS, type Lean, type PestKind } from '../../game/content';
import type { StageNow } from '../../game/stages';
import { formatClockTime, formatDuration } from '../format';
import { bothNames, nextBeeText } from '../pairing/labels';
import { stageActionLine, stageHeadText, stageNoun, stageSpoken } from './stageWords';
import { cellTimerMs, needsYou, type CellView, type NextEvent } from './rowView';

/** The one icon for a growing friend's stage (D263). [PLACEHOLDER: stage art waits, D215] */
const STAGE_ICON = '🌱';

/** A growing friend's pill: their stage and the time to the next, no verb (`🌱 Leafling · 20s`). */
const stagePill = ({ stage, nextInMs }: StageNow): string => `${STAGE_ICON} ${stageNoun(stage)} · ${formatDuration(nextInMs)}`;

/** A growing friend's stage row on their card: `🌱 Leafling · growing → Bud · 20s`. */
export const stageRowText = ({ stage, nextInMs }: StageNow): string => `${STAGE_ICON} ${stageNoun(stage)} · ${stageActionLine(stage, nextInMs)}`;

/** A bloomed friend's pill and place words (D283). [PLACEHOLDER: words] */
const MOVE_PILL = '🌸 Ready: move';
export const MOVE_BUTTON = '🌸 Move to Garden';

/** A place's pill, icon and word (never colour alone): `🎀 Ready`, `✏️ Name`, `🌱 Leafling · 20s`, `⏱ 8s`, `🐝 40s`. */
export function cellPill(cell: CellView): string {
  switch (cell.kind) {
    case 'flying':
      return `🐝 ${formatDuration(cell.remainingMs)}`;
    case 'pod':
      return '🎀 Ready';
    case 'name':
      return '✏️ Name';
    case 'bloomed':
      return MOVE_PILL;
    case 'growing':
      return cell.pest ? `${PESTS.kinds[cell.pest].icon} ${PESTS.kinds[cell.pest].word}` : stagePill(cell.stage);
    default:
      return `⏱ ${formatDuration(cellTimerMs(cell)!)}`;
  }
}

/** A seedling by its parents, for places with no name yet: `Pip and Moss`. */
const parentsOf = (cell: CellView): string => bothNames(...cell.names);

/** Who's in the place, under its art: the friend's name, else the parents'. */
export const cellName = (cell: CellView): string => ('name' in cell ? cell.name : parentsOf(cell));

/** A place read out (Arthur's note): `Pip and Moss's pod, ready to open`, `Wren, a leafling, growing into a bud in 20 seconds.`. */
export function cellLabel(cell: CellView): string {
  switch (cell.kind) {
    case 'flying':
      return `Bee out with ${parentsOf(cell)}, back in ${formatDuration(cell.remainingMs)}`;
    case 'pod':
      return `${parentsOf(cell)}'s pod, ready to open${cell.wrapped ? ', new' : ''}`;
    case 'seed':
      return stageSpoken(`Seedling of ${parentsOf(cell)}`, 'seed', cell.sproutInMs);
    case 'name':
      return `Seedling of ${parentsOf(cell)}, sprout, ready to name`;
    case 'bloomed':
      return `${cell.name}, bloomed, ready to move to the Garden`;
    case 'growing':
      return stageSpoken(cell.name, cell.stage.stage, cell.stage.nextInMs) + (cell.pest ? ` ${PESTS.kinds[cell.pest].word}.` : '');
  }
}

/** `2 ready`, `1 to name` for the places that wait for the player, in that order. */
function waitingParts(cells: CellView[]): string[] {
  const count = (kind: CellView['kind']) => cells.filter((c) => c.kind === kind).length;
  const pests = cells.filter((c) => c.kind === 'growing' && c.pest).length;
  const parts: [number, string][] = [[count('pod'), 'ready'], [count('name'), 'to name'], [count('bloomed'), 'to move'], [pests, PESTS.waiting]];
  return parts.filter(([n]) => n > 0).map(([n, words]) => `${n} ${words}`);
}

/** Under this, a time to come is a countdown; beyond, a clock time (D249). */
const COUNTDOWN_UNDER_MS = 10 * 60_000;

/** When something `inMs` from `now` happens (D249): `in 4m 10s` under 10 min, else `at 14:20`. */
export const readyWhen = (inMs: number, now: number): string =>
  (inMs < COUNTDOWN_UNDER_MS ? `in ${formatDuration(inMs)}` : `at ${formatClockTime(now + inMs)}`);

/** Each next event in words. [PLACEHOLDER: words, D249] */
const EVENT_WORDS: Record<NextEvent['what'], string> = { pod: 'pod ready', sprout: 'sprout', flower: 'flower', bee: 'bee home' };

/** The next thing to happen (D249): `Next bee home at 14:20`, `Next pod ready in 40s`. */
export const nextEventText = (next: NextEvent, now: number): string => `Next ${EVENT_WORDS[next.what]} ${readyWhen(next.inMs, now)}`;

/**
 * The row's one summary line: `2 ready · 1 to name`; else `All growing · ` and the next thing to happen (a resting bee
 * home too, D249); else nothing on its way.
 */
export function rowSummary(cells: CellView[], next: NextEvent | null, now: number): string {
  const waiting = waitingParts(cells.filter(needsYou));
  if (waiting.length) return waiting.join(' · ');
  if (!next) return NOTHING_COMING;
  return cells.length ? `All growing · ${nextEventText(next, now)}` : nextEventText(next, now);
}

/** The summary with nothing in the row. */
export const NOTHING_COMING = 'Nothing on its way yet';

/** The row as a list, read out: `Coming, 5`. */
export const rowListLabel = (n: number): string => `Coming, ${n}`;

/** The hive chip at the row's start: `🐝 2 home`, and read out. */
export const hiveChipText = (home: number): string => `🐝 ${home} home`;
export const hiveChipLabel = (home: number): string => `${home} ${home === 1 ? 'bee' : 'bees'} home`;

/** The hive chip's resting line (D247): `1 resting, home in 4m 10s` (the first home), or `2 resting, home at 14:20`. */
export const restingWords = (resting: number, homeInMs: number, now: number): string =>
  `${resting} resting, home ${readyWhen(homeInMs, now)}`;

/** What the next bee waits for (D229): `Another bee after 2 more pairings`, or a friend's bloom. */
export const nextBeeWords = (next: NextBee): string =>
  (next.kind === 'pairings' ? nextBeeText(next.pairings) : 'Another bee when your next friend blooms');

/** The pod card's other answer (D228), and its light line (D223 item 3). */
export const LET_DRIFT = 'Let them all drift';
export const DRIFT_SUB = 'Off on the wind, to grow somewhere else';

/** A planted seed's card line: `Seed · cracking open → Sprout · 8s`. */
export const seedHeadText = (ms: number): string => stageHeadText('seed', ms);

/** A pod in the bee's care, its card line: `Pod · pollinating → Seed · 40s`. */
export const podHeadText = (ms: number): string => stageHeadText('pod', ms);

/** The toast for a friend moved to the Garden. */
export const movedMessage = (name: string): string => `🌸 ${name} moved to the Garden`;

/** The toasts: a seed planted in its place, a pod let drift. */
export const plantedMessage = (names: [string, string]): string => `🌱 ${bothNames(...names)}'s seedling is planted`;
export const DRIFT_MESSAGE = '🍃 They drifted off on the wind';

/** The toast for sending the helper. */
/** The toast after a bite (D268). */
export const biteMessage = (name: string): string => BITE.toast.replace('{name}', name);

export const tendMessage = (kind: PestKind): string => `${PESTS.kinds[kind].helper.icon} ${PESTS.kinds[kind].helper.sent}`;

/** The pest card's button: send the helper, or why not (busy for a while). */
export const sendHelperText = (kind: PestKind, busyMs: number): string => {
  const { icon, send } = PESTS.kinds[kind].helper;
  return `${icon} ${busyMs > 0 ? `${PESTS.helper.busy} · ${formatDuration(busyMs)}` : send}`;
};

/** The toast for a lean: `Leans toward the sun`. */
export const leanMessage = (lean: Lean): string => STAGE_MOMENTS.leans[lean].card;

/** The pest card's two outcomes, shown up front (3A): tend it, or ignore it. */
export const pestOutcomeLines = (): string[] => [
  PESTS.outcomes.tend,
  PESTS.outcomes.ignore.replace('{pct}', String(Math.round(PESTS.slowdown[1] * 100))),
];
