// A study row's result line (spec §4): what the next level does, without its time (the time is on the button, W8).

import { BEE_KNOB_LEVELS, PLANTS, type KnobId, type PlantId } from '../../game/content';
import { hiveMsAt, richCombHoney } from '../../game/hive';
import { formatDuration } from '../format';
import { spokenDuration } from '../garden/recipe';

/**
 * The words, then the before → after pair that never splits (`1m → 48s`; the new number stands out). `meaning`: a
 * sentence before them saying what the knob does (j2b: `Bees make honey quicker from every flower.`).
 */
export interface ResultLine {
  meaning?: string;
  lead: string;
  pair?: { from: string; to: string; unit: string };
  /** The line as heard, when its shown form reads badly aloud (J4: `1m → 48s` is "1 m right arrow 48 s"). */
  spoken?: string;
}

/** The flower a knob's result line names (O2: always 🌻 sunflower, every player's first flower and the Hive's own). */
const KNOB_FLOWER: PlantId = 'sunflower';

/** The flower's hive time at a Busy wings level, to the nearest second. */
const hiveTimeMs = (level: number): number => Math.round(hiveMsAt(KNOB_FLOWER, level) / 1000) * 1000;

/** A hive time as the table shows it (`48s`, `1m`). */
const hiveTimeText = (level: number): string => formatDuration(hiveTimeMs(level));

/** Busy wings' pair as heard (J4): `A sunflower: 1 minute now, 48 seconds after.`; at its max, `A sunflower: 24 seconds.` */
function busyWingsSpoken(level: number, next: boolean): string {
  const now = spokenDuration(hiveTimeMs(level));
  const words = next ? `${now} now, ${spokenDuration(hiveTimeMs(level + 1))} after` : now;
  return `A ${PLANTS[KNOB_FLOWER].name.toLowerCase()}: ${words}.`;
}

/** A Rich comb level's honey bonus, whole percent (`BEE_KNOB_LEVELS`): +0, +50, +52 … +75. */
const richCombPct = (level: number): string => `+${level ? BEE_KNOB_LEVELS[level - 1].richComb ?? 0 : 0}%`;

/**
 * What Busy wings means (j2b): every flower's own time in the Hive once its turn comes (`hiveMsAt`), so the line
 * doesn't promise anything about the flowers ahead of it.
 */
const BUSY_WINGS_MEANING = 'Bees make honey quicker from every flower.';

/**
 * Busy wings' extra words: the sentence before its line saying what it means (j2b), and the line as heard (J4). Rich
 * comb's line says what it means already, and reads fine aloud.
 */
const busyWingsWords = (knob: KnobId, level: number, next: boolean) =>
  (knob === 'busyWings' ? { meaning: BUSY_WINGS_MEANING, spoken: busyWingsSpoken(level, next) } : {});

/** `🌻 Sunflower: `, `🍯 From every flower: `: what a knob's line is about. */
function knobLead(knob: KnobId, level: number): string {
  const { emoji, name } = PLANTS[KNOB_FLOWER];
  if (knob === 'busyWings') return `${emoji} ${name}: `;
  return level === 0 ? `${emoji} ${name} makes ` : '🍯 From every flower: ';
}

/** A knob's value at a level, as its line says it (`48s`, `+52%`); Rich comb's first step is the sunflower's honey. */
function knobValue(knob: KnobId, level: number, first: boolean): string {
  if (knob === 'busyWings') return hiveTimeText(level);
  return first ? `${richCombHoney(PLANTS[KNOB_FLOWER].honey ?? 0, level)}` : richCombPct(level);
}

/**
 * A knob's next level (D131, M2: never a decimal): `Bees make honey quicker from every flower.` / `🌻 Sunflower: 1m → 48s`; Rich comb's first level
 * `🌻 Sunflower makes 2 → 3 🍯`, then its own percents, `🍯 From every flower: +50% → +52%`.
 */
export function knobNextLine(knob: KnobId, level: number): ResultLine {
  const first = knob === 'richComb' && level === 0;
  const pair = { from: knobValue(knob, level, first), to: knobValue(knob, level + 1, first), unit: first ? ' 🍯' : '' };
  return { ...busyWingsWords(knob, level, true), lead: knobLead(knob, level), pair };
}

/** A knob at its max: what it does now (`🍯 From every flower: +75%`). */
export const knobDoneLine = (knob: KnobId, level: number): ResultLine =>
  ({ ...busyWingsWords(knob, level, false), lead: `${knobLead(knob, level)}${knobValue(knob, level, false)}` });
