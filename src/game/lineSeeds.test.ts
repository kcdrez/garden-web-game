import { describe, expect, it } from 'vitest';
import { LINE_SEEDS, PLANTS } from './content';
import { shiftColour } from './colour';
import { letItStay } from './friends';
import { harvest } from './harvest';
import { lineGrowMs, lineSellPrice } from './lineBonus';
import { keptShare, linesWithSeeds, plantLineSeed, seedsFromTap, seedTake, takeLineSeeds } from './lineSeeds';
import { collectMotherGift } from './mothers';
import { removePlant, tileStatus } from './plots';
import type { GameState } from './state';
import { GIFT_MS, P, PACE, T0, ok, seq, withMothers } from './testing';

const PUMPKIN = { hue: 28, saturation: 70, brightness: 60 };
/** One drinking pumpkin mother (`personality`) with a ripe gift at RIPE, lots of water, plot P free. */
const RIPE = T0 + GIFT_MS;
function garden(personality: 'eager' | 'generous' = 'eager', seeds?: number): GameState {
  const s = withMothers(1, () => ({ name: 'Pip', plant: 'pumpkin', personality, colour: PUMPKIN, ...(seeds === undefined ? {} : { seeds }) }));
  return { ...s, water: { amount: 150, updatedAt: RIPE } };
}
/** `rng` for a line seed's colour: 0.5 everywhere is no shift. */
const still = seq(0.5);

describe('the tap: her gift or seeds of her line', () => {
  it('fills her pouch with 3 seeds and starts her next gift, giving no gift', () => {
    const s = garden();
    const after = ok(takeLineSeeds(s, 0, RIPE, PACE, seq(0.3)));
    expect(after.mothers![0].seeds).toBe(LINE_SEEDS.perTap);
    expect(after.mothers![0].gift).toEqual({ startedAt: RIPE, ms: GIFT_MS, roll: 0.3 });
    expect([after.coins, after.honey, after.notes]).toEqual([s.coins, s.honey, s.notes]);
    expect(collectMotherGift(after, 0, RIPE, PACE).ok).toBe(false);
  });

  it('is refused while her gift ripens', () => {
    expect(takeLineSeeds(garden(), 0, RIPE - 1, PACE)).toEqual({ ok: false, error: 'This gift is still ripening.' });
    expect(takeLineSeeds(garden(), 1, RIPE, PACE)).toEqual({ ok: false, error: 'No one there.' });
  });

  it('takes only what fits in a nearly full pouch, and nothing (gift kept) in a full one', () => {
    expect(seedsFromTap(garden('eager', 4).mothers![0])).toBe(1);
    expect(ok(takeLineSeeds(garden('eager', 4), 0, RIPE, PACE)).mothers![0].seeds).toBe(LINE_SEEDS.pouch);
    const full = garden('eager', LINE_SEEDS.pouch);
    expect(seedsFromTap(full.mothers![0])).toBe(0);
    expect(seedTake(full, full.mothers![0], RIPE)).toEqual({ seeds: 0, kept: null });
    expect(takeLineSeeds(full, 0, RIPE, PACE)).toEqual({ ok: false, error: "Pip's pouch is full." });
    expect(collectMotherGift(full, 0, RIPE, PACE).ok).toBe(true);
  });

  it('a full take keeps none of the gift; nothing to take while it ripens', () => {
    const s = garden();
    expect(seedTake(s, s.mothers![0], RIPE)).toEqual({ seeds: 3, kept: null });
    expect(seedTake(s, s.mothers![0], RIPE - 1)).toBeNull();
  });

  it('lists only lines with seeds', () => {
    expect(linesWithSeeds(garden())).toEqual([]);
    expect(linesWithSeeds(garden('eager', 2))).toEqual([0]);
  });
});

describe('a take that doesn’t fit the pouch splits the gift (D79)', () => {
  it('each seed costs a third: 192 🪙 with 1 free slot keeps 128, with 2 keeps 64', () => {
    expect(keptShare(192, 1)).toBe(128);
    expect(keptShare(192, 2)).toBe(64);
  });

  it('the kept share rounds up: 16 🍯 with 1 free slot keeps 11, with 2 keeps 6', () => {
    expect(keptShare(16, 1)).toBe(11);
    expect(keptShare(16, 2)).toBe(6);
  });

  it('odd sizes round up and never fall below 1', () => {
    expect(keptShare(7, 1)).toBe(5);
    expect(keptShare(5, 2)).toBe(2);
    expect(keptShare(1, 2)).toBe(1);
    expect(keptShare(1, 1)).toBe(1);
  });

  it('a full take or no take keeps nothing', () => {
    expect(keptShare(192, LINE_SEEDS.perTap)).toBe(0);
    expect(keptShare(192, 0)).toBe(0);
  });

  it('with 1 free slot: 1 seed to the pouch, 128 of her 192 🪙 to you, and her next gift starts', () => {
    const s = garden('eager', 4);
    expect(seedTake(s, s.mothers![0], RIPE)).toEqual({ seeds: 1, kept: { currency: 'coins', amount: 128 } });
    const after = ok(takeLineSeeds(s, 0, RIPE, PACE, seq(0.3)));
    expect(after.mothers![0].seeds).toBe(LINE_SEEDS.pouch);
    expect(after.coins).toBe(s.coins + 128);
    expect([after.honey, after.notes]).toEqual([s.honey, s.notes]);
    expect(after.mothers![0].gift).toEqual({ startedAt: RIPE, ms: GIFT_MS, roll: 0.3 });
  });

  it('with 2 free slots: 2 seeds and 64 🪙', () => {
    const s = garden('eager', 3);
    const after = ok(takeLineSeeds(s, 0, RIPE, PACE));
    expect([after.mothers![0].seeds, after.coins]).toEqual([LINE_SEEDS.pouch, s.coins + 64]);
  });
});

