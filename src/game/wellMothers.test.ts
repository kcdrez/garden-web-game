import { describe, expect, it } from 'vitest';
import { restMother } from './restSwitch';
import { newGame } from './state';
import { T0, ok, withMothers } from './testing';
import { wellMothers } from './wellMothers';

describe('the well line', () => {
  it('shows N of M drinking, seats, upkeep, the planting share and who drinks next', () => {
    const s = ok(restMother(withMothers(7), 0, T0 + 1));
    expect(wellMothers(s, T0 + 1)).toEqual({
      drinking: 5, total: 7, seats: 5, upkeepEach: 1, upkeepAll: 5, flow: 20, plantingShare: 0.75, nextToDrink: 'M6', freeSeats: 0,
    });
    expect(wellMothers(withMothers(2), T0)).toMatchObject({ drinking: 2, total: 2, freeSeats: 3, nextToDrink: null });
    expect(wellMothers(newGame(T0), T0)).toMatchObject({ drinking: 0, total: 0, seats: 5 });
  });
});
