// Words for the dew jar and gathering (D268). Pure: numbers in, words out. [PLACEHOLDER: words]

import { JARS } from '../../game/content';
import { formatDuration } from '../format';

const fill = (text: string, values: Record<string, string | number>): string =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key]));

/** The jar's line in the Meadow: `🫙 Dew jar · 6 / 30`. */
export const jarLineText = (amount: number): string => `${JARS.dew.icon} ${fill(JARS.dew.line, { n: amount, cap: JARS.dew.cap })}`;

/** The gather button: its words, or the wait while they refill. */
export const gatherText = (refillMs: number): string => (refillMs > 0 ? `💧 Refilling · ${formatDuration(refillMs)}` : JARS.dew.gatherButton);

/** The toast after a gather. */
export const gatheredMessage = (name: string, amount: number): string => fill(JARS.dew.gatheredToast, { name, n: amount });
