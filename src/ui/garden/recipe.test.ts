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

  it('a line seed: her seed on Plant, her personality on the number it boosts, and in the sentence', () => {
    const generous = seedRecipe(s, PLANTS.pumpkin, T0, { name: 'Pip', personality: 'generous' });
    expect(generous.plant.stickers[0]).toEqual({ kind: 'own', icon: '🎃', lead: '−1', text: "Pip's seed" });
    expect(generous.get.stickers[0].text).toBe(`${Math.round(PLANTS.pumpkin.sellPrice * 1.15)} · Generous`);
    expect(generous.get.when).toBe('in 5m');
    expect(generous.sentence).toMatch(/^Pip's pumpkin\. Plant: uses 1 of Pip's seeds and .+ Generous: bigger harvest\.$/);

    const eager = seedRecipe(s, PLANTS.pumpkin, T0, { name: 'Pip', personality: 'eager' });
    expect(eager.get.stickers[0].text).toBe(`${PLANTS.pumpkin.sellPrice}`);
    expect(eager.get.when).toBe('in 4m 15s · Eager');
    expect(eager.sentence).toMatch(/in 4 minutes 15 seconds\. Eager: grows faster\.$/);
  });
});
