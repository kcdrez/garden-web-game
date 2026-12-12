// Words for the bee's pop-over and its taps (bee batch 2). Pure: a status in, words out. [PLACEHOLDER: all words]

import type { BeeStatus } from '../../game/beeStatus';
import type { BeeFolk, Knack } from '../../game/content';
import { ERRAND } from '../../game/content';
import { variantIndex } from '../../game/variants';
import { formatDuration } from '../format';

/** A bee's variant: a plain hash of the bee and what it's keyed to (no order for bees), stable while the card is open. */
const beeVariant = (variants: string[], ...ids: (string | number)[]): string => variants[variantIndex(variants.length, ids)];

/** The state in one word, under the bee's name. */
export const stateWord = (status: BeeStatus): string => ({ flying: 'Flying', foraging: 'Foraging', resting: 'Napping', home: 'At home' })[status.kind];

/** The knack in words, beside its bright and dim icons. */
export const knackWords = (knack: Knack): string => (knack === 'quick' ? 'Quick: short flights, long naps' : 'Steady: long flights, never tired');

/** What the bee is doing: `names` are the two plants it flies between, first-picked first. */
export function doingWords(status: BeeStatus, names: [string, string] | null): string {
  if (status.kind === 'resting') return 'Napping at the hive';
  if (status.kind === 'foraging') return ERRAND.foragingNote;
  if (status.kind === 'home' || !names) return 'At home, ready to fly';
  return names[0] === names[1] ? `Taking ${names[0]}'s seed to a new place` : `Taking ${names[0]}'s seed to ${names[1]}`;
}

/** The time left, only while flying or resting (null at home). */
export function timeLeftWords(status: BeeStatus, now: number): string | null {
  if (status.kind === 'home') return null;
  const left = formatDuration(Math.max(0, status.endsAt - now));
  return status.kind === 'resting' ? `Awake in ${left}` : `Back in ${left}`;
}

/** A bee's button, read out: `Pip, napping`. */
export const beeLabel = (name: string, status: BeeStatus): string => `${name}, ${stateWord(status).toLowerCase()}`;

/** The toast line when a bee is met as it lifts off: `🐝 Pip (quick): “Pip! Hi! Seeds? I’ll take them. Already going.”` Its name, knack and voice at once. */
export const metBeeLine = (folk: BeeFolk): string => `🐝 ${folk.name} (${folk.knack}): “${beeVariant(folk.meet, folk.name, 'meet')}”`;

/** The bee's line for the state it's in, in its own voice (shown in its pop-over). */
export const moodLine = (folk: BeeFolk, status: BeeStatus): string => beeVariant(folk.moods[status.kind], folk.name, status.kind, 'endsAt' in status ? status.endsAt : 0);

/** The bee's own line in its pop-over, the same each time the card opens. */
export const saysLine = (folk: BeeFolk): string => beeVariant(folk.says, folk.name, 'says');
