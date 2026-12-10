// B+ gifts (plan 2026-12-09, step 2): what a friend's or a mother's gift holds and when it ripens.
// Pure rules: `now`, the B+ `pace` and the `rng` come in as arguments.
//
// One roll per gift (KC, round 9), kept compute-on-read: the random number is drawn when the
// gift's timer starts and stored with it; once ripe, it's read against her odds at that moment.
// So the result is fixed (no re-rolling by reloading), yet odds that change while it ripens
// (💧 petals) still count. Petals are stored on the gift they were filled for.

import {
  CURRENCIES, FRIENDS, GIFT_PER_WATER, PERSONALITIES, PETALS,
  type BPlusPace, type Currency, type PersonalityId, type PetalId,
} from './content';
import type { Rng } from './colour';
import { flowPerHour } from './drinking';
import type { Friend } from './friends';
import { pacedMs } from './pace';
import type { GameState } from './state';
import { wellBatch } from './well';

/** One gift. `roll` in [0, 1) is drawn when the timer starts and read against her odds once ripe. */
export interface Gift {
  startedAt: number;
  ms: number;
  roll: number;
  /** Petals filled for this gift (they steer and grow it, and clear when it ripens). */
  petals?: PetalId[];
}

/** Anyone who gives gifts (a friend in a plot or a mother): her odds come from these. */
export type Giver = Pick<Friend, 'personality' | 'gift'>;

/** A new gift timer from `now`: duration paced and stored now, roll drawn now. */
export const newGift = (now: number, pace: BPlusPace, rng: Rng): Gift => ({
  startedAt: now, ms: pacedMs(FRIENDS.giftMs, pace, 'gifts'), roll: rng(),
});

/** Petals filled for her current gift (kept on a ripe gift for its contents; see `petalFilled`). */
export const giftPetals = (gift: Gift): PetalId[] => gift.petals ?? [];

/** Her gift odds as weights for 🪙 / 🍯 / 📖: personality weights + each filled petal's weight. */
export function giftOdds(friend: Giver): Record<Currency, number> {
  const odds = { ...PERSONALITIES[friend.personality].odds };
  for (const p of giftPetals(friend.gift)) odds[PETALS[p].tilts] += PETALS[p].weight;
  return odds;
}

/** Weights as whole percentages, each rounded (the label and the details both read these). */
export function oddsPercent(odds: Record<Currency, number>): Record<Currency, number> {
  const total = CURRENCIES.reduce((sum, c) => sum + odds[c], 0);
  const percent = (c: Currency) => Math.round((odds[c] / total) * 100);
  return { coins: percent('coins'), honey: percent('honey'), notes: percent('notes') };
}

/** Portions in her current gift: the base, plus each filled petal's. */
export const giftPortions = (gift: Gift): number =>
  giftPetals(gift).reduce((n, p) => n + PETALS[p].portions, FRIENDS.giftPortions);

/** The currency a roll in [0, 1) lands on: each currency takes its weight's share of the line. */
export function pickCurrency(odds: Record<Currency, number>, roll: number): Currency {
  const total = CURRENCIES.reduce((sum, c) => sum + odds[c], 0);
  let edge = 0;
  for (const c of CURRENCIES) {
    edge += odds[c] / total;
    if (roll < edge) return c;
  }
  return CURRENCIES[CURRENCIES.length - 1];
}

/**
 * 💧 a gift is worth (B+ round 15, W3): `giftPortions` are FRIENDS.giftWellHours of the well's flow
 * now (before mothers drink), the same for every kind; petals add their share. It never reads the
 * gift's paced time, so the dev pace can't change it, and it never shrinks (the well only grows).
 */
export const giftWater = (s: GameState, gift: Gift): number =>
  (giftPortions(gift) / FRIENDS.giftPortions) * FRIENDS.giftWellHours * flowPerHour(wellBatch(s));

export interface GiftContents {
  currency: Currency;
  amount: number;
}

/** What `water` pays in one currency: at GIFT_PER_WATER, at least 1. */
const giftAmount = (water: number, currency: Currency): number => Math.max(1, Math.round(water * GIFT_PER_WATER[currency]));

/** What this gift holds: one currency for the whole bundle. */
export function giftContents(s: GameState, giver: Giver): GiftContents {
  const currency = pickCurrency(giftOdds(giver), giver.gift.roll);
  return { currency, amount: giftAmount(giftWater(s, giver.gift), currency) };
}

/** Its size in each currency, whichever it turns out to be (D93): `192 🪙 or 16 🍯 or 16 📖`. */
export function giftSizes(s: GameState, gift: Gift): Record<Currency, number> {
  const water = giftWater(s, gift);
  return { coins: giftAmount(water, 'coins'), honey: giftAmount(water, 'honey'), notes: giftAmount(water, 'notes') };
}

