import type { Garden } from './juggleTendGarden';
import { LEFT_MS } from './juggleTendWorld';

/** The quiet day-end line: how many were answered, how many waited a while. */
export function endDay(g: Garden): Garden {
  const left = g.calls.filter((c) => c.waitedMs >= LEFT_MS).length;
  const waited = left === 0 ? 'Everyone felt tended.' : `${left} ${left === 1 ? 'friend' : 'friends'} waited a while.`;
  return { ...g, phase: 'end', result: `Evening. You answered ${g.answered}. ${waited}`, note: '' };
}

/** A new morning: seedlings are friends now, the garden is fresh. Nothing is lost. */
export function nextDay(g: Garden): Garden {
  const born = g.sprouts.map((s) => s.child);
  return {
    ...g, day: g.day + 1, elapsedMs: 0, phase: 'day', friends: [...g.friends, ...born], sprouts: [], calls: [], glowing: [],
    pollen: null, held: null, answered: 0, nextCallMs: 2000, result: '',
    note: born.length ? `Morning. ${born.map((b) => b.name).join(' and ')} joined the garden.` : 'Morning.',
  };
}
