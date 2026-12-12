// Words for the treat errand (D296). Pure: a find or a bee in, words out. [PLACEHOLDER: words, see content/errand.ts]

import { ERRAND, PLANTS } from '../../game/content';
import type { Find } from '../../game/errand';
import { fill } from '../mothers/jarLabels';

/** A find in words: `💧 3 dew`, `🌼 2 nectar` or `a wild 🌻 sunflower seed`. */
export function findWords(find: Find): string {
  if (find.kind === 'seed') return fill(ERRAND.seedWords, { emoji: PLANTS[find.plant].emoji, plant: PLANTS[find.plant].name.toLowerCase() });
  return fill(find.kind === 'dew' ? ERRAND.dewWords : ERRAND.nectarWords, { n: find.n });
}

export const sendButtonText = (): string => fill(ERRAND.sendButton, { cost: ERRAND.cost });
export const sentMessage = (name: string): string => fill(ERRAND.sentToast, { name });
export const backLine = (name: string, find: Find): string => fill(ERRAND.backLine, { name, find: findWords(find) });
export const tookMessage = (name: string, find: Find): string => fill(ERRAND.tookToast, { name, find: findWords(find) });
