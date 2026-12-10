import { describe, expect, it } from 'vitest';
import { PLANTS } from '../../game/content';
import { newGame } from '../../game/state';
import { T0 } from '../../game/testing';
import { seedRecipe, spokenDuration } from './recipe';

describe('seed card (B)', () => {
  const s = newGame(T0);

  it('every cost has a minus; gains do not', () => {
    const r = seedRecipe({ ...s, water: { ...s.water, amount: 100 } } as typeof s, PLANTS.radish, T0);
    const own = s.seeds.radish > 0;
    expect(r.plant.stickers.every((st) => st.lead?.startsWith('−'))).toBe(true);
    expect(r.get.stickers.every((st) => st.lead === undefined)).toBe(true);
    expect(r.sentence).toMatch(own ? /uses 1 of your radish seeds/ : /costs 1 coin and/);
  });

  it('a fruit says its repicks are free', () => {
    const fruit = Object.values(PLANTS).find((p) => p.regrowMs && p.kind !== 'herb')!;
    const r = seedRecipe(s, fruit, T0);
    expect(r.get.when).toMatch(/then every .+, free$/);
    expect(r.sentence).toMatch(/at no extra cost/);
  });

  it('speaks durations in full', () => {
    expect(spokenDuration(10_000)).toBe('10 seconds');
    expect(spokenDuration(3_600_000)).toBe('1 hour');
    expect(spokenDuration(90 * 60_000)).toBe('1 hour 30 minutes');
  });
});
