import { describe, expect, it } from 'vitest';
import { MEADOW_START, PLANTS } from '../../game/content';
import { newGame } from '../../game/state';
import { notesValue } from '../../game/harvest';
import { setDownPot } from '../../game/loosePots';
import { herbal, ok, T0 } from '../../game/testing';
import { plainText } from '../common/links';
import { formatDuration } from '../format';
import { seedRecipe, spokenDuration } from './recipe';

describe('seed card (B)', () => {
  const s = newGame(T0);
  /** Keeping is open (a Soil level learned), so a keepable kind's keep note shows (D103). */
  const keepingOpen = { ...s, research: { ...s.research, done: ['soil1' as const] } };

  it('every cost has a minus; gains do not', () => {
    const r = seedRecipe({ ...s, water: { ...s.water, amount: 100 } } as typeof s, PLANTS.radish, T0);
    const own = s.seeds.radish > 0;
    expect(r.plant.stickers.every((st) => st.lead?.startsWith('−'))).toBe(true);
    expect(r.get.stickers.every((st) => st.lead === undefined)).toBe(true);
    expect(r.sentence).toMatch(own ? /uses 1 of your radish seeds/ : /costs 1 Coin and/);
  });

  it('a seed you own reads `−1 🫜 seed`: number, kind icon, noun (D122); spoken words unchanged', () => {
    const r = seedRecipe({ ...s, seeds: { ...s.seeds, radish: 2 } }, PLANTS.radish, T0);
    expect(r.plant.stickers[0]).toEqual({ kind: 'own', icon: PLANTS.radish.emoji, lead: '−1', text: 'seed' });
    expect(r.sentence).toMatch(/Plant: uses 1 of your radish seeds and /);
  });

  it('a fruit shows its drink and pick as "Regrow −5 💧 → 🪙 47 in 15m" (S1), not free', () => {
    const r = seedRecipe(s, PLANTS.strawberry, T0);
    expect(r.get.when).toBe('in 15m');
    expect(r.again).toEqual({
      stickers: [{ kind: 'cost', icon: '💧', lead: '−5' }, { kind: 'get', icon: '🪙', text: '47' }],
      when: 'in 15m',
      note: 'Plant once, pick again and again',
    });
    expect(r.sentence).toMatch(/ Plant once, pick again and again\. Regrow, after each pick: give it 5 Water to get 47 Coins in 15 minutes\./);
    expect(r.sentence).not.toMatch(/no extra cost/);
  });

  it('an herb still says its repicks are free, with no Regrow row', () => {
    const r = seedRecipe(s, PLANTS.basil, T0);
    expect(r.get.when).toMatch(/then every .+, free$/);
    expect(r.again).toBeUndefined();
  });

  it('a short seed keeps its full card, with a dashed coin chip and a need line per shortfall (D36)', () => {
    const broke = { ...s, coins: 0, water: { amount: 0, updatedAt: T0 } };
    const r = seedRecipe(broke, PLANTS.carrot, T0);
    expect(r.plant.stickers.map((st) => st.kind)).toEqual(['short', 'short']);
    expect(r.get.stickers.length).toBeGreaterThan(0);
    expect(r.needs).toHaveLength(2);
    expect(plainText(r.needs[0])).toBe(`Need ${PLANTS.carrot.seedPrice} more 🪙`);
    expect(plainText(r.needs[1])).toMatch(/^Need \d+ more 💧 · Next \+\d+ in /);
    expect(r.sentence).toMatch(/ Short: need \d+ more Coins?\. Short: need \d+ more Water; the Well is filling\.$/);
  });

  it('once notes are open (Soil 1), the Get row shows 📖 after the honey (#119)', () => {
    const studied = { ...s, research: { done: ['soil1' as const], current: null } };
    const radish = seedRecipe(studied, PLANTS.radish, T0);
    const notes = notesValue('radish');
    expect(radish.get.stickers.at(-1)).toEqual({ kind: 'get', icon: '📖', text: `${notes}` });
    expect(radish.sentence).toMatch(new RegExp(`Get ${PLANTS.radish.sellPrice} Coins? or ${notes} Notes? in `));
    const flower = seedRecipe(studied, PLANTS.sunflower, T0);
    expect(flower.get.stickers.map((st) => st.icon)).toEqual(['🪙', '🍯', '📖']);
    expect(flower.sentence).toMatch(/Get 6 Coins or 2 Honey or 1 Note in /);
  });

  it('a fresh game shows no 📖 on the Get row', () => {
    expect(seedRecipe(s, PLANTS.radish, T0).get.stickers.map((st) => st.icon)).toEqual(['🪙']);
    expect(seedRecipe(s, PLANTS.sunflower, T0).sentence).toMatch(/Get 6 Coins or 2 Honey in /);
  });

  it('a seed you can plant has no need lines', () => {
    expect(seedRecipe(s, PLANTS.radish, T0).needs).toEqual([]);
  });

  it('a line seed is never short on coins', () => {
    const r = seedRecipe({ ...s, coins: 0 }, PLANTS.pumpkin, T0, { name: 'Pip', personality: 'eager' });
    expect(r.needs.some((n) => plainText(n).includes('🪙'))).toBe(false);
  });

  it('a pair\'s seedling (test 2): Plant reads `−1 🫚 seedling` (its kind\'s icon, D122), never short on coins', () => {
    const r = seedRecipe({ ...s, coins: 0 }, PLANTS.hybrid, T0, { name: 'Pip and Moss', personality: 'eager', seedling: true });
    expect(r.plant.stickers[0]).toEqual({ kind: 'own', icon: '🫚', lead: '−1', text: 'seedling' });
    expect(r.sentence).toMatch(/^Pip and Moss's hybrid\. Plant: uses Pip and Moss's seedling and /);
    expect(r.needs.some((n) => plainText(n).includes('🪙'))).toBe(false);
  });

  it('a Meadow-start seedling says the grow time it will be planted with, its bonus counted (Generous: no time bonus)', () => {
    const line = { name: 'Pip and Moss', personality: 'generous' as const, seedling: true as const, baseGrowMs: MEADOW_START.childGrowMs };
    expect(seedRecipe(s, PLANTS.hybrid, T0, line).get.when).toBe(`in ${formatDuration(MEADOW_START.childGrowMs)}`);
  });

  it('an herb: Plant is the seed and the water only; no empty pot is a need line (D49)', () => {
    const waiting = herbal();
    const r = seedRecipe(waiting, PLANTS.basil, T0);
    expect(r.plant.stickers.map((st) => st.icon)).toEqual(['🪙', '💧']);
    expect(r.sentence).not.toMatch(/pot that costs/);
    expect(r.needs.map(plainText)).toEqual(['Need an empty 🪴 pot · Place one']);
    expect(r.needs[0].link).toEqual({ to: 'placePot' });
    expect(r.sentence).toMatch(/ Short: need an empty pot; set the waiting one on an empty corner\. From Herbs 1 in the Almanac\.$/);

    const none = seedRecipe({ ...waiting, loosePots: 0 }, PLANTS.basil, T0);
    expect(none.needs.map(plainText)).toEqual(['Need an empty 🪴 pot · Place one']);
    expect(none.sentence).toMatch(/the builder can make one on an empty corner\. From Herbs 1 in the Almanac\.$/);

    expect(seedRecipe(ok(setDownPot(waiting, 6, T0)), PLANTS.basil, T0).needs).toEqual([]);
  });

  it('speaks durations in full', () => {
    expect(spokenDuration(10_000)).toBe('10 seconds');
    expect(spokenDuration(3_600_000)).toBe('1 hour');
    expect(spokenDuration(90 * 60_000)).toBe('1 hour 30 minutes');
  });

  it('a line seed: her seed on Plant, the number plain, her perk note in the seedling\'s shape (phase-3 words 2e)', () => {
    const generous = seedRecipe(keepingOpen, PLANTS.pumpkin, T0, { name: 'Pip', personality: 'generous' });
    expect(generous.plant.stickers[0]).toEqual({ kind: 'own', icon: '🎃', lead: '−1', text: 'seed' });
    expect(generous.get.stickers[0].text).toBe(`${Math.round(PLANTS.pumpkin.sellPrice * 1.15)}`);
    expect(generous.get.when).toBe('in 5m');
    expect(generous.perkNote).toBe('Generous, like Pip: sells for 15% more 🪙');
    expect(generous.sentence).toMatch(/^Pip's pumpkin\. Plant: uses 1 of Pip's seeds and .+ Generous, like Pip: sells for 15% more Coins\. Can be kept when it's ready\.$/);

    const eager = seedRecipe(keepingOpen, PLANTS.pumpkin, T0, { name: 'Pip', personality: 'eager' });
    expect(eager.get.when).toBe('in 4m 15s');
    expect(eager.perkNote).toBe('Eager, like Pip: grows in 15% less time');
    expect(eager.sentence).toMatch(/in 4 minutes 15 seconds\. Eager, like Pip: grows in 15% less time\. Can be kept when it's ready\.$/);
  });

  it('a seedling (D155 item 2): the number plain, its perk note, and Coins (not 🪙) in the sentence', () => {
    const generous = seedRecipe(keepingOpen, PLANTS.hybrid, T0, { name: 'Pip and Moss', personality: 'generous', seedling: true });
    expect(generous.get.stickers[0].text).toBe(`${Math.round(PLANTS.hybrid.sellPrice * 1.15)}`);
    expect(generous.perkNote).toBe('Generous: sells for 15% more 🪙');
    expect(generous.sentence).toContain('. Generous: sells for 15% more Coins.');
    expect(generous.sentence).not.toContain('more 🪙');
    const eager = seedRecipe(keepingOpen, PLANTS.hybrid, T0, { name: 'Pip and Moss', personality: 'eager', seedling: true });
    expect(eager.perkNote).toBe('Eager: grows in 15% less time');
    expect(seedRecipe(keepingOpen, PLANTS.radish, T0).perkNote).toBeUndefined();
  });

  it('a kind birds brought says where it came from (D164), as a link; a priced seed says nothing', () => {
    const learned = { ...keepingOpen, relatives: ['lavender'], seedsSeen: [...keepingOpen.seedsSeen, 'sunflower', 'lavender'] } as typeof keepingOpen;
    const lavender = seedRecipe(learned, PLANTS.lavender, T0);
    expect(lavender.source).toEqual({ before: '🐦 Birds brought it from your ', link: { to: 'seed', plant: 'sunflower' } });
    expect(lavender.sentence).toContain(' Birds brought it from your sunflower.');
    expect(seedRecipe(learned, PLANTS.radish, T0).source).toBeUndefined();
  });

  it('a kind that can be kept ends its card with the keep note; others have none (#137)', () => {
    const radish = seedRecipe(keepingOpen, PLANTS.radish, T0);
    expect(radish.keepNote).toBe("Can be kept when it's ready");
    expect(radish.sentence).toMatch(/ Can be kept when it's ready\.$/);
    const carrot = seedRecipe(keepingOpen, PLANTS.carrot, T0);
    expect(carrot.keepNote).toBeUndefined();
    expect(carrot.sentence).not.toMatch(/kept/);
  });

  it('before keeping opens, no keep note (D103), but which levels open it (j1); a kind that can’t be kept says nothing', () => {
    const radish = seedRecipe(s, PLANTS.radish, T0);
    expect(radish.keepNote).toBeUndefined();
    expect(radish.keepLocked).toBe(true);
    expect(radish.sentence).toMatch(/ Can be kept once you learn Soil 1 or Water 1\.$/);
    const carrot = seedRecipe(s, PLANTS.carrot, T0);
    expect(carrot.keepLocked).toBeUndefined();
    expect(carrot.sentence).not.toMatch(/kept/);
    expect(seedRecipe(keepingOpen, PLANTS.radish, T0).keepLocked).toBeUndefined();
  });
});
