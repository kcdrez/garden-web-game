// The jars (mechanics round, D268; Meadow builds only): what friends give and the player keeps. Part of the content tables;
// see ./index.ts. Dew comes from shade friends, nectar from sun friends.
// [PLACEHOLDER: all numbers and words; Simon sizes them, Desireé drafts the words]

import { SECOND } from './time';
import type { Lean } from './stageMoments';

/** The jars a player can fill. */
export type JarId = 'dew' | 'nectar';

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
  /** `{n}` is what the tap adds. */
  gatherButton: string;
  /** Reason lines under a blocked gather; `{time}` is the wait left. */
  refilling: string;
  /** `{name}` is the friend, `{n}` the amount. */
  gatheredToast: string;
  fullError: string;
  /** The line in the Meadow: `{n}` and `{cap}`. */
  line: string;
  /** The top-bar chip: `{n}` and `{cap}`. */
  chip: string;
}

export const JARS: Record<JarId, JarDef> = {
  dew: {
    icon: '🫙', name: 'Dew jar', cap: 30, from: 'shade', perGather: 3, refillMs: 30 * SECOND,
    gatherButton: '💧 Gather dew · +{n}', refilling: 'Ready in {time}', gatheredToast: '💧 {name} gave {n} dew', fullError: 'The dew jar is full',
    line: 'Dew jar · {n} / {cap}', chip: 'Dew {n}/{cap}',
  },
  nectar: {
    icon: '🍯', name: 'Nectar jar', cap: 30, from: 'sun', perGather: 3, refillMs: 30 * SECOND,
    gatherButton: '🌼 Gather nectar · +{n}', refilling: 'Ready in {time}', gatheredToast: '🌼 {name} gave {n} nectar', fullError: 'The nectar jar is full',
    line: 'Nectar jar · {n} / {cap}', chip: 'Nectar {n}/{cap}',
  },
};

export const JAR_IDS = Object.keys(JARS) as JarId[];
