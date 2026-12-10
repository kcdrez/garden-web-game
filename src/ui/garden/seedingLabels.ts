// Words for going to seed (D76, seed head spec option A): the ready plot's button, the seeding tile and its details,
// and the toasts. Told as birds bringing a seed (D162): the plant stays itself, the new kind is a discovery (D159).
// The artist's final words (phase-3 words §3): one verb, "bring", everywhere.

import { PLANTS, RELATIVES, type PlantId } from '../../game/content';
import { formatDuration } from '../format';
import { spokenDuration } from './recipe';

/** The head's time for this parent (its Relative's, from the content table). */
const headMs = (parent: PlantId): number => RELATIVES[parent]?.headMs ?? 0;

/** A kind in a sentence: `🪻 lavender`. */
const kindWords = (id: PlantId): string => `${PLANTS[id].emoji} ${PLANTS[id].name.toLowerCase()}`;

/** The button's main line after its result emoji: `Lavender · 4m` (result first, D76). */
export const seedButtonText = (parent: PlantId, child: PlantId): string => `${PLANTS[child].name} · ${formatDuration(headMs(parent))}`;

/** The button's subline (one line at 390px, lower case like Keep's). */
export const SEED_SUBLINE = 'Goes to seed · Birds bring it · No harvest';

/** The button read out: `Let it go to seed. Birds bring lavender in 4 minutes. Gives up this harvest.` */
export const seedButtonLabel = (parent: PlantId, child: PlantId): string =>
  `Let it go to seed. Birds bring ${PLANTS[child].name.toLowerCase()} in ${spokenDuration(headMs(parent))}. Gives up this harvest.`;

/** The New line the first time a plot offers it: `Your garden's grown, and the birds have noticed. …` */
export const seedNewLine = (child: PlantId): string =>
  `Your garden's grown, and the birds have noticed. Let this one go to seed, and they'll bring ${kindWords(child)}.`;

/** The seeding tile read out: `Sunflower, going to seed. Birds bring lavender in 2 minutes`. */
export const seedingPlotLabel = (parent: PlantId, child: PlantId, remainingMs: number): string =>
  `${PLANTS[parent].name}, going to seed. Birds bring ${PLANTS[child].name.toLowerCase()} in ${spokenDuration(remainingMs)}`;

/** Under the seeding plot's name in its details. */
export const SEEDING_SUBLINE = 'Going to seed';

/** The seeding details' box title (it doesn't repeat the subline). */
export const SEED_HEAD_TITLE = 'Seed head';

/** The details box line: `Birds bring 🪻 lavender in 2m`. */
export const seedingDetailsText = (child: PlantId, remainingMs: number): string =>
  `Birds bring ${kindWords(child)} in ${formatDuration(remainingMs)}`;

/** The Undo toast after letting a plot go to seed: `🌻 Sunflower is going to seed · Birds will bring 🪻 lavender`. */
export const goneToSeedMessage = (parent: PlantId, child: PlantId): string =>
  `${PLANTS[parent].emoji} ${PLANTS[parent].name} is going to seed · Birds will bring ${kindWords(child)}`;

/** The toast when the head is done (live or on return): `🐦 The birds left 🪻 lavender · In your seeds for good`. */
export const learnedRelativeMessage = (child: PlantId): string => `🐦 The birds left ${kindWords(child)} · In your seeds for good`;
