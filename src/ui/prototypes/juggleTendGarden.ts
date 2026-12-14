import { START_BOOK, type Book } from './juggleTendCells';
import { START_FRIENDS, type Friend, type Need } from './juggleTendWorld';
import type { Spot } from './walkTendWorld';

export type Held = 'can' | 'box' | null;
export type Call = { plant: string; need: Need; waitedMs: number; warm: boolean };
/** Pollen met a second friend: a bee works here, and when `inMs` runs out a seedling shows; it becomes `child` at the next day start. */
export type Sprout = { at: Spot; inMs: number; child: Friend };
export type Garden = {
  day: number; elapsedMs: number; phase: 'day' | 'end';
  friends: Friend[]; held: Held;
  /** Pours or ladybug-box uses left on the carried tool. */
  uses: number;
  /** The friend whose pollen the gardener carries, and the friends who glow (helped today and still holding pollen). */
  pollen: string | null; glowing: string[];
  /** The child whose hello the gardener carries (one gift at a time, instead of pollen). */
  hello: string | null;
  /** The meeting book, and the cells that filled this morning (for the pulse). */
  book: Book; fresh: string[];
  calls: Call[]; sprouts: Sprout[]; helped: { plant: string; need: Need }[]; nextCallMs: number; note: string; result: string;
};

export const START_GARDEN: Garden = {
  day: 1, elapsedMs: 0, phase: 'day', friends: START_FRIENDS, held: null, uses: 0, pollen: null, glowing: [], hello: null, book: START_BOOK, fresh: [],
  calls: [], sprouts: [], helped: [], nextCallMs: 2000, note: 'Tap a spot, or use the arrow keys, to walk.', result: '',
};
