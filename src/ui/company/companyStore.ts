/** Company garden slice: its own save and the state changes. Never the game's save. Browser-only edge in load/save; the rest is pure. */
import type { Rng } from '../../game/colour';
import { DAWN_MS, START, START_FRIENDS, type Base } from './companyData';
import { makeChild, pickPair, type Arrival } from './companyDawn';
import { emptySeats, moveSeat, type Friend, type Seats } from './companyRules';

const KEY = 'gardenCompany.v1';

export type Store = {
  v: 1; seats: Seats; meadow: Friend[];
  /** When the next dawn comes (game time). */
  dawnAt: number; arrival: Arrival | null; quiet: boolean; dawns: number;
};

function startFriends(): Friend[] {
  return START.map((s, i) => ({
    id: `s-${i}`, ...START_FRIENDS[i], kind: s.kind, base: s.base as Base, mod: null, origin: null,
  }));
}
export function freshStore(now: number): Store {
  const seats = emptySeats();
  startFriends().forEach((f, i) => { seats[i] = f; });
  return { v: 1, seats, meadow: [], dawnAt: now + DAWN_MS, arrival: null, quiet: false, dawns: 0 };
}
export function loadStore(now: number): Store {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Store | null;
    if (saved?.v === 1) return saved;
  } catch { /* fall through to a fresh store */ }
  return freshStore(now);
}
export function saveStore(store: Store): void {
  try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* storage off: lives on screen */ }
}

export const move = (s: Store, from: number, to: number): Store => ({ ...s, seats: moveSeat(s.seats, from, to) });
export const makeItMorning = (s: Store, now: number): Store => ({ ...s, dawnAt: now });
export const dawnDue = (s: Store, now: number) => !s.arrival && now >= s.dawnAt;
export const emptySeat = (s: Store) => s.seats.findIndex((f) => !f);

/** The dawn: the bee crosses a pair, or a quiet morning if nobody sits side by side. */
export function runDawn(s: Store, now: number, rng: Rng): Store {
  const pick = pickPair(s.seats, rng);
  const base = { ...s, dawns: s.dawns + 1, quiet: !pick };
  if (!pick) return { ...base, dawnAt: now + DAWN_MS };
  const a = s.seats[pick.i]!;
  const b = s.seats[pick.i + 1]!;
  const taken = [...s.seats, ...s.meadow].filter((f): f is Friend => !!f).map((f) => f.name);
  return { ...base, arrival: makeChild(a, b, taken, pick.tried, rng) };
}

const settled = (s: Store, now: number): Store => ({ ...s, arrival: null, dawnAt: now + DAWN_MS });

export function seatChild(s: Store, now: number): Store {
  const i = emptySeat(s);
  if (!s.arrival || i < 0) return s;
  const seats = [...s.seats];
  seats[i] = s.arrival.child;
  return settled({ ...s, seats }, now);
}
export const sendChild = (s: Store, now: number): Store =>
  s.arrival ? settled({ ...s, meadow: [...s.meadow, s.arrival.child] }, now) : s;

/** Send a friend to the meadow; the child takes their seat. */
export function sendFriend(s: Store, i: number, now: number): Store {
  const gone = s.seats[i];
  if (!s.arrival || !gone) return s;
  const seats = [...s.seats];
  seats[i] = s.arrival.child;
  return settled({ ...s, seats, meadow: [...s.meadow, gone] }, now);
}
