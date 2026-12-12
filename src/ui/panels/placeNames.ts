import type { Place } from '../uiState';

/** Each place's name and rail emoji: the rail, the panel title (no "The", D106 R4) and every link to it (#51) use these. */
export const PLACE_NAMES: Record<Place, { name: string; emoji: string }> = {
  seeds: { name: 'Seeds', emoji: '🌱' },
  well: { name: 'Well', emoji: '🪣' },
  mothers: { name: 'Garden', emoji: '🌳' },
  bees: { name: 'Hive', emoji: '🐝' },
  research: { name: 'Almanac', emoji: '📖' },
};

/** Below 1200px the Seeds place is the Garden tab, home (D120): the bed with the seed tray under it. */
export const GARDEN_TAB_NAME = { name: 'Garden', emoji: '🌼' };
