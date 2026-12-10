import { describe, expect, it } from 'vitest';
import { PLANTS } from '../game/content';
import { harvest } from '../game/harvest';
import { buyAndPlant, tileStatus } from '../game/plots';
import { newGame } from '../game/state';
import { P, T0, ok, pastTutorial, rich } from '../game/testing';
import { waterAt } from '../game/well';
import { undoState, undoTicket } from './undo';

describe('undo', () => {
  it('gives back the state from before the action while nothing else changed', () => {
    const before = { coins: 10 };
    expect(undoState(undoTicket(before, 3), 3)).toBe(before);
  });

  it('is gone once a later action changed the garden', () => {
    expect(undoState(undoTicket({ coins: 10 }, 3), 4)).toBeNull();
  });

  it('works only once: the undo itself counts as a change', () => {
    const ticket = undoTicket({ coins: 10 }, 3);
    let changes = 3;
    if (undoState(ticket, changes)) changes++;
    expect(undoState(ticket, changes)).toBeNull();
  });

  it('an older ticket never applies after a newer action', () => {
    const first = undoTicket('a', 1);
    const second = undoTicket('b', 2);
    expect(undoState(first, 2)).toBeNull();
    expect(undoState(second, 2)).toBe('b');
  });

  it('a fruit pick that pours its drink is one change: Undo gives back the ripe fruit and the water together (D83)', () => {
    const F = PLANTS.strawberry;
    const at = T0 + F.growMs;
    const planted = ok(buyAndPlant({ ...rich(pastTutorial(newGame(T0))), water: { amount: 100, updatedAt: T0 } }, P, 'strawberry', T0));
    const before = { ...planted, water: { amount: 20, updatedAt: at } };
    const picked = ok(harvest(before, P, at));
    expect(waterAt(picked, at).amount).toBe(20 - F.drinkWater!); // the drink was poured in the same change
    const back = undoState(undoTicket(before, 1), 1)!;
    expect(tileStatus(back, P, at).kind).toBe('ready');
    expect(waterAt(back, at).amount).toBe(20);
  });
});
