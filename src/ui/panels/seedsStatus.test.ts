import { describe, expect, it } from 'vitest';
import { PLANTS } from '../../game/content';
import { newGame, type GameState } from '../../game/state';
import { T0, herbal, tooBig, withMothers, withSeed } from '../../game/testing';
import { seedsPick } from './seedsStatus';

const pickSeed = (s: GameState, id: keyof typeof PLANTS) => seedsPick(s, { selectedSeed: id, selectedLine: null }, T0);

describe('the Seeds status line (D47): what a plot tap plants, first match wins', () => {
  it('a line with seeds in her pouch: her name and kind; only the sentence counts them (D91)', () => {
    const s = withMothers(1, () => ({ name: 'Pip', plant: 'pumpkin', seeds: 3 }));
    expect(seedsPick(s, { selectedSeed: 'radish', selectedLine: 0 }, T0)).toEqual({
      plant: "Pip's 🎃", detail: '', words: "Picked: Pip's pumpkin, 3 left.",
    });
  });

  it('a line whose pouch is empty falls back to the picked seed', () => {
    const s = withSeed(withMothers(1, () => ({ name: 'Pip', plant: 'pumpkin', seeds: 0 })));
    expect(seedsPick(s, { selectedSeed: 'radish', selectedLine: 0 }, T0).plant).toBe('🫜 Radish');
  });

  it('a well too small comes before coins', () => {
    if (!tooBig) return;
    const s = { ...newGame(T0), coins: 0 };
    const pick = pickSeed(s, tooBig.id);
    expect(pick.plant).toBe(`${tooBig.emoji} ${tooBig.name}`);
    expect(pick.detail).toBe('Well too small');
    expect(pick.words).toBe(`Picked: ${tooBig.name}; your Well is too small.`);
  });

  it('not owned and short on coins: the missing amount, as on the seed card', () => {
    const s = { ...newGame(T0), coins: PLANTS.pumpkin.seedPrice - 3 };
    expect(pickSeed(s, 'pumpkin')).toEqual({ plant: '🎃 Pumpkin', detail: 'Need 3 🪙', words: 'Picked: Pumpkin, need 3 more coins.' });
  });

  it('an herb with no empty pot needs one', () => {
    const pick = pickSeed(herbal(), 'basil');
    expect(pick.detail).toBe('Need a 🪴 pot');
    expect(pick.words).toBe('Picked: Basil, needs an empty pot.');
  });

  it('an herb with an empty pot reads like any seed', () => {
    const s = herbal();
    const pots = s.pots.slice();
    pots[6] = { herb: null };
    expect(pickSeed({ ...s, pots }, 'basil').detail).toBe('');
  });

  it('owned: the name alone, even when coins are short; the sentence counts them (D91)', () => {
    const s = { ...withSeed(withSeed(withSeed(newGame(T0)))), coins: 0 };
    expect(pickSeed(s, 'radish')).toEqual({ plant: '🫜 Radish', detail: '', words: 'Picked: Radish, 3 left.' });
  });

  it('not owned and you can pay: the name alone, no price (D84)', () => {
    const s = { ...newGame(T0), coins: 100 };
    expect(pickSeed(s, 'lettuce')).toEqual({ plant: `${PLANTS.lettuce.emoji} Lettuce`, detail: '', words: 'Picked: Lettuce.' });
    expect(pickSeed(s, 'radish').words).toBe('Picked: Radish.');
  });
});
