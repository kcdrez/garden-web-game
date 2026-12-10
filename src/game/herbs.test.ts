import { beforeEach, describe, expect, it } from 'vitest';
import { PLANTS, PLANT_IDS } from './content';
import { honeyAt, pickPauseMs, waterCostAt } from './herbs';
import { newGame, type GameState } from './state';
import { P, T0, herbal, ok, withHerbs } from './testing';
import { waterAt } from './well';
import { hiveMsFor } from './hive';
import { buyAndPlant, tileStatus } from './plots';
import { harvest } from './harvest';
import { setDownPot } from './loosePots';
import { pickHerb, plantHerb } from './pots';
import { settle } from './settle';

// Herbs are off for B (D167); these tests cover them, so turn them on.
beforeEach(withHerbs);

describe('herb help', () => {
  // Corner 6 touches plots 0, 1, 4 and 5 (the starting plot).
  const C = 6;
  const B = PLANTS.basil;
  // A crop that grows within basil's regrow time, so picking the basil pauses help for the rest.
  const crop = PLANT_IDS.map((id) => PLANTS[id]).find((d) => d.kind === 'veggie' && d.unlock === 'start' && d.growMs >= 20 * 60_000 && d.growMs <= 60 * 60_000)!;
  const withHerb = (herb: 'chives' | 'mint') => {
    const base = { ...herbal(), research: { done: ['soil2', 'herbs1', 'herbs2', 'herbs3'] as GameState['research']['done'], current: null } };
    return ok(plantHerb(ok(setDownPot(base, C, T0)), C, herb, T0));
  };

  it('speeds up the plots it touches once fully grown, and not before', () => {
    const s = ok(plantHerb(ok(setDownPot(herbal(), C, T0)), C, 'basil', T0));
    const full = T0 + B.growMs;
    // Planted next to a growing basil: normal speed until the basil is full, then faster.
    const early = ok(buyAndPlant(s, 0, crop.id, T0));
    const half = Math.min(crop.growMs, B.growMs);
    expect(tileStatus(early, 0, T0 + 1)).toMatchObject({ kind: 'growing', boosted: false });
    expect(tileStatus(early, 0, T0 + half - 1).kind).toBe('growing');
    // Planted next to a full basil: grows faster the whole way.
    const late = ok(buyAndPlant(s, P, crop.id, full));
    const fast = Math.ceil(crop.growMs / B.helps!.faster!);
    expect(tileStatus(late, P, full + fast - 1000)).toMatchObject({ kind: 'growing', boosted: true });
    expect(tileStatus(late, P, full + fast).kind).toBe('ready');
    // A plot it doesn't touch grows normally.
    const far = ok(buyAndPlant({ ...late, owned: late.owned.map((o, i) => o || i === 9) }, 9, crop.id, full));
    expect(tileStatus(far, 9, full + fast).kind).toBe('growing');
  });

  it('picking pays a little and pauses the help until it grows back (help so far is kept)', () => {
    const s = ok(plantHerb(ok(setDownPot(herbal(), C, T0)), C, 'basil', T0));
    const full = T0 + B.growMs;
    const planted = ok(buyAndPlant(s, P, crop.id, full));
    const x = Math.round(crop.growMs / 6); // grows 1.5 × x by the time we pick
    const picked = ok(pickHerb(planted, C, full + x));
    expect(picked.coins).toBe(planted.coins + B.sellPrice);
    expect(pickHerb(picked, C, full + x + 1).ok).toBe(false); // not grown back yet
    const readyAt = full + x + (crop.growMs - 1.5 * x);
    expect(tileStatus(picked, P, readyAt - 1000)).toMatchObject({ kind: 'growing', boosted: false });
    expect(tileStatus(picked, P, readyAt).kind).toBe('ready');
  });

  it('chives: planting next to them, once fully grown, takes half the water', () => {
    const s = withHerb('chives');
    const full = T0 + PLANTS.chives.growMs;
    const d = PLANTS[crop.id];
    const before = ok(buyAndPlant(s, P, crop.id, full - 1));
    expect(waterAt(s, full - 1).amount - waterAt(before, full - 1).amount).toBe(d.waterCost); // not grown yet: full price
    const after = ok(buyAndPlant(s, P, crop.id, full));
    expect(waterAt(s, full).amount - waterAt(after, full).amount).toBe(Math.ceil(d.waterCost / 2));
    expect(waterCostAt(s, 9, crop.id, full)).toBe(d.waterCost); // a plot it doesn't touch
  });

  it('mint: a flower next to it, once fully grown, gives the bees half again as much honey', () => {
    const flower = PLANT_IDS.map((id) => PLANTS[id]).find((d) => d.kind === 'flower' && d.unlock === 'start')!;
    const s0 = withHerb('mint');
    const s: GameState = { ...s0, hive: { ...newGame(T0).hive, unlocked: true, built: true } };
    const full = T0 + PLANTS.mint.growMs;
    const grown = ok(buyAndPlant(s, P, flower.id, full));
    const ready = full + flower.growMs;
    const given = ok(harvest(grown, P, ready, 'bees'));
    const done = settle(given, ready + hiveMsFor(given, flower.id));
    expect(done.honey).toBe(s.honey + Math.ceil(flower.honey! * 1.5));
    expect(honeyAt(s, 9, flower.id, full)).toBe(flower.honey); // a plot it doesn't touch
  });

  it('picking a full herb pauses its help for its regrow time (#101)', () => {
    const s = withHerb('chives');
    const herb = s.pots[C]!.herb!;
    expect(pickPauseMs(herb)).toBe(PLANTS.chives.regrowMs);
    const picked = ok(pickHerb(s, C, T0 + PLANTS.chives.growMs, 'sell')).pots[C]!.herb!;
    expect(pickPauseMs(picked)).toBe(PLANTS.chives.regrowMs);
  });
});
