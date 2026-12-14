import type { Garden } from './juggleTendGarden';
import { fillBook } from './juggleTendCells';
import { morningLine } from './juggleTendLife';
import { LEFT_MS, friendById, type Need } from './juggleTendWorld';

const GOT: Record<Need, string> = { thirst: 'got a drink', aphids: 'got the aphids off' };

/** The quiet day-end: at most three short lines (one good, one missed, one friend), in words only. No counts. */
export function endDay(g: Garden): Garden {
  const name = (id: string) => friendById(g.friends, id).name;
  const good = g.helped[0] && `${name(g.helped[0].plant)} ${GOT[g.helped[0].need]}.`;
  const miss = g.calls.find((c) => c.waitedMs >= LEFT_MS);
  const friend = g.sprouts.length ? 'Something small is growing.' : g.glowing[0] && `${name(g.glowing[0])} is still glowing.`;
  const lines = [good, miss && `${name(miss.plant)} missed out.`, friend].filter(Boolean);
  return { ...g, phase: 'end', result: lines.length ? lines.join(' ') : 'A quiet evening.', note: '' };
}

/** A new morning: seedlings are friends now, the garden is fresh. Nothing is lost. */
export function nextDay(g: Garden): Garden {
  const born = g.sprouts.map((s) => s.child);
  const { note, friends } = morningLine(g, born);
  const { book, fresh } = fillBook(g.book, born);
  return {
    ...g, day: g.day + 1, elapsedMs: 0, phase: 'day', friends, sprouts: [], calls: [], glowing: [],
    pollen: null, hello: null, book, fresh, held: null, uses: 0, helped: [], nextCallMs: 2000, result: '', note,
  };
}
