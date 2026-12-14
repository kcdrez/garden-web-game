/** A child's small life: who they want to meet, carrying their hello, and the one line they say in the morning. Everything [PLACEHOLDER]. */
import type { Garden } from './juggleTendGarden';
import { PERSONALITIES, friendById, type Friend, type Personality } from './juggleTendWorld';
import type { Spot } from './walkTendWorld';

/** [PLACEHOLDER: art] Max 12 words each. `{w}` is the wanted friend, `{p}` the look parent. */
const LINES: Record<Personality, { arrive: [string, string]; want: string; met: string }> = {
  panicker: { arrive: ["I'M HERE! Is this the garden?! It's so BIG!", "Hi hi hi! Are you {p}'s friend too?!"], want: 'Can I meet {w}?? Please please!', met: 'I MET {w}!! Best morning EVER!' },
  stoic: { arrive: ['...hello.', 'Mm. {p} said you were kind.'], want: '...would like to meet {w}.', met: 'Met {w}. Good.' },
  sulker: { arrive: ['Hmph. Another new place.', 'I suppose it is nice here.'], want: 'Not that I care, but... {w}?', met: "{w} was fine. Don't tell anyone." },
  patient: { arrive: ['Hello. Lovely to be here.', '{p} sends their love, I think.'], want: 'Whenever you like, I would love to meet {w}.', met: '{w} was lovely. Thank you for walking me.' },
};

const dist = (a: Spot, b: Spot) => Math.abs(a.col - b.col) + Math.abs(a.row - b.row);

/** The nearest friend with the child's own personality who is not a parent, else the look parent. */
export function wantFor(friends: Friend[], child: Friend, lookParent: Friend, otherParent: Friend): string {
  const kin = friends.filter((f) => f.personality === child.personality && f.id !== lookParent.id && f.id !== otherParent.id);
  return kin.sort((a, b) => dist(a.at, child.at) - dist(b.at, child.at))[0]?.id ?? lookParent.id;
}

const fill = (text: string, wanted: string, parent: string) => text.replace('{w}', wanted).replace('{p}', parent);

/** What the child says on arrival, as their `want`, or the morning after being met. */
export function lineFor(g: Garden, child: Friend, kind: 'arrive' | 'want' | 'met'): string {
  const set = LINES[child.personality];
  const text = kind === 'arrive' ? set.arrive[g.day % 2] : set[kind];
  return fill(text, friendById(g.friends, child.want ?? child.id).name, child.parent ?? '');
}

/** Press at a child with free hands: carry their hello to the friend they want. Replaces carried pollen. */
export function takeHello(g: Garden, childId: string, putDown: (g: Garden) => Garden): Garden {
  const base = g.pollen ? putDown(g) : g;
  const child = friendById(g.friends, childId);
  return { ...base, hello: childId, note: `${child.name}: "${lineFor(g, child, 'want')}"` };
}

/** Press at the wanted friend: the hello arrives, the child has met them. They speak of it the next morning. */
export function deliverHello(g: Garden, friend: Friend): Garden {
  const child = friendById(g.friends, g.hello!);
  const friends = g.friends.map((f) => (f.id === child.id ? { ...f, met: true } : f));
  return { ...g, friends, hello: null, note: `${child.name} meets ${friend.name}. ${friend.name}: "${PERSONALITIES[friend.personality].thanks}"` };
}

/** True while a child still wants to meet someone. */
export const wantsHello = (f: Friend) => !!f.want && !f.met;

/** The single morning line: the newest child's arrival, else a met child's "met" line (once). Marks the speaker as told. */
export function morningLine(g: Garden, born: Friend[]): { note: string; friends: Friend[] } {
  const all = [...g.friends, ...born];
  const names = born.map((b) => b.name).join(' and ');
  const newest = born[born.length - 1];
  if (newest) return { note: `Morning. ${names} joined${born.length > 1 ? '.' : ':'} ${born.length > 1 ? `${newest.name}: ` : ''}"${lineFor({ ...g, friends: all }, newest, 'arrive')}"`, friends: all };
  const met = all.find((f) => f.met && !f.told);
  if (!met) return { note: 'Morning.', friends: all };
  return { note: `Morning. ${met.name}: "${lineFor({ ...g, friends: all }, met, 'met')}"`, friends: all.map((f) => (f === met ? { ...f, told: true } : f)) };
}
