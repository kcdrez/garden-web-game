// The bees as someone (bee slice 1, D288; Meadow builds only): each bee has a name and one knack, quick or steady, that
// scales the build's flight and rest timers. Part of the content tables; see ./index.ts.
import { SECOND } from './time';

/** A bee's knack: `quick` flies short and tires, `steady` flies long and is always ready. */
export type Knack = 'quick' | 'steady';

/** Bee `n`'s name and knack, by the order they come; more bees than names repeat the last. [PLACEHOLDER: names, knacks] */
export const BEE_FOLK: readonly { name: string; knack: Knack }[] = [
  { name: 'Pip', knack: 'quick' },
  { name: 'Mimsy', knack: 'steady' },
  { name: 'Bram', knack: 'quick' },
];

/**
 * What each knack does to the ladder's steps: `flight` times the flight, `rest` times the rest after it, `minRestMs` the
 * least rest (so a quick bee tires even when the core's rests are none). Weakness is only time. [PLACEHOLDER: ×0.5 and
 * a 20 s nap for quick; ×1.5 and no rest for steady]
 */
export const KNACKS: Record<Knack, { flight: number; rest: number; minRestMs: number }> = {
  quick: { flight: 0.5, rest: 2, minRestMs: 20 * SECOND },
  steady: { flight: 1.5, rest: 0, minRestMs: 0 },
};
