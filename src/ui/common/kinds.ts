import type { SeedTab } from '../../game/seedTabs';

/** Each seed tab's emoji and name (the kind tabs, and links to a kind's seeds, D40), and one of it (`flower seeds`). */
export const KIND_NAMES: Record<SeedTab, { emoji: string; name: string; one: string }> = {
  veggie: { emoji: '🥕', name: 'Veggies', one: 'veggie' },
  flower: { emoji: '🌸', name: 'Flowers', one: 'flower' },
  fruit: { emoji: '🍓', name: 'Fruits', one: 'fruit' },
  herb: { emoji: '🌿', name: 'Herbs', one: 'herb' },
  // D165: [PLACEHOLDER: artist's name] [PLACEHOLDER: tab icon; 🫚 is the radish × pumpkin's own emoji]
  hybrids: { emoji: '🧬', name: 'Hybrids', one: 'hybrid' },
};
