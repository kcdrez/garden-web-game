import type { Garden } from './juggleTendGarden';
import { friendKey } from './juggleTendCells';
import { wantFor } from './juggleTendLife';
import { COLS, ROWS, SHED, PERSONALITY_WORD, SPROUT_MS, WELL, friendAt, friendById, same, type Friend } from './juggleTendWorld';
import type { Spot } from './walkTendWorld';

const ALL_SPOTS: Spot[] = Array.from({ length: COLS * ROWS }, (_, i) => ({ col: i % COLS, row: Math.floor(i / COLS) }));

/** The first empty grass cell (row by row, from the second row), or null if the garden is full. */
export function freeCell(g: Garden): Spot | null {
  const taken = (s: Spot) => same(s, WELL) || same(s, SHED) || !!friendAt(g.friends, s) || g.sprouts.some((p) => same(p.at, s));
  return [...ALL_SPOTS.slice(COLS), ...ALL_SPOTS.slice(0, COLS)].find((s) => !taken(s)) ?? null;
}

/** One parent gives the look, the other the personality; `history` says so in words. */
const makeChild = (a: Friend, b: Friend, at: Spot, n: number, friends: Friend[]): Friend => {
  const child: Friend = {
    id: `child${n}`, name: `Little ${a.name}`, emoji: a.emoji, personality: b.personality, at, parent: a.name,
    history: `${a.name}'s face, ${b.name}'s ${PERSONALITY_WORD[b.personality]}.`,
  };
  return { ...child, want: wantFor(friends, child, a, b) };
};

/** True when this child would fill a cell the book has not got yet. */
export const isNewToBook = (g: Garden, child: Friend) => !g.book[friendKey(child)];

/** What carrying the pollen to friend `id` would make, and where it would grow (null: the garden is full). Shared with `givePollen`. */
export function previewChild(g: Garden, id: string): { child: Friend; at: Spot | null } {
  const at = freeCell(g);
  const child = makeChild(friendById(g.friends, g.pollen!), friendById(g.friends, id), at ?? { col: 0, row: 0 }, g.friends.length + g.sprouts.length, g.friends);
  return { child, at };
}

/** A glowing friend hands over their pollen. */
export function takePollen(g: Garden, id: string): Garden {
  const name = friendById(g.friends, id).name;
  return { ...g, pollen: id, hello: null, glowing: g.glowing.filter((x) => x !== id), note: `Pollen from ${name}. Carry it to another glowing friend.` };
}

/** Put the pollen down: its friend glows again. Nothing is lost. */
export const dropPollen = (g: Garden): Garden => ({ ...g, glowing: [...g.glowing, g.pollen!], pollen: null, note: 'Pollen set down.' });

/** Confirmed at a second glowing friend: a bee comes and a seedling will sprout. */
export function givePollen(g: Garden, id: string): Garden {
  const { child, at } = previewChild(g, id);
  const glowing = g.glowing.filter((x) => x !== id);
  if (!at) return { ...g, glowing, pollen: null, note: 'The garden is full; the pollen drifts away. Nothing is lost.' };
  return { ...g, glowing, pollen: null, sprouts: [...g.sprouts, { at, inMs: SPROUT_MS, child }], note: 'A bee carries the pollen over. A seedling will sprout soon.' };
}
