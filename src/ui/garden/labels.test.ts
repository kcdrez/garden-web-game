import { describe, expect, it } from 'vitest';
import { PLANTS, PLOT_UNLOCKS } from '../../game/content';
import {
  clearTagText, clearTileLabel, digUpSubline, growingSubline, drinkButtonLabel, drinkButtonText, drinkEffectText, drinkRowText, drinkTagText, emptyPlotLabel,
  emptyTagText, HELD_PLOT_LABEL, takeSubline, KEEP_SUBLINE, keepLabel, lockedLandLabel, lockedLandSub, waitForHiveText,
  waitingPlotLabel,
} from './labels';
import { plainText } from '../common/links';

describe('the tutorial in the garden (D64, D65)', () => {
  it('a held plot has no tag (D144); screen readers hear its gate', () => {
    expect(HELD_PLOT_LABEL).toBe('Plot, opens when your first pumpkin comes in');
  });

  it('a ready flower before the Hive is started can wait in bloom, with a link to the Hive (D174)', () => {
    const note = waitForHiveText(PLANTS.sunflower);
    expect(plainText(note)).toBe('This sunflower can wait in bloom until you start your 🐝 Hive.');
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

describe('empty plot tag (#43, D144: a pill holds a number and nothing else)', () => {
  it('has no tag (the ghost says "plant here"); screen readers hear the name', () => {
    expect(emptyTagText(null)).toBeNull();
    expect(emptyPlotLabel(PLANTS.radish, null)).toBe('Plant radish');
    expect(emptyPlotLabel(null, null)).toBe('Empty plot'); // nothing picked, the shop hidden (D211)
  });

  it("beside chives, the water it costs there, minus first", () => {
    expect(emptyTagText(3)).toBe('−3 💧');
    expect(emptyPlotLabel(PLANTS.carrot, 3)).toBe('Plant carrot, 3 Water');
  });

  it('herbs go in pots, so no label', () => {
    expect(emptyPlotLabel(PLANTS.basil, null)).toBeUndefined();
  });

  it('while the sign is on, plain soil that leads back to the seeds, whatever the pick; chives beside it say so (phase 4 P2)', () => {
    expect(emptyPlotLabel(PLANTS.radish, null, true)).toBe('Empty plot, back to your seeds');
    expect(emptyPlotLabel(PLANTS.carrot, 3, true)).toBe('Empty plot, chives help here, back to your seeds');
  });
});

describe('the flower’s Hive button (D175 item 5)', () => {
  it('says the honey comes later, no icon and no number; other places keep their gain', () => {
    expect(takeSubline(2, 'bees')).toBe('Honey later');
    expect(takeSubline(4, 'sell')).toBe('+4 🪙');
  });
});

describe('clear plot tag (F2, D144 item 3)', () => {
  it('is the cost alone at every width, minus first, never a 🔨 or a verb', () => {
    expect(clearTagText(40)).toBe('−40 🪙');
  });

  it('every cost fits a 360 tile with the tight padding: at most 4 digits', () => {
    expect(Math.max(...PLOT_UNLOCKS.map((u) => u.cost))).toBeLessThan(10_000);
  });

  it('is read out in full words', () => {
    expect(clearTileLabel(40, false)).toBe('Clear this plot, 40 Coins');
    expect(clearTileLabel(40, true)).toBe('Clear this plot, 40 Coins, builder busy');
  });
});

describe('locked land details (D41, #66)', () => {
  it('counts the plots the fenced land adds', () => {
    expect(lockedLandSub()).toBe('Adds 6 more plots');
  });

  it('reads its level without the emoji', () => {
    expect(lockedLandLabel('soil2')).toBe('More land, locked: opens with Soil 2. Show details.');
  });
});

describe('the keep button (W1, no "friend" on screen)', () => {
  it('names the plant in lower case, with a one-line subline', () => {
    expect(keepLabel(PLANTS.radish)).toBe('Keep this radish');
    expect(KEEP_SUBLINE).toBe('Stays here · Gets a name · Brings gifts');
  });
});

describe('one-line sublines (D144, D150)', () => {
  it('a growing crop says basil helps in the short form', () => {
    expect(growingSubline(true)).toBe('Growing · 🌿 Basil helps');
    expect(growingSubline(false)).toBe('Growing');
  });

  it("Dig up keeps KC's words while the seed comes back", () => {
    expect(digUpSubline(true)).toBe('The seed comes back, the Water does not');
  });

  it('after a plant first gives something, Dig up says nothing comes back and why: D16, said once for plots and pots (D150)', () => {
    expect(digUpSubline(false)).toBe('It already gave, so nothing comes back');
  });
});
