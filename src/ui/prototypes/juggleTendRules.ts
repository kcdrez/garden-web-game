import type { Call, Garden } from './juggleTendGarden';
import { dropPollen, givePollen, takePollen } from './juggleTendBreed';
import { endDay } from './juggleTendDay';
import { deliverHello, takeHello, wantsHello } from './juggleTendLife';
import {
  ANSWERS, CALL_MIN_MS, CALL_SPREAD_MS, CAP, COOL_SAYS, DAY_MS, NEED_WORD, PERSONALITIES, SULK_MS, TOOL_USES,
  cellKind, friendAt, friendById, type Friend, type Need,
} from './juggleTendWorld';
import type { Spot } from './walkTendWorld';

const voice = (g: Garden, c: Call) => PERSONALITIES[friendById(g.friends, c.plant).personality];
export const isCool = (g: Garden, c: Call) => friendById(g.friends, c.plant).personality === 'sulker' && !c.warm && c.waitedMs >= SULK_MS;
/** The words in the bubble right now, or null once it has faded (the icon stays). */
export function bubbleLine(g: Garden, c: Call): string | null {
  const { bubbleMs, says } = voice(g, c);
  if (isCool(g, c)) return c.waitedMs < SULK_MS + bubbleMs ? COOL_SAYS[c.need] : null;
  return c.waitedMs < bubbleMs ? says[c.need] : null;
}

const jitter = (rand: () => number) => CALL_MIN_MS + rand() * CALL_SPREAD_MS;

function addCall(g: Garden, rand: () => number): Garden {
  const free = g.friends.filter((f) => !g.calls.some((c) => c.plant === f.id));
  if (g.calls.length >= CAP || !free.length) return g;
  const need: Need = rand() < 0.5 ? 'thirst' : 'aphids';
  return { ...g, calls: [...g.calls, { plant: free[Math.floor(rand() * free.length)].id, need, waitedMs: 0, warm: false }] };
}

/** Time passes by `dt` ms while the garden is open. Pure; the hook owns the clock and passes `rand`. */
export function tick(g: Garden, dt: number, rand: () => number): Garden {
  if (g.phase !== 'day') return g;
  let next: Garden = {
    ...g, elapsedMs: g.elapsedMs + dt, nextCallMs: g.nextCallMs - dt,
    calls: g.calls.map((c) => ({ ...c, waitedMs: c.waitedMs + dt })),
    sprouts: g.sprouts.map((s) => ({ ...s, inMs: Math.max(0, s.inMs - dt) })),
  };
  if (next.nextCallMs <= 0) next = { ...addCall(next, rand), nextCallMs: jitter(rand) };
  return next.elapsedMs >= DAY_MS ? endDay(next) : next;
}

/** Standing with a cool sulker long enough: they warm up. */
export function warm(g: Garden, plant: string): Garden {
  const calls = g.calls.map((c) => (c.plant === plant ? { ...c, warm: true } : c));
  return { ...g, calls, note: `${friendById(g.friends, plant).name} warms up. Now you can help.` };
}

export type Arrival = { garden: Garden; stand: string | null };
const done = (garden: Garden): Arrival => ({ garden, stand: null });
const say = (g: Garden, note: string): Arrival => done({ ...g, note });

function answer(g: Garden, f: Friend, call: Call): Garden {
  const glowing = g.glowing.includes(f.id) || g.pollen === f.id ? g.glowing : [...g.glowing, f.id];
  const thanks = `${PERSONALITIES[f.personality].thanks} ${f.name} glows.`;
  const uses = g.uses - 1;
  const used = { held: uses > 0 ? g.held : null, uses: Math.max(0, uses) };
  return { ...g, ...used, calls: g.calls.filter((c) => c !== call), helped: [...g.helped, { plant: f.id, need: call.need }], glowing, note: thanks };
}

/** What a press at friend `f` does right now: one place for the rules and the hint. */
export type FriendAction = 'wait' | 'help' | 'give' | 'drop' | 'take' | 'hello' | 'deliver' | 'none';
export function friendAction(g: Garden, f: Friend): FriendAction {
  const call = g.calls.find((c) => c.plant === f.id);
  if (call && isCool(g, call)) return 'wait';
  if (call && g.held && ANSWERS[g.held] === call.need) return 'help';
  const glowing = g.glowing.includes(f.id);
  if (g.pollen) return g.pollen !== f.id && glowing ? 'give' : 'drop';
  if (g.hello && friendById(g.friends, g.hello).want === f.id) return 'deliver';
  if (glowing) return 'take';
  return !g.hello && wantsHello(f) ? 'hello' : 'none';
}

function atCall(g: Garden, f: Friend, call: Call, action: FriendAction): Arrival {
  if (action === 'wait') return { garden: { ...g, note: `${f.name} turns away. Stay with them a moment.` }, stand: f.id };
  if (action === 'help') return done(answer(g, f, call));
  if (action === 'take') return done(takePollen(g, f.id));
  const wrong = g.held ? ' That is the wrong tool.' : '';
  return say(g, `${f.name} ${NEED_WORD[call.need]}.${wrong}`);
}

/** Giving and putting down pollen (here, or on any non-friend cell) happen only on a press (`confirm`), never by walking up. */
function atFriend(g: Garden, f: Friend, confirm: boolean): Arrival {
  const action = friendAction(g, f);
  if (action === 'hello') return done(confirm ? takeHello(g, f.id, dropPollen) : g);
  if (action === 'deliver') return done(confirm ? deliverHello(g, f) : g);
  if (action === 'give') return done(confirm ? givePollen(g, f.id) : g);
  if (action === 'drop' && confirm) return done(dropPollen(g));
  const call = g.calls.find((c) => c.plant === f.id);
  if (call) return atCall(g, f, call, action);
  if (action === 'take') return done(takePollen(g, f.id));
  return say(g, `${f.name} is fine for now.`);
}

function atStore(g: Garden, tool: 'can' | 'box'): Arrival {
  return say({ ...g, held: tool, uses: TOOL_USES[tool] }, tool === 'can' ? 'Filled the water can.' : 'Took a ladybug box.');
}

/** What happens at `spot`: on arrival, or (`confirm`) when the action key or a second tap is pressed there. Pure; the hook owns the clock. */
export function arrive(g: Garden, spot: Spot, confirm = true): Arrival {
  if (g.phase !== 'day') return done(g);
  const kind = cellKind(spot, g.friends);
  if (kind === 'well') return atStore(g, 'can');
  if (kind === 'shed') return atStore(g, 'box');
  const friend = friendAt(g.friends, spot);
  if (friend) return atFriend(g, friend, confirm);
  return confirm && g.pollen ? done(dropPollen(g)) : done({ ...g, note: '' });
}
