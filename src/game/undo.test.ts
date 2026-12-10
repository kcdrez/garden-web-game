import { describe, expect, it } from 'vitest';
import { PLANTS } from './content';
import { harvest } from './harvest';
import { buyAndPlant, tileStatus } from './plots';
import { newGame } from './state';
import { P, T0, ok, pastTutorial, rich } from './testing';
import { waterAt } from './well';
import { undoState, undoTicket } from './undo';
import { settle } from './settle';
import { hasResearched } from './research';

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

describe('planting Undo (j3, amends D16 for its window)', () => {
  const at = T0 + 1000;
  const start = { ...rich(pastTutorial(newGame(T0))), water: { amount: 50, updatedAt: T0 } };
  /** The player's changes so far, as the game counts them: each kept action adds one; Undo is one too. */
  const plantNow = (s: typeof start, changes: number) => ({ planted: ok(buyAndPlant(s, P, 'carrot', at)), ticket: undoTicket(s, changes + 1) });

  it('gives back the seed’s coins and the water, and the plot is empty again', () => {
    const { planted, ticket } = plantNow(start, 0);
    expect(planted.coins).toBe(start.coins - PLANTS.carrot.seedPrice);
    const back = undoState(ticket, 1)!;
    expect(back.coins).toBe(start.coins);
    expect(waterAt(back, at).amount).toBe(waterAt(start, at).amount);
    expect(back.plots[P]).toBeNull();
  });

  it('a seed you owned comes back as that seed', () => {
    const owned = { ...start, seeds: { ...start.seeds, carrot: 1 } };
    const { planted, ticket } = plantNow(owned, 0);
    expect(planted.seeds.carrot).toBe(0);
    expect(undoState(ticket, 1)!.seeds.carrot).toBe(1);
  });

  it('anything else the player changes ends it: another plant, a harvest, a purchase, the Undo itself', () => {
    const { ticket } = plantNow(start, 0);
    expect(undoState(ticket, 2)).toBeNull();
  });

  it('a timer finishing on its own isn’t a change: Undo still works, and what the timer did stays done', () => {
    const studying = { ...start, research: { done: [], current: { id: 'soil1' as const, startedAt: T0 - 60 * 60 * 1000 } } };
    const { ticket } = plantNow(studying, 0);
    const back = undoState(ticket, 1)!;
    expect(hasResearched(settle(back, at), 'soil1')).toBe(true);
  });
});
