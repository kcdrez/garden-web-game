import { describe, expect, it, onTestFinished } from 'vitest';
import { coinSeedsLeft, hasSign, nextRelative, signNextSeed } from './seedSigns';
import { PLANT_IDS, PLANTS } from './content';
import { newGame, type GameState } from './state';
import { pastTutorial, T0, withClover } from './testing';

const seen = (...ids: GameState['seedsSeen']): GameState => ({ ...newGame(T0), seedsSeen: ids });

describe('the More … sign (D164)', () => {
  it('ends the Veggies, Flowers and Fruits tabs, not Herbs', () => {
    expect(['veggie', 'flower', 'fruit', 'herb'].map((k) => hasSign(seen(), k as never))).toEqual([true, true, true, false]);
  });

  it('goes once every seed of the kind you can get is in your seeds; parked plants and hybrids don\'t count', () => {
    const all = (kind: string) => PLANT_IDS.filter((id) => PLANTS[id].kind === kind && PLANTS[id].unlock !== 'almanac' && PLANTS[id].unlock !== 'pairing');
    expect(hasSign(seen(...all('veggie')), 'veggie')).toBe(false);
    expect(hasSign(seen(...all('veggie').slice(1)), 'veggie')).toBe(true);
    expect(hasSign(seen(...all('flower')), 'flower')).toBe(false);
    expect(hasSign(seen(...all('veggie')), 'flower')).toBe(true);
  });

  it('names lavender once a sunflower is in your seeds, even before Soil 2 (D163)', () => {
    expect(nextRelative(seen('radish'), 'flower')).toBeNull();
    expect(nextRelative(seen('radish', 'sunflower'), 'flower')).toBe('lavender');
    expect(nextRelative(seen('sunflower'), 'veggie')).toBeNull();
  });

  it('one at a time: lavender before clover; clover once lavender is learned and you have peas; then none', () => {
    onTestFinished(withClover());
    expect(nextRelative(seen('sunflower', 'peas'), 'flower')).toBe('lavender');
    const lavender = { ...seen('sunflower', 'peas', 'lavender'), relatives: ['lavender'] } as GameState;
    expect(nextRelative(lavender, 'flower')).toBe('clover');
    expect(nextRelative({ ...lavender, seedsSeen: ['sunflower', 'lavender'] }, 'flower')).toBeNull();
    const both = { ...seen('sunflower', 'peas', 'lavender', 'clover'), relatives: ['lavender', 'clover'] } as GameState;
    expect(nextRelative(both, 'flower')).toBeNull();
  });

  it('with clover off (D167): nothing after lavender, and the Flowers sign goes once every other flower is in', () => {
    const lavender = { ...seen('sunflower', 'peas', 'lavender'), relatives: ['lavender'] } as GameState;
    expect(nextRelative(lavender, 'flower')).toBeNull();
    const flowers = PLANT_IDS.filter((id) => PLANTS[id].kind === 'flower' && PLANTS[id].unlock !== 'almanac' && id !== 'clover');
    expect(hasSign(seen(...flowers), 'flower')).toBe(false);
  });

  it('a kind learned another way (an old save, D131) is never named', () => {
    expect(nextRelative(seen('sunflower', 'lavender'), 'flower')).toBeNull();
  });
});

describe('the sign takes over the next coin seed (D173 item 1, phase-4 spec §5)', () => {
  it('its face shows the next coin seed in its own kind only; else birds\' next', () => {
    const s = pastTutorial(seen('radish', 'sunflower', 'carrot'));
    expect(signNextSeed(s, 'veggie')).toBe('peas');
    expect(signNextSeed(s, 'flower')).toBe('lavender');
    expect(signNextSeed(s, 'fruit')).toBeNull();
  });

  it('the Fruits sign takes the strawberry when it is the next coin seed', () => {
    const coinVeggies = PLANT_IDS.filter((id) => PLANTS[id].kind === 'veggie' && PLANTS[id].unlock === 'start');
    expect(signNextSeed(pastTutorial(seen('sunflower', ...coinVeggies)), 'fruit')).toBe('strawberry');
  });

  it('knows when every coin seed of a kind is met', () => {
    const coinVeggies = PLANT_IDS.filter((id) => PLANTS[id].kind === 'veggie' && PLANTS[id].unlock === 'start');
    expect(coinSeedsLeft(seen(...coinVeggies.slice(1)), 'veggie')).toBe(true);
    expect(coinSeedsLeft(seen(...coinVeggies), 'veggie')).toBe(false);
  });
});
