import type { PlantKind } from '../../game/content';

/** Each seed kind's tab emoji and name (the kind tabs, and links to a kind's seeds, D40), and one of it (`flower seeds`). */
export const KIND_NAMES: Record<PlantKind, { emoji: string; name: string; one: string }> = {
  veggie: { emoji: '🥕', name: 'Veggies', one: 'veggie' },
  flower: { emoji: '🌸', name: 'Flowers', one: 'flower' },
  fruit: { emoji: '🍓', name: 'Fruits', one: 'fruit' },
  herb: { emoji: '🌿', name: 'Herbs', one: 'herb' },
};
