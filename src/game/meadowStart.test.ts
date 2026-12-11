import { describe, expect, it } from 'vitest';
import { spotAt } from './nursery';
import { MEADOW_START, PLAY_PACE, TUTORIAL } from './content';
import { friendsUnlocked, letItStay } from './friends';
import { graduate, motherGiftStatus } from './mothers';
import { meadowStart } from './meadowStart';
import { nearestStarter } from './lineage';
import { pairBlock, pairPartners, startPairing } from './pairing';
import { plantSeedling, takeSeedling } from './seedlings';
import { restMother } from './restSwitch';
import type { GameState } from './state';
import { almanacOpen } from './research';
import { tutorialDone } from './tutorial';
import { motherVoice, voiceText } from './voice';
import { waterAt } from './well';
import { motherStatesAt } from './wellMothers';
import { ok, seq, T0 } from './testing';

const s = meadowStart(T0, PLAY_PACE, seq(0.3, 0.7));

describe('the Meadow start', () => {
  it('four rooted friends, named, both kinds and both personalities, all awake', () => {
    expect(s.mothers!.map((m) => `${m.name} ${m.plant} ${m.personality}`)).toEqual([
      'Bramble pumpkin generous', 'Biscuit pumpkin eager', 'Moss pumpkin generous', 'Pip radish eager',
    ]);
    expect(motherStatesAt(s, T0)).toEqual(['drinking', 'drinking', 'drinking', 'drinking']);
    expect(s.mothers!.every((m) => m.colour)).toBe(true);
  });

  it('the pumpkins start red, yellow and blue, so blends can mix toward any of them', () => {
    expect(s.mothers!.slice(0, 3).map((m) => m.colour!.hue)).toEqual([2, 55, 225]);
  });

  it('anyone can pair with anyone straight away, and the clearing is empty', () => {
    expect(spotAt(s, 0).clearing).toBeNull();
    expect(pairBlock(s, 0, T0)).toBeNull();
    expect(pairPartners(s, 0, T0)).toEqual([1, 2, 3]);
  });

  it('each says their roots line, new to the player', () => {
    const lines = s.mothers!.map((m) => motherVoice(m, 'drinking'));
    expect(lines.every((l) => l.moment === 'roots' && l.at === T0)).toBe(true);
    expect(s.mothers!.every((m) => m.heard === undefined)).toBe(true);
    expect(voiceText('roots', 'eager', 'Pip')).toBe('Look at all this space! Roots, go!');
  });

  it('one gift is ripe now; the others ripen in turn over one gift\'s time', () => {
    const ripe = s.mothers!.map((m) => motherGiftStatus(s, m, T0).kind);
    expect(ripe).toEqual(['ripe', 'ripening', 'ripening', 'ripening']);
    const ends = s.mothers!.map((m) => m.gift.startedAt + m.gift.ms);
    expect(ends).toEqual([...ends].sort((a, b) => a - b));
  });

  it('past the tutorial, two beds, the start\'s coins, a full well; keeping open; the Hive and the Almanac still locked', () => {
    expect(tutorialDone(s)).toBe(true);
    expect(s.seeds[TUTORIAL.gift.seed]).toBe(1);
    expect(s.owned.filter(Boolean)).toHaveLength(MEADOW_START.plots);
    expect(s.coins).toBe(MEADOW_START.coins);
    const water = waterAt(s, T0);
    expect(water.amount).toBe(water.capacity);
    expect(friendsUnlocked(s)).toBe(true);
    expect(s.hive.built).toBe(false);
    expect(almanacOpen(s)).toBe(false);
  });

  it('starts the playtest timer now, with no pairings yet', () => {
    expect(s.startedAt).toBe(T0);
    expect(s.pairings).toBeUndefined();
  });
});

describe('the Looks slice\'s pace in the Meadow start (D183 items 1–2)', () => {
  const pace = { ...PLAY_PACE, ...MEADOW_START.pace };
  const RULES = { ladder: MEADOW_START.pairingLadderMs, spots: MEADOW_START.nurserySpots };
  const start = meadowStart(T0, pace, seq(0.3, 0.7));
  const bed = start.owned.findIndex((o, i) => o && !start.plots[i]);

  /** Pair `a` and `b` at `at`, take their seedling, plant it, keep it once grown and move it to the Meadow. */
  function raise(s: GameState, a: number, b: number, at: number): { s: GameState; at: number } {
    const paired = ok(startPairing(s, a, b, at, pace, seq(0.2), RULES));
    const spot = paired.nursery.findIndex((n) => n.clearing?.stage === 'pairing');
    const clearing = spotAt(paired, spot).clearing!;
    const opened = clearing.stage === 'pairing' ? clearing.startedAt + clearing.ms : at;
    const planted = ok(plantSeedling(ok(takeSeedling(paired, opened, spot)), bed, 0, opened, MEADOW_START.childGrowMs));
    const grown = opened + MEADOW_START.childGrowMs;
    const kept = ok(letItStay(planted, bed, grown, pace, seq(0.5)));
    return { s: ok(graduate(kept, bed, grown, pace)), at: grown };
  }

  it('a kept child moves to the Meadow at once, with their colour, pattern and parents, and can pair the same session', () => {
    const { s, at } = raise(start, 1, 2, T0);
    const child = s.mothers![4];
    expect(child.parents).toEqual([1, 2]);
    expect(child.pattern).toEqual(start.mothers![1].pattern); // seq(0.2): Biscuit's plum spots
    expect(pairBlock(s, 4, at, RULES)).toBeNull();
  });

  it('a third generation in well under 30 minutes, with everyone awake (no one naps for water)', () => {
    let run = raise(start, 1, 2, T0); // 4: generation 2
    run = raise(run.s, 4, 0, run.at); // 5: generation 3
    run = raise(run.s, 5, 2, run.at); // 6
    expect(run.at - T0).toBeLessThan(30 * 60_000);
    expect(nearestStarter(run.s.mothers!, 5)).toEqual({ index: 0, generations: 1 });
    expect(nearestStarter(run.s.mothers!, 6)).toEqual({ index: 2, generations: 1 });
    expect(run.s.mothers).toHaveLength(7);
    expect(motherStatesAt(run.s, run.at).every((st) => st === 'drinking')).toBe(true);
  });

  it('resting by choice still works', () => {
    const rested = ok(restMother(start, 0, T0));
    expect(motherStatesAt(rested, T0)[0]).toBe('resting');
  });
});
