// The gardener's flavour lines (D300, Option B "sometimes"): which moments are happening, which are new, and whether
// the gardener says one now. Pure rules: `now` (the game clock, for moments) and `at` (real time, for the gardener's
// own pace) come in as arguments. Nothing here is saved: a missed line is simply missed.

import { GARDENER_FLAVOUR, type FlavourTrigger } from './content';
import { homeBees } from './bees';
import { hasSprouted, plantedIn, sproutAt } from './cradle';
import { errandDoneAt, pendingFind } from './errand';
import type { NurseryRules } from './nursery';
import { pestHere } from './pests';
import { isBloomed, isRaised } from './raising';
import type { GameState } from './state';
import { variantIndex } from './variants';

/** Something happening in the game the gardener might notice. `key` is stable while it lasts, new when it's new. */
export interface Moment {
  key: string;
  trigger: FlavourTrigger;
  /** Whose moment (the friend's name, the bee's number, the place), for a stable pick. */
  subject: string | number;
  /** The friend's name, for lines that say it. Missing: lines with `{name}` are skipped. */
  name?: string;
}

/** A flavour line the gardener said this visit (cleared or faded, it still counts). */
export type Shown = { trigger: FlavourTrigger; at: number };

/** Every moment true at `now`. A moment is noticed when its key first appears (see `newMoments`). */
export function momentsNow(s: GameState, now: number, rules: NurseryRules = {}): Moment[] {
  const out: Moment[] = [];
  for (let spot = 0; spot < s.nursery.length; spot++) {
    const cell = plantedIn(s, spot);
    if (!cell || !hasSprouted(cell, now)) continue;
    const name = cell.friend?.name;
    const id = `${spot}:${cell.plantedAt}`;
    out.push({ key: `sprout:${id}`, trigger: 'sprout', subject: name ?? spot, name });
    if (!isRaised(cell)) continue;
    if (isBloomed(cell, now)) out.push({ key: `bloom:${id}`, trigger: 'bloom', subject: cell.friend.name, name: cell.friend.name });
    const { pests = [], bites = [] } = cell.friend.raise;
    const pest = pestHere(cell.stages, sproutAt(cell), pests, now, bites);
    if (pest) out.push({ key: `pest:${id}:${pest.kind}`, trigger: 'pest', subject: cell.friend.name });
  }
  for (const bee of homeBees(s, now, rules)) out.push({ key: `bee:${bee}`, trigger: 'bee', subject: bee });
  for (const bee of Object.keys(s.errands ?? {}).map(Number)) {
    if (pendingFind(s, bee, now)) out.push({ key: `errand:${bee}:${errandDoneAt(s, bee)}`, trigger: 'errand', subject: bee });
  }
  if (s.pairings) out.push({ key: `pairing:${s.pairings}`, trigger: 'pairing', subject: s.pairings });
  const friends = [...s.plots.map((p) => p?.friend), ...s.nursery.map(({ clearing }) => (clearing?.stage === 'planted' ? clearing.friend : undefined))];
  for (const f of friends) if (f?.said?.tells) out.push({ key: `lens:${f.name}:${f.said.at}`, trigger: 'lens', subject: f.name, name: f.name });
  return out;
}

/** The moments whose keys weren't there before. */
export const newMoments = (before: ReadonlySet<string>, moments: readonly Moment[]): Moment[] => moments.filter((m) => !before.has(m.key));

/** The words for a moment: a stable pick (rule A2) among its lines, `order` = how many of its kind were said this visit. */
export function flavourText(m: Moment, order = 0): string {
  const all = GARDENER_FLAVOUR.lines[m.trigger];
  const lines = m.name ? all : all.filter((line) => !line.includes('{name}'));
  const line = lines[variantIndex(lines.length, [m.trigger, m.subject, m.key], order)] ?? all[0];
  return m.name ? line.replaceAll('{name}', m.name) : line;
}

/**
 * What the gardener says now about these new moments, or null: at most `capPerVisit` a visit, `cooldownMs` apart, never
 * the same kind twice in a row, idle once a visit; of several moments the highest in `priority` wins and the rest are
 * dropped. [PLACEHOLDER: the proposal's "a kind's first time ever skips the cooldown" needs saved state; left out (D300)]
 */
export function nextFlavour(moments: readonly Moment[], shown: readonly Shown[], at: number): { trigger: FlavourTrigger; text: string } | null {
  const { capPerVisit, cooldownMs, priority } = GARDENER_FLAVOUR.rules;
  const last = shown.at(-1);
  if (shown.length >= capPerVisit || (last && at - last.at < cooldownMs)) return null;
  const said = (t: FlavourTrigger) => shown.filter((x) => x.trigger === t).length;
  const pick = moments
    .filter((m) => m.trigger !== last?.trigger && !(m.trigger === 'idle' && said('idle') > 0))
    .sort((a, b) => priority.indexOf(a.trigger) - priority.indexOf(b.trigger))[0];
  return pick ? { trigger: pick.trigger, text: flavourText(pick, said(pick.trigger)) } : null;
}
