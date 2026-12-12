// The jars (mechanics round, D268; Meadow builds only): what friends give and the player keeps. Part of the content tables;
// see ./index.ts. Only the dew jar exists so far; nectar (from sun friends) is a later batch and adds its entry here.
// [PLACEHOLDER: all numbers and words; Simon sizes them, Desire drafts the words]

import { SECOND } from './time';
import type { Lean } from './stageMoments';

/** The jars a player can fill. */
export type JarId = 'dew';

export interface JarDef {
  icon: string;
  name: string;
  /** The most the jar holds; gathering stops when it's full (nothing decays). */
  cap: number;
  /** The kind of friend who gives into it, by their lean. */
  from: Lean;
  /** What one gather gives, and how long that friend takes to refill. */
  perGather: number;
  refillMs: number;
  gatherButton: string;
  /** `{name}` is the friend, `{n}` the amount. */
  gatheredToast: string;
  fullError: string;
  /** The line in the Meadow: `{n}` and `{cap}`. */
  line: string;
}

export const JARS: Record<JarId, JarDef> = {
  dew: {
    icon: '🫙', name: 'Dew jar', cap: 30, from: 'shade', perGather: 3, refillMs: 30 * SECOND,
    gatherButton: '💧 Gather dew', gatheredToast: '💧 {name} gave {n} dew', fullError: 'The dew jar is full',
    line: 'Dew jar · {n} / {cap}',
  },
};

export const JAR_IDS = Object.keys(JARS) as JarId[];
