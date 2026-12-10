// B+ line seeds (plan 2026-12-09, step 6; KC 2026-12-10): when a mother's gift is ripe, the
// player takes her gift OR seeds of her line, a choice, never a roll. Either way her next gift
// starts. Her line's seeds wait in her pouch; one planted carries her personality (its bonus
// applies, see lineBonus.ts) and her colour, shifted a little. The tap is the only source in test 1.
// Pure rules: `now`, the B+ `pace` and the `rng` come in as arguments.

import { LINE_SEEDS, type BPlusPace } from './content';
import { rollColour, shiftColour, type Rng } from './colour';
import type { Plot } from './growth';
import { newGift, type GiftContents } from './gifts';
import { motherGiftStatus, nextMotherGift, type Mother } from './mothers';
import { sow } from './plots';
import type { GameState, Result } from './state';
import { settle } from './settle';

/** Her line's seeds in your pouch. */
export const pouchOf = (m: Mother): number => m.seeds ?? 0;

/** Seeds a tap on her ripe gift would add now: LINE_SEEDS.perTap, or only what fits in her pouch. */
export const seedsFromTap = (m: Mother): number => Math.max(0, Math.min(LINE_SEEDS.perTap, LINE_SEEDS.pouch - pouchOf(m)));

/** Mothers whose line has seeds in your pouch (indexes in the mother garden), oldest first. */
export const linesWithSeeds = (s: GameState): number[] =>
  (s.mothers ?? []).flatMap((m, i) => (pouchOf(m) > 0 ? [i] : []));

/** A copy of the mothers with `index`'s pouch at `seeds`. */
function withPouch(s: GameState, index: number, seeds: number): GameState {
  const mothers = s.mothers!.slice();
  mothers[index] = { ...mothers[index], seeds };
  return { ...s, mothers };
}

/**
 * The share of her gift kept with a partial take (D79): each seed costs a third of the gift, so the
 * seeds that didn't fit leave their share in it. Rounds up, never below 1 (rounding never takes from
 * the player); 0 for a full take or none.
 */
export function keptShare(amount: number, seeds: number): number {
  const missing = LINE_SEEDS.perTap - seeds;
  if (seeds === 0 || missing <= 0) return 0;
  return Math.max(1, Math.ceil((amount * missing) / LINE_SEEDS.perTap));
}

/** What a tap on her ripe gift takes now: the seeds that fit, and the rest of the gift (or null). */
export type SeedTake = { seeds: number; kept: GiftContents | null };

/** Her seed take as of `now` (D79), or null while her gift ripens. */
export function seedTake(s: GameState, mother: Mother, now: number): SeedTake | null {
  const gift = motherGiftStatus(s, mother, now);
  if (gift.kind !== 'ripe') return null;
  const seeds = seedsFromTap(mother);
  const amount = keptShare(gift.amount, seeds);
  return { seeds, kept: amount > 0 ? { currency: gift.currency, amount } : null };
}

/**
 * Take seeds of her line instead of her ripe gift: her pouch fills by `seedsFromTap` (only what
 * fits), the rest of the gift comes with them (D79), and her next gift starts now. Refused while
 * her gift ripens or when her pouch is full (the gift then stays: nothing is lost).
 */
export function takeLineSeeds(state: GameState, index: number, now: number, pace: BPlusPace, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  const mother = s.mothers?.[index];
  if (!mother) return { ok: false, error: 'No one there.' };
  const take = seedTake(s, mother, now);
  if (!take) return { ok: false, error: 'This gift is still ripening.' };
  if (take.seeds === 0) return { ok: false, error: `${mother.name}'s pouch is full.` };
  const paid = take.kept ? { ...s, [take.kept.currency]: s[take.kept.currency] + take.kept.amount } : s;
  const next = { ...mother, seeds: pouchOf(mother) + take.seeds, gift: newGift(now, pace, rng) };
  return { ok: true, state: nextMotherGift(paid, index, next, now) };
}

/** A new crop of her line, planted at `now`: her kind, her personality, her colour shifted a little. */
function lineCrop(mother: Mother, index: number, now: number, rng: Rng): Plot {
  const colour = mother.colour ? shiftColour(mother.colour, rng) : rollColour(mother.plant, rng);
  return {
    plant: mother.plant, plantedAt: now, ...(colour ? { colour } : {}),
    line: { mother: index, personality: mother.personality },
  };
}

/** Plant one of her line's seeds from your pouch (same plot and water rules as any seed). */
export function plantLineSeed(state: GameState, plotIndex: number, index: number, now: number, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  const mother = s.mothers?.[index];
  if (!mother) return { ok: false, error: 'No one there.' };
  if (pouchOf(mother) < 1) return { ok: false, error: `No seeds of ${mother.name}'s left.` };
  const sown = sow(s, plotIndex, lineCrop(mother, index, now, rng), now);
  return sown.ok ? { ok: true, state: withPouch(sown.state, index, pouchOf(mother) - 1) } : sown;
}

/**
 * A dug-up plot's seed goes back where it came from: a line seed to her pouch while it has room
 * (else it comes back as a plain seed of her kind, so nothing is lost), any other to your seeds.
 */
export function giveSeedBack(s: GameState, plot: Plot): GameState {
  const mother = plot.line ? s.mothers?.[plot.line.mother] : undefined;
  if (plot.line && mother && pouchOf(mother) < LINE_SEEDS.pouch) return withPouch(s, plot.line.mother, pouchOf(mother) + 1);
  return { ...s, seeds: { ...s.seeds, [plot.plant]: s.seeds[plot.plant] + 1 } };
}
