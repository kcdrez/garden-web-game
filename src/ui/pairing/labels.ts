// Words for test 2's pairing and hatch (plan 2026-12-09, Step 8 refresh). Pure: names and times in, words out.
// Plants are they/them; no "friend" or "mother" on screen. [PLACEHOLDER: words beyond the plan's, see each]

import { PLANTS, type PlantId } from '../../game/content';
import type { Seedling, TakesAfter } from '../../game/hatch';
import type { GameState } from '../../game/state';
import { formatDuration } from '../format';

/** The pair button's label. */
export const PAIR_LABEL = '🌸 Pair';

/** Under 🌸 Pair: what it costs and how long, `Both skip a gift · 1m`. */
export const pairSubline = (ms: number): string => `Both skip a gift · ${formatDuration(ms)}`;

/** Over the partner list: `Pair Pip with`. */
export const pickTitle = (name: string): string => `Pair ${name} with`;

/** Under a partner's face: what the two would make, `Makes a hybrid`, `Makes a radish`. */
export const makesText = (plant: PlantId): string => `Makes a ${PLANTS[plant].name.toLowerCase()}`;

/** The partner list's Cancel subline. [PLACEHOLDER: words, after Who rests instead?'s] */
export const cancelPairText = (name: string): string => `${name} doesn't pair`;

/** Their state line while they pair (D73, the same place): `Awake · pairing with Moss · 40s` (☀️ on its disc before it). */
export const pairingNote = (awake: string, partner: string, remainingMs: number): string =>
  `${awake} · pairing with ${partner} · ${formatDuration(remainingMs)}`;

/** Under the switch's disabled Resting half while they pair: `Pairing · 40s`. */
export const restWhilePairingText = (remainingMs: number): string => `Pairing · ${formatDuration(remainingMs)}`;

/** The toast when a pairing starts: `🌸 Pip and Moss are pairing · back in 1m`. */
export const pairingMessage = (a: string, b: string, ms: number): string => `🌸 ${a} and ${b} are pairing · back in ${formatDuration(ms)}`;

/** A seedling's parents' names (their indexes in the Meadow), in pairing order. */
export const parentNames = (s: GameState, parents: Seedling['parents']): [string, string] => {
  const [a, b] = parents.map((i) => s.mothers?.[i]?.name ?? '');
  return [a, b];
};

/** A pair's seedling by its parents: `Pip and Moss's seedling` (the card, the tray, the toast). */
export const seedlingName = (a: string, b: string): string => `${a} and ${b}'s seedling`;

/** The seedling card's parents line: `Pip × Moss`. */
export const parentsText = (a: string, b: string): string => `${a} × ${b}`;

/** Who it takes after: `Takes after Pip`, or `A bit of both`. */
export const takesAfterText = (t: TakesAfter, nameOf: (index: number) => string): string =>
  t.kind === 'both' ? 'A bit of both' : `Takes after ${nameOf(t.index)}`;

/** The seedling card's button, and its words with the tray full (D79's `Pouch full`). */
export const TAKE_SEEDLING = 'Take the seedling';
export const SEEDS_FULL = 'Your seeds are full';

/** The toast when it's taken: `+1 🌱 Pip and Moss's seedling · tap an empty plot to plant`. */
export const takeSeedlingMessage = (name: string): string => `+1 🌱 ${name} · tap an empty plot to plant`;

/** The closed seed in the clearing, read out: `Pip and Moss's seed, opens in 40s`. [PLACEHOLDER: words] */
export const closedSeedLabel = (a: string, b: string, remainingMs: number): string =>
  `${a} and ${b}'s seed, opens in ${formatDuration(remainingMs)}`;

/** The seedling in the clearing, read out: `New: Pip and Moss's seedling`. [PLACEHOLDER: words] */
export const seedlingSpotLabel = (name: string, fresh: boolean): string => `${fresh ? 'New: ' : ''}${name}`;

/** A seedling packet in the tray, read out: `Pip and Moss's seedling, grows into a hybrid`. [PLACEHOLDER: words] */
export const seedlingPacketLabel = (name: string, plant: PlantId): string => `${name}, grows into a ${PLANTS[plant].name.toLowerCase()}`;
