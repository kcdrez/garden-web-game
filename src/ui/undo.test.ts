import { describe, expect, it } from 'vitest';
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
});