describe('planting a line seed', () => {
  it('uses one seed and the kind\'s water; the crop carries her personality and colour', () => {
    const s = garden('generous', 2);
    const after = ok(plantLineSeed(s, P, 0, RIPE, still));
    expect(after.mothers![0].seeds).toBe(1);
    expect(after.water.amount).toBe(150 - PLANTS.pumpkin.waterCost);
    expect(after.seeds.pumpkin).toBe(s.seeds.pumpkin);
    expect(after.plots[P]).toEqual({ plant: 'pumpkin', plantedAt: RIPE, colour: PUMPKIN, line: { mother: 0, personality: 'generous' } });
  });

  it('is refused with an empty pouch, and follows the plot and water rules', () => {
    expect(plantLineSeed(garden(), P, 0, RIPE)).toEqual({ ok: false, error: "No seeds of Pip's left." });
    expect(plantLineSeed(garden('eager', 1), P + 1, 0, RIPE).ok).toBe(false);
    const dry = { ...garden('eager', 1), water: { amount: 0, updatedAt: RIPE } };
    expect(plantLineSeed(dry, P, 0, RIPE).ok).toBe(false);
  });

  it('dug up before it\'s ready, the seed goes back to her pouch (a plain seed if it\'s full)', () => {
    const planted = ok(plantLineSeed(garden('eager', 1), P, 0, RIPE, still));
    expect(ok(removePlant({ ...planted, coins: 100 }, P, RIPE + 1)).mothers![0].seeds).toBe(1);
    const full = { ...planted, coins: 100, mothers: [{ ...planted.mothers![0], seeds: LINE_SEEDS.pouch }] };
    const back = ok(removePlant(full, P, RIPE + 1));
    expect([back.mothers![0].seeds, back.seeds.pumpkin]).toEqual([LINE_SEEDS.pouch, full.seeds.pumpkin + 1]);
  });

  it('a line crop asked to stay keeps her personality', () => {
    const planted = ok(plantLineSeed({ ...garden('generous', 1), research: { done: ['soil1'], current: null } }, P, 0, RIPE, still));
    const ready = RIPE + lineGrowMs('pumpkin', 'generous');
    // personality draw 0 would be Eager: her line wins.
    expect(ok(letItStay(planted, P, ready, PACE, seq(0, 0, 0))).plots[P]!.friend!.personality).toBe('generous');
  });
});

describe('her personality on her line\'s crops', () => {
  it('Eager: grows in ×0.85 the time', () => {
    const planted = ok(plantLineSeed(garden('eager', 1), P, 0, RIPE, still));
    const growMs = Math.round(PLANTS.pumpkin.growMs * 0.85);
    expect(lineGrowMs('pumpkin', 'eager')).toBe(growMs);
    expect(tileStatus(planted, P, RIPE + growMs - 1).kind).toBe('growing');
    expect(tileStatus(planted, P, RIPE + growMs).kind).toBe('ready');
  });

  it('Generous: sells for ×1.15, rounded', () => {
    const planted = ok(plantLineSeed(garden('generous', 1), P, 0, RIPE, still));
    const at = RIPE + PLANTS.pumpkin.growMs;
    expect(lineSellPrice('pumpkin', 'generous')).toBe(Math.round(PLANTS.pumpkin.sellPrice * 1.15));
    expect(ok(harvest(planted, P, at)).coins).toBe(planted.coins + lineSellPrice('pumpkin', 'generous'));
  });

  it('a plain crop has no bonus', () => {
    expect(lineGrowMs('pumpkin')).toBe(PLANTS.pumpkin.growMs);
    expect(lineSellPrice('pumpkin')).toBe(PLANTS.pumpkin.sellPrice);
  });
});

describe('a line seed\'s colour', () => {
  it('shifts each part by up to its step, hue wrapping round the wheel', () => {
    expect(shiftColour({ hue: 358, saturation: 70, brightness: 60 }, seq(0.999, 0.999, 0.999))).toEqual({ hue: 2, saturation: 73, brightness: 63 });
    expect(shiftColour({ hue: 2, saturation: 70, brightness: 60 }, seq(0, 0, 0))).toEqual({ hue: 358, saturation: 67, brightness: 57 });
  });

  it('stays inside the bounds', () => {
    const [low] = LINE_SEEDS.bounds.brightness;
    expect(shiftColour({ hue: 0, saturation: 1, brightness: low }, seq(0)).brightness).toBe(low);
    expect(shiftColour({ hue: 0, saturation: 1, brightness: low }, seq(0)).saturation).toBe(0);
  });
});
