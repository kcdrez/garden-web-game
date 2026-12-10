import { describe, expect, it } from 'vitest';
import { knobDoneLine, knobNextLine } from './resultLines';

describe('a 🐝 Bees row’s result line (D131), without the study time (W8)', () => {
  it('Busy wings names the sunflower’s hive time, before → after', () => {
    expect(knobNextLine('busyWings', 0)).toEqual({
      meaning: 'Bees make honey quicker from every flower.', lead: '🌻 Sunflower: ', pair: { from: '1m', to: '48s', unit: '' },
      spoken: 'A sunflower: 1 minute now, 48 seconds after.',
    });
    expect(knobNextLine('busyWings', 1).pair).toEqual({ from: '48s', to: '46s', unit: '' });
    expect(knobNextLine('busyWings', 14).pair).toEqual({ from: '25s', to: '24s', unit: '' });
  });

  it('Rich comb: the sunflower’s whole honey at level 0, then its own percents, never a decimal (M2)', () => {
    expect(knobNextLine('richComb', 0).meaning).toBeUndefined();
    expect(knobNextLine('richComb', 0)).toEqual({ lead: '🌻 Sunflower makes ', pair: { from: '2', to: '3', unit: ' 🍯' } });
    expect(knobNextLine('richComb', 1)).toEqual({ lead: '🍯 From every flower: ', pair: { from: '+50%', to: '+52%', unit: '' } });
    expect(knobNextLine('richComb', 13).pair).toEqual({ from: '+74%', to: '+75%', unit: '' });
  });

  it('a knob at its max says what it does now', () => {
    expect(knobDoneLine('richComb', 14)).toEqual({ lead: '🍯 From every flower: +75%' });
    expect(knobDoneLine('busyWings', 15)).toEqual({
      meaning: 'Bees make honey quicker from every flower.', lead: '🌻 Sunflower: 24s', spoken: 'A sunflower: 24 seconds.',
    });
  });
});
