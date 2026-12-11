// Game clock for the browser prototype. In normal play it is just Date.now().
// For testing, a dev speed-up and skip button move "game time" ahead of real time.
// The offset is saved so a reload doesn't send game time backwards.
// (Later the server will be the authority on time, see design decision W6.)

import { SAVE_KEY_SUFFIX } from './mode';

const KEY = `garden.clock${SAVE_KEY_SUFFIX}`;

interface ClockState {
  /** Real time when the current speed started. */
  anchorReal: number;
  /** Game time at that moment. */
  anchorGame: number;
  speed: number;
}

function load(): ClockState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as ClockState;
  } catch {
    // fall through to a fresh clock
  }
  const now = Date.now();
  return { anchorReal: now, anchorGame: now, speed: 1 };
}

let clock = load();
const save = () => localStorage.setItem(KEY, JSON.stringify(clock));

export function gameNow(): number {
  return clock.anchorGame + (Date.now() - clock.anchorReal) * clock.speed;
}

export function getSpeed(): number {
  return clock.speed;
}

export function setSpeed(speed: number): void {
  const now = gameNow();
  clock = { anchorReal: Date.now(), anchorGame: now, speed };
  save();
}

export function skip(ms: number): void {
  clock = { anchorReal: Date.now(), anchorGame: gameNow() + ms, speed: clock.speed };
  save();
}

export function resetClock(): void {
  localStorage.removeItem(KEY);
  clock = load();
}
