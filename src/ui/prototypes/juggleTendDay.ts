import type { Garden } from './juggleTendGarden';
import { LEFT_MS, friendById, type Need } from './juggleTendWorld';

const GOT: Record<Need, string> = { thirst: 'got a drink', aphids: 'got the aphids off' };

/** The quiet day-end line, in words only: who was helped and who missed out. No counts. */
export function endDay(g: Garden): Garden {
  const name = (id: string) => friendById(g.friends, id).name;
  const got = g.helped.map((h) => `${name(h.plant)} ${GOT[h.need]}.`);
  const missed = g.calls.filter((c) => c.waitedMs >= LEFT_MS).map((c) => `${name(c.plant)} missed out.`);
  const lines = [...got, ...missed];
  return { ...g, phase: 'end', result: lines.length ? lines.join(' ') : 'A quiet evening.', note: '' };
}

/** A new morning: seedlings are friends now, the garden is fresh. Nothing is lost. */
export function nextDay(g: Garden): Garden {
  const born = g.sprouts.map((s) => s.child);
  return {
    ...g, day: g.day + 1, elapsedMs: 0, phase: 'day', friends: [...g.friends, ...born], sprouts: [], calls: [], glowing: [],
    pollen: null, held: null, helped: [], nextCallMs: 2000, result: '',
    note: born.length ? `Morning. ${born.map((b) => b.name).join(' and ')} joined the garden.` : 'Morning.',
  };
}
