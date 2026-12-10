import { describe, expect, it } from 'vitest';
import { PLANTS } from '../../game/content';
import { T0 } from '../../game/testing';
import { potView } from './potView';

describe('a pot on the bed (#101)', () => {
  const growing = { herb: { plant: 'basil' as const, plantedAt: T0 } };

  it('an empty pot shows the picked herb as a ghost, and has a name', () => {
    expect(potView({ herb: null }, 'basil', 4, T0)).toEqual({ state: 'empty', glyph: '🌿', ghost: true, label: 'Empty pot, plant basil' });
    expect(potView({ herb: null }, null, 4, T0)).toMatchObject({ glyph: null, label: 'Empty pot' });
  });

  it('a growing pot is a 🌱 that says when it helps, and how far it has grown (its ring, D151 item 6b)', () => {
    const left = 39 * 60_000;
    const at = T0 + PLANTS.basil.growMs - left;
    const progress = 1 - left / PLANTS.basil.growMs;
    expect(potView(growing, 'basil', 4, at)).toEqual({ state: 'growing', glyph: '🌱', ghost: false, label: 'Basil pot, growing, helps in 39 minutes', progress });
  });

  it('a full pot shows its herb and how many plots it helps', () => {
    expect(potView(growing, null, 1, T0 + PLANTS.basil.growMs)).toEqual({ state: 'full', glyph: '🌿', ghost: false, label: 'Basil pot, fully grown, helping 1 plot' });
  });
});
