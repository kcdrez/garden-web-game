// Words for going to seed (D76, seed head spec option A): the ready plot's button, the seeding tile and its details,
// and the toast when the head is done.

import { PLANTS, RELATIVES, type PlantId } from '../../game/content';
import { formatDuration } from '../format';
import { spokenDuration } from './recipe';

/** The head's time for this parent (its Relative's, from the content table). */
const headMs = (parent: PlantId): number => RELATIVES[parent]?.headMs ?? 0;

/** The button's main line after its result emoji: `Lavender · 4m` (result first, D76). */
export const seedButtonText = (parent: PlantId, child: PlantId): string => `${PLANTS[child].name} · ${formatDuration(headMs(parent))}`;

/** The button's subline (one line at 390px, lower case like Keep's). */
export const SEED_SUBLINE = 'goes to seed · gives up this harvest';

/** The button read out: `Let it go to seed for lavender, 4 minutes. Gives up this harvest.` */
export const seedButtonLabel = (parent: PlantId, child: PlantId): string =>
  `Let it go to seed for ${PLANTS[child].name.toLowerCase()}, ${spokenDuration(headMs(parent))}. Gives up this harvest.`;

/** The New line the first time a plot offers it (designer's copy): `The bees have been busy. Let it go to seed for 🪻 lavender.` */
export const seedNewLine = (child: PlantId): string =>
  `The bees have been busy. Let it go to seed for ${PLANTS[child].emoji} ${PLANTS[child].name.toLowerCase()}.`;

/** The seeding tile read out: `Sunflower, going to seed for lavender, 2 minutes left`. */
export const seedingPlotLabel = (parent: PlantId, child: PlantId, remainingMs: number): string =>
  `${PLANTS[parent].name}, going to seed for ${PLANTS[child].name.toLowerCase()}, ${spokenDuration(remainingMs)} left`;

/** Under the seeding plot's name in its details. */
export const SEEDING_SUBLINE = 'Going to seed';

/** The details box line: `🪻 Lavender in 2m`. */
export const seedingDetailsText = (child: PlantId, remainingMs: number): string =>
  `${PLANTS[child].emoji} ${PLANTS[child].name} in ${formatDuration(remainingMs)}`;

/** The Undo toast after letting a plot go to seed. [PLACEHOLDER: copy; the spec has no toast for the start] */
export const goneToSeedMessage = (parent: PlantId, child: PlantId): string =>
  `${PLANTS[parent].emoji} ${PLANTS[parent].name} is going to seed for ${PLANTS[child].emoji} ${PLANTS[child].name.toLowerCase()}`;

/** The toast when the head is done (live or on return): `🪻 Lavender is in your seeds · tap an empty plot to plant`. */
export const learnedRelativeMessage = (child: PlantId): string =>
  `${PLANTS[child].emoji} ${PLANTS[child].name} is in your seeds · tap an empty plot to plant`;
