import type { PlantKind } from '../../game/content';

/** Each seed kind's tab emoji and name (the kind tabs, and links to a kind's seeds, D40). */
export const KIND_NAMES: Record<PlantKind, { emoji: string; name: string }> = {
  veggie: { emoji: '🥕', name: 'Veggies' },
  flower: { emoji: '🌸', name: 'Flowers' },
  fruit: { emoji: '🍓', name: 'Fruits' },
  herb: { emoji: '🌿', name: 'Herbs' },
};
