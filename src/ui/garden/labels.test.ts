import { describe, expect, it } from 'vitest';
import { PLANTS, PLOT_UNLOCKS } from '../../game/content';
import {
  clearTagText, clearTileLabel, drinkButtonLabel, drinkButtonText, drinkEffectText, drinkRowText, drinkTagText, emptyPlotLabel,
  emptyTagText, HELD_PLOT_LABEL, HELD_PLOT_TAG, KEEP_SUBLINE, keepLabel, lockedLandLabel, lockedLandSub, waitForHiveText,
  waitingPlotLabel,
} from './labels';
import { plainText } from '../common/links';

describe('the tutorial in the garden (D64, D65)', () => {
  it('a held plot says its own gate: `after 🎃`', () => {
    expect(HELD_PLOT_TAG).toBe('After 🎃');
    expect(HELD_PLOT_LABEL).toBe('Plot, opens when your first pumpkin comes in');
  });

  it('a ready flower before the Hive can wait in bloom, with a link to the Hive', () => {
    const note = waitForHiveText(PLANTS.sunflower);
    expect(plainText(note)).toBe('This sunflower can wait in bloom until your 🐝 Hive is built.');
    expect(note.link).toEqual({ to: 'place', place: 'bees' });
  });
});

describe('a fruit waiting for its drink (S1)', () => {
  it('the tile tags its cost with a real minus; the button reads as the Care box, or `Need 5 💧` when short', () => {
    expect(drinkTagText(5)).toBe('−5 💧');
    expect(drinkButtonText(5, false)).toBe('Water · 5 💧');
    expect(drinkButtonText(5, true)).toBe('Need 5 💧');
  });

  it('screen readers hear what it is and what it costs', () => {
    const what = drinkRowText(PLANTS.strawberry);
    expect(what).toBe('Water the strawberry');
    expect(drinkButtonLabel(what, 5, false)).toBe('Water the strawberry, costs 5 Water');
    expect(drinkButtonLabel(what, 5, true)).toBe('Water the strawberry: need 5 Water');
    expect(waitingPlotLabel(PLANTS.strawberry, 5, false)).toBe('Water the strawberry, 5 Water');
    expect(waitingPlotLabel(PLANTS.strawberry, 5, true)).toBe('Strawberry, waiting for a drink: need 5 Water');
  });

  it('says what the drink brings, with no math', () => {
    expect(drinkEffectText(PLANTS.strawberry)).toBe('Next pick: 🪙 47 in 15m');
  });
});

describe('empty plot tag (#43)', () => {
  it('says "Plant" (the ghost shows which); screen readers hear the name', () => {
    expect(emptyTagText(PLANTS.radish, null)).toBe('Plant');
    expect(emptyPlotLabel(PLANTS.radish, null)).toBe('Plant radish');
  });

  it("adds chives' water", () => {
    expect(emptyTagText(PLANTS.carrot, 3)).toBe('Plant · 3 💧');
    expect(emptyPlotLabel(PLANTS.carrot, 3)).toBe('Plant carrot, 3 Water');
  });

  it('says nothing for an herb (herbs go in pots)', () => {
    expect(emptyTagText(PLANTS.basil, null)).toBe('');
    expect(emptyPlotLabel(PLANTS.basil, null)).toBeUndefined();
  });
});

describe('clear plot tag (F2, #69)', () => {
  it('has words and a cost form, never a 🔨', () => {
    expect(clearTagText(40)).toEqual({ long: 'Clear · −40 🪙', short: '−40 🪙' });
  });

  it('every cost fits the 126px switch: at most 4 digits (a 5-digit cost moves the number)', () => {
    expect(Math.max(...PLOT_UNLOCKS.map((u) => u.cost))).toBeLessThan(10_000);
  });

  it('is read out in full words', () => {
    expect(clearTileLabel(40, false)).toBe('Clear this plot, 40 Coins');
    expect(clearTileLabel(40, true)).toBe('Clear this plot, 40 Coins, builder busy');
  });
});

describe('locked land details (D41, #66)', () => {
  it('counts the plots the fenced land adds', () => {
    expect(lockedLandSub()).toBe('Adds 6 more plots to your garden');
  });

  it('reads its level without the emoji', () => {
    expect(lockedLandLabel('soil2')).toBe('More land, locked: opens with Soil 2. Show details.');
  });
});

describe('the keep button (W1, no "friend" on screen)', () => {
  it('names the plant in lower case, with a one-line subline', () => {
    expect(keepLabel(PLANTS.radish)).toBe('Keep this radish');
    expect(KEEP_SUBLINE).toBe('Stays here · gets a name · brings gifts');
  });
});
