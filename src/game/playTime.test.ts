import { describe, expect, it } from 'vitest';
import { newGame } from './state';
import { playedFor, saveStartedAt } from './playTime';

const MIN = 60_000;

describe('playedFor', () => {
  it('counts real time from when the save began', () => {
    const s = newGame(1_000);
    expect(saveStartedAt(s)).toBe(1_000);
    expect(playedFor(s, 1_000 + 44 * MIN + 30_000)).toBe('44m');
    expect(playedFor(s, 1_000 + (27 * 60 + 44) * MIN)).toBe('27h 44m');
  });

  it("uses the well's first batch time for a save made before startedAt", () => {
    const { startedAt: _, ...old } = newGame(5_000);
    expect(saveStartedAt(old)).toBe(5_000);
  });
});
