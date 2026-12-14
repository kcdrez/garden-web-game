// The bee's treat errand (bee task 2, D296; Meadow builds only): pay a little nectar and the bee forages, then brings back a
// find. Part of the content tables; see ./index.ts. The flight and nap are the knack's (beeFolk.ts) times of these bases.
// [PLACEHOLDER: all numbers and words, D266; Simon sizes them, Desmond drafts the words. The find is always worth less than the treat.]

import { SECOND } from './time';

export const ERRAND = {
  /** The nectar one treat costs (from the nectar jar). */
  cost: 3,
  /** The errand's length and the nap after it, before the bee's knack scales them. */
  baseMs: 60 * SECOND,
  restMs: 20 * SECOND,
  /** Weights for what the bee finds: a pinch of dew, a sip of nectar, now and then a wild seed. */
  odds: { dew: 50, nectar: 35, seed: 15 },
  /** What a dew or nectar find holds (a nectar find stays under the treat's cost). */
  dewFind: 3,
  nectarFind: 2,
  sendButton: '🌼 Send foraging · {cost} nectar',
  tooLittle: 'Needs {cost} nectar · jar has {have}',
  /** `{name}` is the bee. */
  busy: '{name} is out or resting',
  findWaits: 'Take {name}’s find first',
  /** `{name}` is the bee, `{find}` what they brought. */
  backLine: '{name} is back with {find}!',
  takeButton: '🎁 Take the find',
  /** `{name}` is the bee. */
  sentToast: '🌼 {name} is off foraging',
  /** `{name}` is the bee, `{find}` what they brought. */
  tookToast: '🐝 {name} brought {find}',
  /** The find as words: `{n}` the amount; `{emoji}` and `{plant}` the wild seed's plant. */
  dewWords: '💧 {n} dew',
  nectarWords: '🌼 {n} nectar',
  seedWords: 'a wild {emoji} {plant} seed',
  foragingNote: 'Out foraging',
} as const;
