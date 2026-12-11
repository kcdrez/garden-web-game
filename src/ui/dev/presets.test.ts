import { describe, expect, it } from 'vitest';
import { spotAt } from '../../game/nursery';
import { BPLUS_PACE, LINE_SEEDS, type BPlusPace } from '../../game/content';
import { friendStage } from '../../game/friends';
import { motherGiftStatus } from '../../game/mothers';
import { migrateSave } from '../../game/migrate';
import { tileStatus } from '../../game/plots';
import { hasResearched } from '../../game/research';
import { settle } from '../../game/settle';
import type { GameState } from '../../game/state';
import { tutorialDone } from '../../game/tutorial';
import { waterAt } from '../../game/well';
import { motherStatesAt } from '../../game/wellMothers';
import { pouchOf, seedTake } from '../../game/lineSeeds';
import { pairBlock } from '../../game/pairing';
import { canGoToSeed } from '../../game/seeding';
import { GARDEN } from '../../game/content';
import { buildPreset, PRESETS, type PresetId } from './presets';

const NOW = 1_800_000_000_000;
/** Every B+ timer at design time (the slowest dev pace). */
const SLOW: BPlusPace = { friendStages: 1, gifts: 1, pairing: 1, motherUpkeep: 1 };
const seeded = () => {
  let x = 0.37;
  return () => (x = (x * 9301 + 0.49297) % 1);
};
const build = (id: PresetId, pace: BPlusPace = BPLUS_PACE): GameState =>
  buildPreset(PRESETS.find((p) => p.id === id)!, NOW, pace, seeded());
const friends = (s: GameState) => s.plots.filter((p) => p?.friend);
const ready = (s: GameState) => s.plots.filter((_, i) => tileStatus(s, i, NOW).kind === 'ready');

describe('dev presets (D87): played with the real rules, ending now', () => {
  for (const pace of [BPLUS_PACE, SLOW]) {
    for (const { id } of PRESETS) {
      it(`${id} at friend stages ÷${pace.friendStages}: settled at now, and loads as a save`, () => {
        const s = build(id, pace);
        expect(settle(s, NOW)).toBe(s);
        expect(migrateSave(JSON.parse(JSON.stringify(s)))).toEqual(s);
      });
    }
  }

  it('After tutorial: the first pumpkin in, its gift given, two plots, about 100 🪙 and half a well', () => {
    const s = build('afterTutorial');
    expect(tutorialDone(s)).toBe(true);
    expect(s.seeds.sunflower).toBe(1);
    expect(s.owned.filter(Boolean)).toHaveLength(2);
    expect(s.coins).toBeGreaterThanOrEqual(90);
    expect(waterAt(s, NOW).amount).toBeGreaterThanOrEqual(80);
  });

  it("First honey made: the Hive built, honey made, no research yet, a ready sunflower that can't go to seed yet (D160)", () => {
    const s = build('firstHoney');
    expect([s.hive.built, s.hive.madeHoney]).toEqual([true, true]);
    expect(s.research.done).toEqual([]);
    expect(s.honey).toBeGreaterThan(0);
    expect(ready(s).map((p) => p!.plant)).toEqual(['sunflower']);
    expect(canGoToSeed(s, GARDEN.startPlot, NOW)).toBe(false);
  });

  it('Soil 2: going to seed: Soil 2 learned, a ready sunflower that can go to seed', () => {
    const s = build('goingToSeed');
    expect(hasResearched(s, 'soil2')).toBe(true);
    expect(ready(s).map((p) => p!.plant)).toEqual(['sunflower']);
    expect(canGoToSeed(s, GARDEN.startPlot, NOW)).toBe(true);
  });

  it('Hive + Almanac: the Hive built with a flower brewing, Soil 1 done, Let it stay on a ready radish, honey and notes', () => {
    const s = build('hiveAlmanac');
    expect(s.hive.built).toBe(true);
    expect(s.hive.queue).toEqual(['sunflower']);
    expect(hasResearched(s, 'soil1')).toBe(true);
    expect(ready(s).map((p) => p!.plant)).toEqual(['radish']);
    expect(s.honey).toBeGreaterThan(0);
    expect(s.notes).toBeGreaterThan(0);
  });

  it('Kept friend: one named friend, Grown (a stage short of rooting), and a ready crop', () => {
    const s = build('keptFriend');
    const [plot] = friends(s);
    expect(friends(s)).toHaveLength(1);
    expect(plot!.friend!.name).not.toBe('');
    expect(friendStage(plot!, plot!.friend!, NOW).kind).toBe('grown');
    expect(ready(s).some((p) => !p!.friend)).toBe(true);
  });

  it('First rooted: one rooted plant, no friend left on the bed, their gift on the way', () => {
    const s = build('firstRooted');
    expect(s.mothers).toHaveLength(1);
    expect(friends(s)).toHaveLength(0);
    expect(motherGiftStatus(s, s.mothers![0], NOW).kind).toBe('ripening');
  });

  for (const pace of [BPLUS_PACE, SLOW]) {
    it(`Meadow (mixed) at ÷${pace.gifts}: awake, napping and resting, one ripe gift on a pouch at 4 of 5 (split take)`, () => {
      const s = build('meadowMixed', pace);
      expect(new Set(motherStatesAt(s, NOW))).toEqual(new Set(['drinking', 'napping', 'resting']));
      const ripe = s.mothers!.filter((m) => motherGiftStatus(s, m, NOW).kind === 'ripe');
      expect(ripe).toHaveLength(1);
      expect(pouchOf(ripe[0])).toBe(LINE_SEEDS.pouch - 1);
      expect(seedTake(s, ripe[0], NOW)!.kept).not.toBeNull();
    });

    it(`Ready to pair at ÷${pace.gifts}: 5 awake (3 radishes, 2 pumpkins, both personalities on each), one ripe radish gift, the clearing empty, two free plots`, () => {
      const s = build('readyToPair', pace);
      const mothers = s.mothers!;
      expect(motherStatesAt(s, NOW)).toEqual(Array(5).fill('drinking'));
      expect(mothers.map((m) => m.plant)).toEqual(['radish', 'pumpkin', 'radish', 'pumpkin', 'radish']);
      for (const kind of ['radish', 'pumpkin']) {
        expect(new Set(mothers.filter((m) => m.plant === kind).map((m) => m.personality))).toEqual(new Set(['eager', 'generous']));
      }
      const ripe = mothers.filter((m) => motherGiftStatus(s, m, NOW).kind === 'ripe');
      expect(ripe.map((m) => m.plant)).toEqual(['radish']);
      expect([mothers[0].colour!.hue, mothers[1].colour!.hue]).toEqual([330, 48]);
      expect([spotAt(s, 0).clearing, s.seedlings]).toEqual([null, []]);
      expect(s.owned.filter((o, i) => o && !s.plots[i])).toHaveLength(2);
      expect(pairBlock(s, 0, NOW)).toBeNull();
    });

    it(`Seedling hatched at ÷${pace.gifts}: the pink radish and the yellow pumpkin's hybrid open in the clearing, not yet seen`, () => {
      const s = build('seedlingHatched', pace);
      expect(spotAt(s, 0).clearing).toMatchObject({ stage: 'hatched', seedling: { plant: 'hybrid', parents: [0, 1] } });
      expect(spotAt(s, 0).clearing).not.toHaveProperty('seen');
      expect(s.mothers!.some((m) => m.pairing)).toBe(false);
    });
  }
});
