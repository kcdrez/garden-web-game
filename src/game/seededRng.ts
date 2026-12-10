// A small seeded random generator (D115): the same seed gives the same numbers, so a roll that
// belongs to a thing (a plant's personality) stays put when the same tap is undone and made again.
// Pure: no time, no browser.

import type { Rng } from './colour';

/** Mix one 32-bit word into a hash (murmur-style). */
function mix(h: number, word: number): number {
  const m = Math.imul(h ^ word, 0x5bd1e995);
  return m ^ (m >>> 15);
}

/** A 32-bit seed from whole numbers (each may be past 2^32, like a timestamp in ms). */
export function seedFrom(...parts: number[]): number {
  let h = 0x9e3779b9;
  for (const n of parts) h = mix(mix(h, n >>> 0), Math.floor(n / 2 ** 32) >>> 0);
  return h >>> 0;
}

/** Numbers in [0, 1) from a seed (mulberry32). */
export function seededRng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
