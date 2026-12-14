/** Discovery test (D326): its own save and the event log. Never the game's save. Browser-only edge; the rules stay in discoveryTestRules. */
import type { Rng } from '../../game/colour';
import { FRIENDS } from '../../game/content';
import { STAGES, breedChild, startingElders, stagesReached, stageTimes, isGrowing, type Plant, type Seed, type Stage } from './discoveryTestRules';

const KEY = 'gardenDiscoveryTest.v1';
export const MAX_SEEDS_GROWING = 3;
const LOG_CAP = 500;

export type EventType = 'session' | 'pair' | 'stage-seen' | 'shelf-open' | 'reveal-skip' | 'note';
export type LogEvent = { t: number; type: EventType; data: Record<string, unknown> };
export type Store = { v: 1; plants: Plant[]; seeds: Seed[]; log: LogEvent[] };

export function loadStore(now: number): Store {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Store | null;
    if (saved?.v === 1) return saved;
  } catch { /* fall through to a fresh store */ }
  return { v: 1, plants: startingElders(now), seeds: [], log: [] };
}
/** Start over: the starting plants, no seeds, an empty log. Only this prototype's key. */
export const freshStore = (now: number): Store => ({ v: 1, plants: startingElders(now), seeds: [], log: [] });
export function saveStore(store: Store): void {
  try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* storage off: lives on screen */ }
}

/** The one place events are written; keeps the last 500. */
export const logEvent = (store: Store, type: EventType, data: Record<string, unknown>, now: number): Store =>
  ({ ...store, log: [...store.log, { t: now, type, data }].slice(-LOG_CAP) });

export const plantById = (store: Store, id: string) => store.plants.find((p) => p.id === id);
export const growingCount = (store: Store, now: number) => store.seeds.filter((s) => isGrowing(s, now)).length;

/** A random name from the friends' name list that nobody has yet; once all are taken, a random one with a number ("Moss 2"). */
function randomName(plants: Plant[], rng: Rng): string {
  const taken = new Set(plants.map((p) => p.name));
  const free = FRIENDS.names.filter((n) => !taken.has(n));
  if (free.length) return free[Math.floor(rng() * free.length)];
  const base = FRIENDS.names[Math.floor(rng() * FRIENDS.names.length)];
  let n = 2;
  while (taken.has(`${base} ${n}`)) n += 1;
  return `${base} ${n}`;
}

/** Pair two plants: the child is made now and held hidden until its voice stage. Returns the store unchanged if not allowed. */
export function pairUp(store: Store, aId: string, bId: string, now: number, rng: Rng): Store {
  const a = plantById(store, aId);
  const b = plantById(store, bId);
  const growing = growingCount(store, now);
  if (!a || !b || aId === bId || growing >= MAX_SEEDS_GROWING) return store;
  const child = breedChild(a, b, rng, now);
  child.name = randomName(store.plants, rng);
  const seed: Seed = { id: `s-${child.id.slice(2)}`, parents: [aId, bId], startedAt: now, stageAt: stageTimes(now), childId: child.id };
  const next = { ...store, plants: [...store.plants, child], seeds: [...store.seeds, seed] };
  return logEvent(next, 'pair', { parents: [aId, bId], parentIsChild: [a.kind === 'child', b.kind === 'child'], seedsAlreadyGrowing: growing }, now);
}

/** Note each stage the first time it is on screen, with how long after it was ready (was waiting a gate?). */
export function noteStagesSeen(store: Store, now: number): Store {
  let next = store;
  const seeds = store.seeds.map((seed) => {
    const fresh = stagesReached(seed, now).filter((s: Stage) => !seed.seen?.includes(s));
    fresh.forEach((stage) => { next = logEvent(next, 'stage-seen', { seed: seed.id, stage, msAfterReady: Math.round(now - seed.stageAt[stage]) }, now); });
    return fresh.length ? { ...seed, seen: [...(seed.seen ?? []), ...fresh] } : seed;
  });
  return seeds.some((s, i) => s !== store.seeds[i]) ? { ...next, seeds } : store;
}

/** Skip ahead: every stage of this seed is ready now. */
export function skipSeed(store: Store, seedId: string, now: number): Store {
  const seeds = store.seeds.map((s) => (s.id === seedId ? { ...s, stageAt: Object.fromEntries(STAGES.map((st) => [st, Math.min(s.stageAt[st], now)])) as Seed['stageAt'] } : s));
  return logEvent({ ...store, seeds }, 'reveal-skip', { seed: seedId }, now);
}

export const dismissSeed = (store: Store, seedId: string): Store =>
  ({ ...store, seeds: store.seeds.map((s) => (s.id === seedId ? { ...s, dismissed: true } : s)) });
