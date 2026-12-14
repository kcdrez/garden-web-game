import {
  ANSWERS, BREW_MS, CALL_MIN_MS, CALL_SPREAD_MS, CAP, COOL_LINE, DRY_MS, HARDY_SCORE, NEED_WORD, PLANTS, SULK_MS,
  cellKind, plantAt, plantById, type Need, type PlantId, type Tint,
} from './juggleTendWorld';
import type { Spot } from './walkTendWorld';

export type Held =
  | { kind: 'can' } | { kind: 'box' } | { kind: 'sprig'; from: PlantId } | { kind: 'seed'; tint: Tint; carriedMs: number } | null;
export type Call = { plant: PlantId; need: Need; waitedMs: number; warm: boolean };
export type Garden = {
  held: Held; calls: Call[];
  nursery: { sprigs: PlantId[]; brewMs: number | null };
  seedling: { tint: Tint; dry: boolean } | null;
  /** Unanswered time, weighted by who waited (ms x weight). Accrues only while the garden is open. Decides the next seed's tint. */
  waitScore: number; nextCallMs: number; note: string;
};

export const START_GARDEN: Garden = {
  held: null, nursery: { sprigs: [], brewMs: null }, seedling: null, waitScore: 0, nextCallMs: 8000,
  calls: [{ plant: 'corn', need: 'thirst', waitedMs: 0, warm: false }, { plant: 'radish', need: 'aphids', waitedMs: 0, warm: false }],
  note: 'Tap a spot to walk there.',
};

export const isCool = (c: Call) => plantById(c.plant).personality === 'sulker' && !c.warm && c.waitedMs >= SULK_MS;
/** The words in the bubble right now, or null once it has faded (the icon stays). */
export function bubbleLine(c: Call): string | null {
  const p = plantById(c.plant);
  if (isCool(c)) return c.waitedMs < SULK_MS + p.bubbleMs ? COOL_LINE : null;
  return c.waitedMs < p.bubbleMs ? p.says[c.need] : null;
}

const jitter = (rand: () => number) => CALL_MIN_MS + rand() * CALL_SPREAD_MS;

function addCall(g: Garden, rand: () => number): Garden {
  const free = PLANTS.filter((p) => !g.calls.some((c) => c.plant === p.id));
  if (g.calls.length >= CAP || !free.length) return g;
  const plant = free[Math.floor(rand() * free.length)].id;
  const need: Need = rand() < 0.5 ? 'thirst' : 'aphids';
  return { ...g, calls: [...g.calls, { plant, need, waitedMs: 0, warm: false }] };
}

/** Time passes by `dt` ms while the garden is open. Pure; the hook owns the clock and passes `rand`. */
export function tick(g: Garden, dt: number, rand: () => number): Garden {
  const waitScore = g.calls.reduce((sum, c) => sum + dt * plantById(c.plant).weight, g.waitScore);
  let next: Garden = {
    ...g, waitScore, nextCallMs: g.nextCallMs - dt,
    calls: g.calls.map((c) => ({ ...c, waitedMs: c.waitedMs + dt })),
    nursery: { ...g.nursery, brewMs: g.nursery.brewMs === null ? null : g.nursery.brewMs + dt },
    held: g.held?.kind === 'seed' ? { ...g.held, carriedMs: g.held.carriedMs + dt } : g.held,
  };
  if (next.nextCallMs <= 0) next = { ...addCall(next, rand), nextCallMs: jitter(rand) };
  return next;
}

/** Standing with a cool sulker long enough: they warm up. */
export function warm(g: Garden, plant: PlantId): Garden {
  const calls = g.calls.map((c) => (c.plant === plant ? { ...c, warm: true } : c));
  return { ...g, calls, note: `${plantById(plant).name} warms up. Now you can help.` };
}

export type Arrival = { garden: Garden; stand: PlantId | null };
const done = (garden: Garden): Arrival => ({ garden, stand: null });
const say = (g: Garden, note: string): Arrival => done({ ...g, note });

function atPlant(g: Garden, id: PlantId): Arrival {
  const p = plantById(id);
  const call = g.calls.find((c) => c.plant === id);
  if (!call) return atQuietPlant(g, id);
  if (isCool(call)) return { garden: { ...g, note: `${p.name} turns away. Stay with them a moment.` }, stand: id };
  if (g.held?.kind !== 'can' && g.held?.kind !== 'box') return say(g, `${p.name} ${NEED_WORD[call.need]}.`);
  if (ANSWERS[g.held.kind] !== call.need) return say(g, `${p.name} ${NEED_WORD[call.need]}. That is the wrong tool.`);
  return done({ ...g, held: null, calls: g.calls.filter((c) => c !== call), note: p.thanks });
}

function atQuietPlant(g: Garden, id: PlantId): Arrival {
  const p = plantById(id);
  if (g.held?.kind === 'sprig' && g.held.from === id) return say({ ...g, held: null }, `You tuck the sprig back by ${p.name}.`);
  if (g.held || g.nursery.sprigs.includes(id)) return say(g, `${p.name} is fine for now.`);
  return say({ ...g, held: { kind: 'sprig', from: id } }, `A small sprig from ${p.name}. Nothing is lost.`);
}

function atNursery(g: Garden): Arrival {
  const { sprigs, brewMs } = g.nursery;
  if (g.held?.kind === 'sprig') {
    const nursery = { sprigs: [...sprigs, g.held.from], brewMs };
    return say({ ...g, held: null, nursery }, nursery.sprigs.length < 2 ? 'One sprig in the nursery. Bring another.' : 'Two sprigs. Now bring a bee.');
  }
  if (g.held?.kind === 'box') {
    if (sprigs.length < 2 || brewMs !== null) return say(g, 'The nursery needs two sprigs first.');
    return say({ ...g, held: null, nursery: { sprigs, brewMs: 0 } }, 'The bee gets to work. Go and tend someone.');
  }
  if (brewMs === null) return say(g, 'A quiet nursery.');
  if (brewMs < BREW_MS) return say(g, 'The bee is still working.');
  const tint: Tint = g.waitScore >= HARDY_SCORE ? 'hardy' : 'lush';
  return say({ ...g, held: { kind: 'seed', tint, carriedMs: 0 }, nursery: { sprigs: [], brewMs: null }, waitScore: 0 }, `A ${tint} seed. Carry it to the plot.`);
}

function atPlot(g: Garden): Arrival {
  if (g.held?.kind !== 'seed') return say(g, g.seedling ? 'Your seedling is growing.' : 'An empty plot.');
  if (g.seedling) return say(g, 'The plot is taken.');
  const dry = g.held.carriedMs >= DRY_MS;
  return say({ ...g, held: null, seedling: { tint: g.held.tint, dry } }, `Planted a ${g.held.tint} seedling${dry ? ' that leans dry' : ''}.`);
}

function atStore(g: Garden, tool: 'can' | 'box'): Arrival {
  if (g.held && g.held.kind !== 'can' && g.held.kind !== 'box') return say(g, 'Your hands are full.');
  return say({ ...g, held: { kind: tool } }, tool === 'can' ? 'Filled the water can.' : 'Took a bee box.');
}

/** What happens when the gardener arrives at `spot`. Pure; the hook owns the clock. */
export function arrive(g: Garden, spot: Spot): Arrival {
  const kind = cellKind(spot);
  if (kind === 'well') return atStore(g, 'can');
  if (kind === 'shed') return atStore(g, 'box');
  if (kind === 'nursery') return atNursery(g);
  if (kind === 'plot') return atPlot(g);
  const plant = plantAt(spot);
  return plant ? atPlant(g, plant.id) : done({ ...g, note: '' });
}
