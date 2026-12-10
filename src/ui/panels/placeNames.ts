import type { Place } from '../uiState';

/**
 * Each place's name and rail emoji: the rail, the panel title and every link to it (#51) use these.
 * `title`: the panel's heading, when it isn't the name (W1: `🌳 The meadow`).
 */
export const PLACE_NAMES: Record<Place, { name: string; emoji: string; title?: string }> = {
  seeds: { name: 'Seeds', emoji: '🌱' },
  well: { name: 'Well', emoji: '🪣' },
  mothers: { name: 'Meadow', emoji: '🌳', title: 'The Meadow' },
  bees: { name: 'Hive', emoji: '🐝' },
  research: { name: 'Almanac', emoji: '📖' },
};
