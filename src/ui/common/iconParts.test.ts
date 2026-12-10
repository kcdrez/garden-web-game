import { describe, expect, it } from 'vitest';
import { iconParts, linkParts } from './iconParts';

describe('inline icons (#150)', () => {
  it('splits words from emoji, keeping every character', () => {
    expect(iconParts('+4 🪙')).toEqual([{ text: '+4 ', icon: false }, { text: '🪙', icon: true }]);
    expect(iconParts('🎁 +16 🍯 from Bean').map((p) => p.text).join('')).toBe('🎁 +16 🍯 from Bean');
  });

  it('keeps a variation selector and a joined emoji whole', () => {
    expect(iconParts('☀️ Awake')[0]).toEqual({ text: '☀️', icon: true });
    expect(iconParts('🧑‍🌾')).toEqual([{ text: '🧑‍🌾', icon: true }]);
  });

  it('leaves plain text and arrows alone', () => {
    expect(iconParts('Size: 160 → 200')).toEqual([{ text: 'Size: 160 → 200', icon: false }]);
    expect(iconParts('')).toEqual([]);
  });
});

describe("a link's parts (audit item 5: underline the words only)", () => {
  it('drops the spaces around the words, so the gap after an icon is a margin', () => {
    expect(linkParts('🪣 Well')).toEqual([{ text: '🪣', icon: true }, { text: 'Well', icon: false }]);
    expect(linkParts('🌱 Soil 2')[1]).toEqual({ text: 'Soil 2', icon: false });
    expect(linkParts('flowers')).toEqual([{ text: 'flowers', icon: false }]);
  });
});
