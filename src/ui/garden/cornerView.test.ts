import { beforeEach, describe, expect, it } from 'vitest';
import { CORNERS } from '../../game/corners';
import { setDownPot } from '../../game/loosePots';
import { buildPot } from '../../game/potBuilds';
import { newGame } from '../../game/state';
import { startingUi } from '../uiState';
import { herbal, ok, T0, withHerbs } from '../../game/testing';
import { cornerView, placePotShown, potsOpen } from './cornerView';

// Herbs are off for B (D167); these tests cover them, so turn them on.
beforeEach(withHerbs);

const noneWaiting = () => ({ ...herbal(), loosePots: 0 });

describe('what a plot corner shows (D52, D147 item 6)', () => {
  it('pots open with Herbs 1', () => {
    expect(potsOpen(newGame(T0))).toBe(false);
    expect(potsOpen(herbal())).toBe(true);
  });

  it('outside the placing mode: no ＋ corners at all, even with a pot waiting', () => {
    expect(cornerView(herbal(), 6, false)).toBeNull();
    expect(cornerView(noneWaiting(), 6, false)).toBeNull();
  });

  it('placing: a waiting pot sets down on a ＋; with none waiting, a ＋ makes one', () => {
    expect(cornerView(herbal(), 6, true)).toBe('setDown');
    expect(cornerView(noneWaiting(), 6, true)).toBe('make');
  });

  it('a corner with every plot beside it locked shows nothing, never a dim ＋', () => {
    expect(cornerView(herbal(), CORNERS - 1, true)).toBeNull();
  });

  it('pots and pots being made always show', () => {
    expect(cornerView(ok(setDownPot(herbal(), 6, T0)), 6, false)).toBe('pot');
    expect(cornerView(ok(buildPot(noneWaiting(), 6, T0)), 6, false)).toBe('making');
  });
});

describe('🪴 Place a pot on the Herbs tab (phase-3 words §7)', () => {
  const radish = startingUi('seeds');
  const basil = { ...radish, selectedSeed: 'basil' as const };
  it('shows only while no other way in is showing', () => {
    expect(placePotShown(noneWaiting(), radish)).toBe(true);
    expect(placePotShown(herbal(), radish)).toBe(false); // a pot is waiting: its chip says Place
    expect(placePotShown(noneWaiting(), basil)).toBe(false); // the herb's card has the pot need line
    expect(placePotShown(noneWaiting(), { ...radish, placing: { preview: null } })).toBe(false);
    expect(placePotShown(newGame(T0), radish)).toBe(false);
  });

  it('with an empty pot on the bed, an herb has no need line, so the button stays', () => {
    const potDown = ok(setDownPot(herbal(), 6, T0));
    expect(placePotShown(potDown, basil)).toBe(true);
  });
});
