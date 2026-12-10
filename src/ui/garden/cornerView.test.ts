import { describe, expect, it } from 'vitest';
import { CORNERS } from '../../game/corners';
import { setDownPot } from '../../game/loosePots';
import { buildPot } from '../../game/potBuilds';
import { newGame } from '../../game/state';
import { herbal, ok, T0 } from '../../game/testing';
import { cornerView, spotsShown } from './cornerView';

const noneWaiting = () => ({ ...herbal(), loosePots: 0 });

describe('what a plot corner shows (D52)', () => {
  it('no ＋ corners before Herbs 1', () => {
    expect(spotsShown(newGame(T0), 'herb')).toBe(false);
    expect(cornerView(newGame(T0), 6, 'herb')).toBeNull();
  });

  it('with a pot waiting: ＋ corners on every kind, and a tap sets it down', () => {
    expect(cornerView(herbal(), 6, 'veggie')).toBe('setDown');
    expect(cornerView(herbal(), 6, 'herb')).toBe('setDown');
  });

  it('with none waiting: ＋ corners on Herbs only, and a tap opens Make a pot here', () => {
    expect(cornerView(noneWaiting(), 6, 'veggie')).toBeNull();
    expect(cornerView(noneWaiting(), 6, 'herb')).toBe('make');
  });

  it('a corner with every plot beside it locked is dimmed either way', () => {
    expect(cornerView(herbal(), CORNERS - 1, 'herb')).toBe('noPlot');
    expect(cornerView(noneWaiting(), CORNERS - 1, 'herb')).toBe('noPlot');
  });

  it('pots and pots being made show on every kind', () => {
    expect(cornerView(ok(setDownPot(herbal(), 6, T0)), 6, 'flower')).toBe('pot');
    expect(cornerView(ok(buildPot(noneWaiting(), 6, T0)), 6, 'flower')).toBe('making');
  });
});
