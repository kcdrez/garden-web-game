/** The walk-and-tend test's little world (D308-D311): a 4x3 grid, what stands where, and the pace. Everything [PLACEHOLDER]. */

export type Tool = 'can' | 'box';
export type WantKind = 'dew' | 'aphids';
export type Spot = { col: number; row: number };
export type CellKind = 'grass' | 'well' | 'shed' | 'plant';
export type PlantId = 'friend' | 'corn' | 'radish';

export const COLS = 4;
export const ROWS = 3;
/** [PLACEHOLDER: pace] Walking is a gate (D309): this long per cell, no instant travel. */
export const STEP_MS = 650;
/** [PLACEHOLDER: pace] How long a plant waits after being answered before it wants something again. */
export const WANT_DELAY_MS = 20000;
export const START: Spot = { col: 1, row: 1 };

type Plant = { id: PlantId; name: string; emoji: string; at: Spot; wants: WantKind[] };
/** [PLACEHOLDER: art] The wants differ by friend: the first friend only drinks, corn and radish want both, in turn. */
export const PLANTS: Plant[] = [
  { id: 'friend', name: 'Your first friend', emoji: '🌻', at: { col: 3, row: 0 }, wants: ['dew'] },
  { id: 'corn', name: 'Corn', emoji: '🌽', at: { col: 2, row: 0 }, wants: ['dew', 'aphids'] },
  { id: 'radish', name: 'Radish', emoji: '🥕', at: { col: 2, row: 2 }, wants: ['aphids', 'dew'] },
];
export const WELL: Spot = { col: 0, row: 0 };
export const SHED: Spot = { col: 0, row: 2 };

export const TOOLS: Record<Tool, { emoji: string; label: string; answers: WantKind }> = {
  can: { emoji: '🪣', label: 'water can', answers: 'dew' },
  box: { emoji: '📦', label: 'bee box', answers: 'aphids' },
};
export const WANT_EMOJI: Record<WantKind, string> = { dew: '💧', aphids: '🐛' };
export const WANT_WORD: Record<WantKind, string> = { dew: 'thirsty', aphids: 'has aphids' };

const same = (a: Spot, b: Spot) => a.col === b.col && a.row === b.row;
export const plantAt = (s: Spot) => PLANTS.find((p) => same(p.at, s));
export function cellKind(s: Spot): CellKind {
  if (same(s, WELL)) return 'well';
  if (same(s, SHED)) return 'shed';
  return plantAt(s) ? 'plant' : 'grass';
}
export const distance = (a: Spot, b: Spot) => Math.abs(a.col - b.col) + Math.abs(a.row - b.row);
/** A plant's want number `n` (0-based): its kinds in turn. */
export const nthWant = (p: Plant, n: number): WantKind => p.wants[n % p.wants.length];