export type GiftStatus =
  | { kind: 'ripening'; remainingMs: number; progress: number }
  | ({ kind: 'ripe' } & GiftContents);

/** One gift is held: once ripe it waits (the timer stops) until collected. Its size reads the garden `s` (the well). */
export function giftStatus(s: GameState, giver: Giver, now: number): GiftStatus {
  const { gift } = giver;
  const left = gift.startedAt + gift.ms - now;
  if (left > 0) return { kind: 'ripening', remainingMs: left, progress: 1 - left / gift.ms };
  return { kind: 'ripe', ...giftContents(s, giver) };
}

/** The currencies are names, capitalised mid-sentence too (D106 R1). */
const CURRENCY_WORDS: Record<Currency, string> = { coins: 'Coins', honey: 'Honey', notes: 'Notes' };

/**
 * A glance label for her odds while a gift ripens (proposal "Layered disclosure"). Takes the
 * rounded percentages, sorted high to low as A ≥ B ≥ C (ties in the order 🪙, 🍯, 📖); the first
 * rule that fits wins. Short, capitalised forms (friends-words shared set, the D50 mocks): `Mostly
 * Honey`, `Coins or Honey` (a gift is one currency: alternatives say "or", D154 d), `Mixed`, `Mixed, more Honey`; when the top two are nearly even (A − B ≤ 5)
 * it's plain `Mixed`. [PLACEHOLDER: thresholds 60 / 15 / 12 / 5 from the proposal; A − C 15 → 12 so
 * Generous flips with margin when watered (watering sim 2026-12-11, designer agreed)]
 */
export function giftLabel(percent: Record<Currency, number>): string {
  // CURRENCIES is in tie order and the sort is stable.
  const [a, b, c] = CURRENCIES.slice().sort((x, y) => percent[y] - percent[x]);
  const [A, B, C] = [percent[a], percent[b], percent[c]];
  if (A >= 60) return `Mostly ${CURRENCY_WORDS[a]}`;
  if (C <= 15) return `${CURRENCY_WORDS[a]} or ${CURRENCY_WORDS[b]}`;
  if (A - C <= 12 || A - B <= 5) return 'Mixed';
  return `Mixed, more ${CURRENCY_WORDS[a]}`;
}

/**
 * The currencies a gift leans to, high to low (D113, the chip's icons): one at ≥ 60%, two when the third is
 * ≤ 15%, else all three. Ties in the order 🪙, 🍯, 📖.
 */
export function giftLeaning(percent: Record<Currency, number>): Currency[] {
  const order = CURRENCIES.slice().sort((x, y) => percent[y] - percent[x]);
  if (percent[order[0]] >= 60) return order.slice(0, 1);
  return percent[order[2]] <= 15 ? order.slice(0, 2) : order;
}

export interface GiftDetails {
  personality: PersonalityId;
  /** Her personality's base weights. */
  base: Record<Currency, number>;
  /** Each filled petal's shift: its weight on one currency. */
  petals: { petal: PetalId; currency: Currency; weight: number }[];
  /** The resulting odds, rounded (the same numbers the label reads). */
  percent: Record<Currency, number>;
  /** What it would pay in each currency (giftSizes). */
  sizes: Record<Currency, number>;
}

/** The "more info" numbers behind her gift: base weights, each petal's shift, odds and sizes. Its size reads the garden `s`. */
export function giftDetails(s: GameState, giver: Giver): GiftDetails {
  return {
    personality: giver.personality,
    base: PERSONALITIES[giver.personality].odds,
    petals: giftPetals(giver.gift).map((p) => ({ petal: p, currency: PETALS[p].tilts, weight: PETALS[p].weight })),
    percent: oddsPercent(giftOdds(giver)),
    sizes: giftSizes(s, giver.gift),
  };
}

/**
 * Take her ripe gift: the currencies with it added and her next gift (starting now), or why not.
 * Honey has no storage limit in this build (the hive's capacity is for flowers), so a gift
 * always fits; if a cap comes, a gift that doesn't fit stays on her (nothing lost).
 */
export function takeGift(s: GameState, giver: Giver, now: number, pace: BPlusPace, rng: Rng) {
  const status = giftStatus(s, giver, now);
  if (status.kind !== 'ripe') return { ok: false as const, error: 'This gift is still growing' };
  return { ok: true as const, wallet: { [status.currency]: s[status.currency] + status.amount }, gift: newGift(now, pace, rng) };
}
