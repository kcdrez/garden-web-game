/** The juggle-and-tend test's little world (Option E): a 5x4 grid, four friends with four personalities, and the pace. Everything [PLACEHOLDER]. */
import type { Spot } from './walkTendWorld';

export type Need = 'thirst' | 'aphids';
export type Personality = 'panicker' | 'stoic' | 'sulker' | 'patient';
export type PlantId = 'corn' | 'radish' | 'sunflower' | 'herb';
export type Tint = 'lush' | 'hardy';
export type CellKind = 'grass' | 'well' | 'shed' | 'nursery' | 'plot' | 'plant';

export const COLS = 5;
export const ROWS = 4;
export const START: Spot = { col: 2, row: 1 };
export const WELL: Spot = { col: 0, row: 0 };
export const SHED: Spot = { col: 4, row: 0 };
export const NURSERY: Spot = { col: 0, row: 3 };
export const PLOT: Spot = { col: 4, row: 3 };

/** [PLACEHOLDER: pace] Calls: at most CAP showing, a new one about every 10-20 s. */
export const CAP = 3;
export const CALL_MIN_MS = 10000;
export const CALL_SPREAD_MS = 10000;
/** [PLACEHOLDER: pace] The sulker turns cool after this long unanswered; standing with them this long warms them. */
export const SULK_MS = 25000;
export const COMPANY_MS = 3000;
/** [PLACEHOLDER: pace] The bee's work at the nursery; a carried seed dries after DRY_MS. */
export const BREW_MS = 15000;
export const DRY_MS = 60000;
/** [PLACEHOLDER: tint] Weighted waiting (ms x weight) at or above this makes the next seed hardy, below it lush. */
export const HARDY_SCORE = 40000;

type Plant = {
  id: PlantId; name: string; emoji: string; personality: Personality; at: Spot;
  /** ms of the bubble before it fades (the icon stays). */
  bubbleMs: number;
  /** How much each unanswered second counts toward the seed's tint. */
  weight: number;
  says: Record<Need, string>; thanks: string;
};

/** [PLACEHOLDER: art] Voices: the panicker is loud and forgives, the stoic is quiet but waiting costs most, the sulker turns cool, the patient shrugs. */
export const PLANTS: Plant[] = [
  { id: 'corn', name: 'Corn', emoji: '🌽', personality: 'panicker', at: { col: 1, row: 0 }, bubbleMs: 6000, weight: 0.25,
    says: { thirst: 'AHH! So thirsty! Water! Help!', aphids: 'BUGS! BUGS! Get them off!' }, thanks: 'Oh thank you!! All forgiven!' },
  { id: 'radish', name: 'Radish', emoji: '🥕', personality: 'stoic', at: { col: 3, row: 0 }, bubbleMs: 2000, weight: 2,
    says: { thirst: '...a little dry.', aphids: '...something is chewing.' }, thanks: 'Mm. Thanks.' },
  { id: 'sunflower', name: 'Sunflower', emoji: '🌻', personality: 'sulker', at: { col: 1, row: 2 }, bubbleMs: 3000, weight: 1,
    says: { thirst: 'Hmph. Parched, not that you noticed.', aphids: 'Aphids. Typical.' }, thanks: '...fine. Thank you.' },
  { id: 'herb', name: 'Herb', emoji: '🌿', personality: 'patient', at: { col: 3, row: 2 }, bubbleMs: 3000, weight: 0.5,
    says: { thirst: 'A sip would be nice. No rush.', aphids: 'A few aphids. Take your time.' }, thanks: 'Lovely. No hurry at all.' },
];
export const COOL_LINE = '...';

export const NEED_EMOJI: Record<Need, string> = { thirst: '💧', aphids: '🐛' };
export const NEED_WORD: Record<Need, string> = { thirst: 'is thirsty', aphids: 'has aphids' };
/** Which carried tool answers which need. */
export const ANSWERS: Record<'can' | 'box', Need> = { can: 'thirst', box: 'aphids' };

const same = (a: Spot, b: Spot) => a.col === b.col && a.row === b.row;
export const plantAt = (s: Spot) => PLANTS.find((p) => same(p.at, s));
export const plantById = (id: PlantId) => PLANTS.find((p) => p.id === id)!;
export function cellKind(s: Spot): CellKind {
  if (same(s, WELL)) return 'well';
  if (same(s, SHED)) return 'shed';
  if (same(s, NURSERY)) return 'nursery';
  if (same(s, PLOT)) return 'plot';
  return plantAt(s) ? 'plant' : 'grass';
}
