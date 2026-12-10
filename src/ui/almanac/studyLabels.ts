// The study button's words and checks (spec §4 "The study button"; D58, D144 item 1), and the honey hint (D58).

import { RESEARCH, researchTitle, type ResearchDef, type ResearchId } from '../../game/content';
import type { ResearchItemStatus, ResearchView } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Blocked } from '../actions/types';
import { lockedLevelCallout } from '../actions/nudges';
import { withPlaceLink, type LinkedText } from '../common/links';
import { formatDuration } from '../format';
import { spokenDuration } from '../garden/recipe';
import { researcherWords } from '../header/researcherLabels';
import { missingLevels } from './bookLabels';

/** `−20 🍯 −5 📖`: a minus on every amount (§4a), honey first. */
export const researchCost = (def: ResearchDef): string => `−${def.cost} 🍯${def.notes ? ` −${def.notes} 📖` : ''}`;

/** `20 Honey, 5 Notes`: the price as a screen reader hears it. */
const spokenCost = (def: ResearchDef): string =>
  `${def.cost} Honey${def.notes ? `, ${def.notes} Note${def.notes === 1 ? '' : 's'}` : ''}`;

/** You have the honey and notes this level costs. */
const canAfford = (s: GameState, def: ResearchDef): boolean => s.honey >= def.cost && s.notes >= def.notes;

/**
 * Why an open level's button can't start for lack of honey or notes (D58), honey first:
 * `Need 12 more 🍯` and what a screen reader hears (`need 12 more Honey`); null when you have both.
 */
export function studyShortWords(s: GameState, def: ResearchDef): { sub: string; spoken: string } | null {
  if (s.honey < def.cost) {
    const n = Math.ceil(def.cost - s.honey); // honey keeps its fraction (B2): 9.04 of 10 still needs 1
    return { sub: `Need ${n} more 🍯`, spoken: `need ${n} more Honey` };
  }
  if (s.notes < def.notes) {
    const n = def.notes - s.notes;
    return { sub: `Need ${n} more 📖`, spoken: `need ${n} more Note${n === 1 ? '' : 's'}` };
  }
  return null;
}

/** Why the button is blocked, as a screen reader hears it: locked, the researcher busy, short (none when it can start). */
function spokenReasons(s: GameState, def: ResearchDef, status: ResearchItemStatus, busy: boolean): string[] {
  if (status === 'locked') return [`locked: needs ${missingLevels(s, def.id).map(researchTitle).join(' and ')}`];
  const short = studyShortWords(s, def);
  return [busy ? 'the researcher is busy' : '', short?.spoken ?? ''].filter(Boolean);
}

/**
 * A study button's two lines and its one spoken sentence: the price over the time, or over `Need 3 more 📖` on an open
 * level you can't afford; `Study Busy wings 1: 10 Honey, 15 minutes.` plus why it's blocked.
 */
export function studyButtonWords(s: GameState, def: ResearchDef, status: ResearchItemStatus, busy: boolean) {
  const short = status === 'available' ? studyShortWords(s, def) : null;
  const reasons = spokenReasons(s, def, status, busy).map((r) => `, ${r}`).join('');
  const spoken = `Study ${researchTitle(def.id)}: ${spokenCost(def)}, ${spokenDuration(def.durationMs)}${reasons}.`;
  return { price: researchCost(def), sub: short?.sub ?? formatDuration(def.durationMs), spoken };
}

/**
 * Why this level can't start (D144 item 1), or null when it can; every blocked tap nudges. Locked: a callout says which
 * level it needs, with a shortcut to it (`goTo`). Something else is being studied: the researcher's words. Short: the
 * currency pulses, and the button says how much more.
 */
export function studyBlocked(
  s: GameState, def: ResearchDef, status: ResearchItemStatus, current: ResearchView['current'], goTo: (id: ResearchId) => void,
): Blocked | null {
  if (status === 'locked') {
    const needs = missingLevels(s, def.id)[0];
    return { why: lockedLevelCallout(needs, () => goTo(needs)) };
  }
  if (status !== 'available') return {};
  if (current) {
    const words = researcherWords(current);
    return { why: { title: words.title, sub: words.sub } };
  }
  if (s.honey < def.cost) return { short: 'honey' };
  if (s.notes < def.notes) return { short: 'notes' };
  return null;
}

/** The studied row's status in the button's place: `📖 9m 59s` over `Studying`, and its sentence (not a live region). */
export const studyingStatus = (remainingMs: number) =>
  ({ time: `📖 ${formatDuration(remainingMs)}`, spoken: `Studying, ${spokenDuration(remainingMs)} left` });

/** The Almanac's top line (D58): shown while some level is open and you can't afford any of them. */
export function honeyHint(s: GameState, research: ResearchView): LinkedText | null {
  const open = research.items.filter((i) => i.status === 'available').map((i) => RESEARCH[i.id]);
  if (!open.length || open.some((def) => canAfford(s, def))) return null;
  return withPlaceLink('Chapters cost 🍯 Honey from the ', 'bees', '.');
}
