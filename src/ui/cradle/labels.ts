// Words for the cradle row (D225, Arthur's layout note). Pure: views in, words out. [PLACEHOLDER: words; the look waits
// for the UI/UX pass, D215]

import type { NextBee } from '../../game/bees';
import { formatDuration } from '../format';
import { bothNames, nextBeeText } from '../pairing/labels';
import { cellTimerMs, needsYou, type CellView } from './rowView';

/** A place's pill, icon and word (never colour alone): `🎀 Ready`, `✏️ Name`, `🌸 Bloom`, `⏱ 1m 20s`, `🐝 40s`. */
export function cellPill(cell: CellView): string {
  switch (cell.kind) {
    case 'flying':
      return `🐝 ${formatDuration(cell.remainingMs)}`;
    case 'pod':
      return '🎀 Ready';
    case 'name':
      return '✏️ Name';
    case 'bloom':
      return '🌸 Bloom';
    default:
      return `⏱ ${formatDuration(cellTimerMs(cell)!)}`;
  }
}

/** A seedling by its parents, for places with no name yet: `Pip and Moss`. */
const parentsOf = (cell: CellView): string => bothNames(...cell.names);

/** Who's in the place, under its art: the friend's name, else the parents'. */
export const cellName = (cell: CellView): string => ('name' in cell ? cell.name : parentsOf(cell));

/** A place read out (Arthur's note): `Pip and Moss's pod, ready to open`, `Wren, leaves, flower in 1m 20s`. */
export function cellLabel(cell: CellView): string {
  switch (cell.kind) {
    case 'flying':
      return `Bee out with ${parentsOf(cell)}, back in ${formatDuration(cell.remainingMs)}`;
    case 'pod':
      return `${parentsOf(cell)}'s pod, ready to open${cell.wrapped ? ', new' : ''}`;
    case 'seed':
      return `Seedling of ${parentsOf(cell)}, sprouts in ${formatDuration(cell.sproutInMs)}`;
    case 'name':
      return `Seedling of ${parentsOf(cell)}, sprout, ready to name`;
    case 'growing':
      return `${cell.name}, ${cell.leaves ? 'leaves' : 'sprout'}, flower in ${formatDuration(cell.flowerInMs)}`;
    case 'bloom':
      return `${cell.name}, ready to bloom`;
  }
}

/** `2 ready`, `1 to name`, `1 to bloom` for the places that wait for the player, in that order. */
function waitingParts(cells: CellView[]): string[] {
  const count = (kind: CellView['kind']) => cells.filter((c) => c.kind === kind).length;
  const parts: [number, string][] = [[count('pod'), 'ready'], [count('name'), 'to name'], [count('bloom'), 'to bloom']];
  return parts.filter(([n]) => n > 0).map(([n, words]) => `${n} ${words}`);
}

/** The row's one summary line: `2 ready · 1 to name`, or `All growing · Next 40s`, or nothing on its way. */
export function rowSummary(cells: CellView[]): string {
  const waiting = waitingParts(cells.filter(needsYou));
  if (waiting.length) return waiting.join(' · ');
  const timers = cells.flatMap((c) => cellTimerMs(c) ?? []);
  return timers.length ? `All growing · Next ${formatDuration(Math.min(...timers))}` : NOTHING_COMING;
}

/** The summary with nothing in the row. */
export const NOTHING_COMING = 'Nothing on its way yet';

/** The row as a list, read out: `Coming, 5`. */
export const rowListLabel = (n: number): string => `Coming, ${n}`;

/** The hive chip at the row's start: `🐝 2 home`, and read out. */
export const hiveChipText = (home: number): string => `🐝 ${home} home`;
export const hiveChipLabel = (home: number): string => `${home} ${home === 1 ? 'bee' : 'bees'} home`;

/** What the next bee waits for (D229): `Another bee after 2 more pairings`, or a friend's bloom. */
export const nextBeeWords = (next: NextBee): string =>
  (next.kind === 'pairings' ? nextBeeText(next.pairings) : 'Another bee when your next friend blooms');

/** The pod card's line for one seed (an all-alike pod, D232): raise it, or let them all drift. */
export const RAISE_THIS_ONE = 'Tap the seed to raise them, or let them all drift.';

/** The pod card's other answer (D228), and its light line (D223 item 3). */
export const LET_DRIFT = 'Let them all drift';
export const DRIFT_SUB = 'Off on the wind, to grow somewhere else';

/** A planted seed's card: `Sprouts in 8s`. */
export const sproutsInText = (ms: number): string => `Sprouts in ${formatDuration(ms)}`;

/** The toasts: a seed planted in its place, a pod let drift, a bloom (in their voice, with Undo). */
export const plantedMessage = (names: [string, string]): string => `🌱 ${bothNames(...names)}'s seedling is planted`;
export const DRIFT_MESSAGE = '🍃 They drifted off on the wind';
export const bloomedText = (name: string): string => `🌸 ${name} is in flower`;
