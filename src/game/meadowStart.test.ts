import { describe, expect, it } from 'vitest';
import { MEADOW_START, PLAY_PACE, TUTORIAL } from './content';
import { friendsUnlocked } from './friends';
import { motherGiftStatus } from './mothers';
import { meadowStart } from './meadowStart';
import { pairBlock, pairPartners } from './pairing';
import { almanacOpen } from './research';
import { tutorialDone } from './tutorial';
import { motherVoice, voiceText } from './voice';
import { waterAt } from './well';
import { motherStatesAt } from './wellMothers';
import { seq, T0 } from './testing';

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
    expect(s.clearing).toBeNull();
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
