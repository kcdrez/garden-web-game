import type { Garden } from './juggleTendGarden';
import { COLS, ROWS, SHED, SPROUT_MS, WELL, friendAt, friendById, same, type Friend } from './juggleTendWorld';
import type { Spot } from './walkTendWorld';

const ALL_SPOTS: Spot[] = Array.from({ length: COLS * ROWS }, (_, i) => ({ col: i % COLS, row: Math.floor(i / COLS) }));

/** The first empty grass cell (row by row, from the second row), or null if the garden is full. */
function freeCell(g: Garden): Spot | null {
  const taken = (s: Spot) => same(s, WELL) || same(s, SHED) || !!friendAt(g.friends, s) || g.sprouts.some((p) => same(p.at, s));
  return [...ALL_SPOTS.slice(COLS), ...ALL_SPOTS.slice(0, COLS)].find((s) => !taken(s)) ?? null;
}

/** One parent gives the look, the other the personality (batch 3 gives personalities their rules). */
const makeChild = (a: Friend, b: Friend, at: Spot, n: number): Friend => ({ id: `child${n}`, name: `Little ${a.name}`, emoji: a.emoji, personality: b.personality, at });

/** A glowing friend hands over their pollen. */
export function takePollen(g: Garden, id: string): Garden {
  const name = friendById(g.friends, id).name;
  return { ...g, pollen: id, glowing: g.glowing.filter((x) => x !== id), note: `Pollen from ${name}. Carry it to another glowing friend.` };
}

/** Pollen reaches a second glowing friend: a bee comes and a seedling will sprout. */
export function givePollen(g: Garden, id: string): Garden {
  const at = freeCell(g);
  const from = friendById(g.friends, g.pollen!);
  const glowing = g.glowing.filter((x) => x !== id);
  if (!at) return { ...g, glowing, pollen: null, note: 'The garden is full; the pollen drifts away. Nothing is lost.' };
  const child = makeChild(from, friendById(g.friends, id), at, g.friends.length + g.sprouts.length);
  return { ...g, glowing, pollen: null, sprouts: [...g.sprouts, { at, inMs: SPROUT_MS, child }], note: 'A bee carries the pollen over. A seedling will sprout soon.' };
}
