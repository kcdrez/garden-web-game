/** Company garden slice rules: seats, neighbours, moods. Pure: no React, no browser. */
import { BASE_SENTENCE, MOD_SENTENCE, SEAT_COUNT, SIZE_OF, type Base, type Kind } from './companyData';
import type { PlantColour } from '../../game/colour';
import type { PersonalityId } from '../../game/content';

export type Friend = {
  id: string; name: string; kind: Kind; base: Base; mod: 'tighter' | 'softer' | null;
  colour: PlantColour; voice: PersonalityId;
  /** Where a child came from, in one line; null for the starting friends. */
  origin: string | null;
};
export type Seats = (Friend | null)[];
export type Neighbour = Friend | 'wall' | 'empty';
export type Mood = { content: boolean; easy: number };

export const emptySeats = (): Seats => Array<Friend | null>(SEAT_COUNT).fill(null);
export const sentence = (f: Friend) => (f.mod ? `${BASE_SENTENCE[f.base]} ${MOD_SENTENCE[f.mod]}` : BASE_SENTENCE[f.base]);

export function neighboursOf(seats: Seats, i: number): Neighbour[] {
  return [i - 1, i + 1].map((j): Neighbour => (j < 0 || j >= seats.length ? 'wall' : seats[j] ?? 'empty'));
}

/** A side that pleases (ok) or irks (bad) this want. */
function sideOk(base: Base, n: Neighbour): boolean {
  if (base === 'shy') return n === 'wall' || n === 'empty';
  if (base === 'tall') return typeof n === 'object' && SIZE_OF[n.base] === 'small';
  return n === 'wall' || n === 'empty' || (typeof n === 'object' && SIZE_OF[n.base] === 'small');
}
function sideBad(base: Base, n: Neighbour): boolean {
  if (typeof n !== 'object') return false;
  if (base === 'tall') return SIZE_OF[n.base] === 'tall';
  if (base === 'sprawler') return SIZE_OF[n.base] === 'wide';
  return false;
}

/** Content or fretting, and how many sides are easy (to break ties at dawn). */
export function moodOf(f: Friend, sides: Neighbour[]): Mood {
  const ok = sides.filter((n) => sideOk(f.base, n)).length;
  const bad = sides.some((n) => sideBad(f.base, n));
  const real = sides.filter((n) => n !== 'wall');
  const content =
    f.mod === 'softer' ? !bad
    : f.mod === 'tighter' ? !bad && ok > 0 && real.every((n) => sideOk(f.base, n))
    : !bad && ok > 0;
  return { content, easy: ok };
}

export const moodAt = (seats: Seats, i: number): Mood | null => {
  const f = seats[i];
  return f ? moodOf(f, neighboursOf(seats, i)) : null;
};

/** Move a friend to a seat; an occupied seat swaps. */
export function moveSeat(seats: Seats, from: number, to: number): Seats {
  if (from === to || !seats[from]) return seats;
  const next = [...seats];
  [next[from], next[to]] = [seats[to], seats[from]];
  return next;
}
