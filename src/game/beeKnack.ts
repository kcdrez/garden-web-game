// A bee's knack (bee slice 1, D288): who they are, and how it scales the build's flight and rest. Pure rules; the
// weakness is only time, never a failure or a cost. Without bee arrivals (the normal game) every bee is plain.

import { BEE_FOLK, KNACKS, type Knack } from './content';
import type { NurseryRules } from './nursery';

/** Bee `bee`'s name and knack, or null when the build has no bee folk (the normal game's one plain bee). */
export function beeFolk(bee: number, rules: NurseryRules = {}): { name: string; knack: Knack } | null {
  return rules.bees ? BEE_FOLK[Math.min(bee, BEE_FOLK.length - 1)] : null;
}

/** The ladder's flight `ms`, scaled by bee `bee`'s knack. */
export function knackFlightMs(ms: number, bee: number, rules: NurseryRules = {}): number {
  const folk = beeFolk(bee, rules);
  return folk ? Math.round(ms * KNACKS[folk.knack].flight) : ms;
}

/** The ladder's rest `ms`, scaled by bee `bee`'s knack (a quick bee always rests a little). */
export function knackRestMs(ms: number, bee: number, rules: NurseryRules = {}): number {
  const folk = beeFolk(bee, rules);
  if (!folk) return ms;
  const { rest, minRestMs } = KNACKS[folk.knack];
  return rest === 0 ? 0 : Math.max(Math.round(ms * rest), minRestMs);
}
