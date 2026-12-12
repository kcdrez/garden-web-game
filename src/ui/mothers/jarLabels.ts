// Words for the jars and gathering (D268, D271). Pure: numbers in, words out. [PLACEHOLDER: words]

import { JAR_IDS, JARS, OPEN_HANDED, type JarId, type Lean } from '../../game/content';
import type { GatherBlock } from '../../game/dew';
import { formatDuration } from '../format';

export const fill = (text: string, values: Record<string, string | number>): string =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key]));

/** The jar's line in the Meadow: `🫙 Dew jar · 6 / 30`. */
export const jarLineText = (jar: JarId, amount: number): string => `${JARS[jar].icon} ${fill(JARS[jar].line, { n: amount, cap: JARS[jar].cap })}`;

/** The top-bar chip: `Dew 6/30`. */
export const jarChipText = (jar: JarId, amount: number): string => fill(JARS[jar].chip, { n: amount, cap: JARS[jar].cap });

/** The gather button's words: the verb and what it adds. */
export const gatherText = (jar: JarId, amount: number): string => fill(JARS[jar].gatherButton, { n: amount });

/** The reason line under a blocked gather: the wait, or the full jar. */
export const gatherBlockText = (jar: JarId, block: GatherBlock): string =>
  block.kind === 'full' ? JARS[jar].fullError : fill(JARS[jar].refilling, { time: formatDuration(block.remainingMs) });

/** The toast after a gather. */
export const gatheredMessage = (jar: JarId, name: string, amount: number): string => fill(JARS[jar].gatheredToast, { name, n: amount });

/** The toast after settling: `From now on, Pip shares dew.` (shade gives dew, sun nectar). */
export const settledMessage = (name: string, lean: Lean): string =>
  fill(OPEN_HANDED.settledToast, { name, gives: JAR_IDS.find((jar) => JARS[jar].from === lean) ?? '' });
