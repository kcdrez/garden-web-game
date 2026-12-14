/** Company garden dawn: the bee picks a pair by their moods, and the child arrives whole. Pure; `rng` comes in. */
import { blendColour, type Rng } from '../../game/colour';
import { colourName } from '../../game/colourNames';
import { FRIENDS } from '../../game/content';
import { TEMPER } from './companyData';
import { moodAt, type Friend, type Seats } from './companyRules';

export type Arrival = { child: Friend; line: string; tried: boolean };
type Pair = { i: number; score: number; both: boolean };

/** Adjacent occupied pairs, scored by how easy both sides are. A pair is `both` when both are content. */
function pairs(seats: Seats): Pair[] {
  const out: Pair[] = [];
  for (let i = 0; i + 1 < seats.length; i += 1) {
    const [a, b] = [moodAt(seats, i), moodAt(seats, i + 1)];
    if (a && b) out.push({ i, score: a.easy + b.easy, both: a.content && b.content });
  }
  return out;
}

/** Both content first (the happier); none content, the least unhappy. A tie is random. Null if nobody sits side by side. */
export function pickPair(seats: Seats, rng: Rng): { i: number; tried: boolean } | null {
  const all = pairs(seats);
  const happy = all.filter((p) => p.both);
  const pool = happy.length ? happy : all;
  if (!pool.length) return null;
  const best = Math.max(...pool.map((p) => p.score));
  const top = pool.filter((p) => p.score === best);
  return { i: top[Math.floor(rng() * top.length)].i, tried: !happy.length };
}

const coin = <T>(rng: Rng, a: T, b: T): T => (rng() < 0.5 ? a : b);

function randomName(taken: string[], rng: Rng): string {
  const free = FRIENDS.names.filter((n) => !taken.includes(n));
  const pool = free.length ? free : FRIENDS.names;
  return pool[Math.floor(rng() * pool.length)];
}

/** The child: one parent's want, bent by the other; blended colour; one parent's voice; a line naming the cause. */
export function makeChild(a: Friend, b: Friend, taken: string[], tried: boolean, rng: Rng): Arrival {
  const [giver, other] = coin(rng, [a, b], [b, a]);
  const mod = giver.base === other.base ? null : TEMPER[other.base];
  const colour = blendColour(a.colour, b.colour, rng);
  const bent = mod ? `${mod === 'tighter' ? 'fussiness' : 'ease'} is ${other.name}'s` : 'want is ours both';
  const spoken = `Mostly mine, but the ${colourName(colour).toLowerCase()} and the ${bent}.`;
  const origin = `Child of ${a.name} and ${b.name}. ${giver.name}: "${spoken}"`;
  const child: Friend = {
    id: `c-${Math.floor(rng() * 36 ** 6).toString(36)}`, name: randomName(taken, rng), kind: 'child',
    base: giver.base, mod, colour, voice: coin(rng, a.voice, b.voice), origin,
  };
  return { child, tried, line: tried ? `${origin} They weren't comfortable, but they tried.` : origin };
}
