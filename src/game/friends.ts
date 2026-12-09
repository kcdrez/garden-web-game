// B+ plant friends (plan 2026-12-09, step 2): "let it stay", names, personality, gifts.
// Pure rules: `now`, the B+ `pace` and the `rng` come in as arguments.
//
// One roll per gift (KC, round 9), kept compute-on-read: the random number is drawn when the
// gift's timer starts and stored with it; once ripe, it's read against her odds at that moment.
// So the result is fixed (no re-rolling by reloading), yet odds that change while it ripens
// (💧 petals) still count. Petals are stored on the gift they were filled for.

import {
  COINS_PER,
  CURRENCIES,
  FRIENDS,
  PERSONALITIES,
  PERSONALITY_IDS,
  PETALS,
  PLANTS,
  type BPlusPace,
  type Currency,
  type PersonalityId,
  type PetalId,
} from './content';
import type { Rng } from './colour';
import { pacedMs } from './pace';
import { settle, tileStatus, waterAt, type Friend, type GameState, type Gift, type Plot, type Result } from './state';

/** 💛 Let it stay opens with your first harvest of FRIENDS.unlockAfterHarvesting. */
export const friendsUnlocked = (s: GameState) => s.harvested[FRIENDS.unlockAfterHarvesting] > 0;

/** Can the plant on this tile be asked to stay right now? */
export function canBefriend(s: GameState, tile: number, now: number): boolean {
  const plot = s.plots[tile];
  return (
    !!plot && !plot.friend && friendsUnlocked(s) && FRIENDS.kinds.includes(plot.plant) && tileStatus(s, tile, now).kind === 'ready'
  );
}

/** A new gift timer from `now`: duration paced and stored now, roll drawn now. */
const newGift = (now: number, pace: BPlusPace, rng: Rng): Gift => ({ startedAt: now, ms: pacedMs(FRIENDS.giftMs, pace, 'gifts'), roll: rng() });

/** A random name no current friend has (any name once all are taken). */
function pickName(s: GameState, rng: Rng): string {
  const taken = new Set(s.plots.flatMap((p) => (p?.friend ? [p.friend.name] : [])));
  const free = FRIENDS.names.filter((n) => !taken.has(n));
  const pool = free.length ? free : FRIENDS.names;
  return pool[Math.floor(rng() * pool.length)];
}

/** Keep a ready plant as a friend: a name, a personality (50/50) and her first gift starts. */
export function letItStay(state: GameState, tile: number, now: number, pace: BPlusPace, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  const plot = s.plots[tile];
  if (!friendsUnlocked(s)) return { ok: false, error: `Harvest a ${PLANTS[FRIENDS.unlockAfterHarvesting].name} first.` };
  if (!plot) return { ok: false, error: 'Nothing planted there.' };
  if (plot.friend) return { ok: false, error: 'She is already staying.' };
  if (!FRIENDS.kinds.includes(plot.plant)) return { ok: false, error: `A ${PLANTS[plot.plant].name} can't stay yet.` };
  if (tileStatus(s, tile, now).kind !== 'ready') return { ok: false, error: 'Only a ready plant can stay.' };
  const name = pickName(s, rng);
  const personality: PersonalityId = PERSONALITY_IDS[Math.floor(rng() * PERSONALITY_IDS.length)];
  const friend: Friend = { name, personality, since: now, gift: newGift(now, pace, rng) };
  const plots = s.plots.slice();
  plots[tile] = { ...plot, friend };
  return { ok: true, state: { ...s, plots } };
}

/** Petals filled for her current gift (kept on a ripe gift for its contents; see `petalFilled`). */
const giftPetals = (gift: Gift): PetalId[] => gift.petals ?? [];

/** Is this petal filled right now? It clears when the gift it was filled for ripens. */
export const petalFilled = (friend: Friend, petal: PetalId, now: number): boolean =>
  now < friend.gift.startedAt + friend.gift.ms && giftPetals(friend.gift).includes(petal);

/** Her gift odds as weights for 🪙 / 🍯 / 📖: personality weights + each filled petal's weight. */
export function giftOdds(friend: Friend): Record<Currency, number> {
  const odds = { ...PERSONALITIES[friend.personality].odds };
  for (const p of giftPetals(friend.gift)) odds[PETALS[p].tilts] += PETALS[p].weight;
  return odds;
}

/** Weights as whole percentages, each rounded (the label and the details both read these). */
export function oddsPercent(odds: Record<Currency, number>): Record<Currency, number> {
  const total = CURRENCIES.reduce((sum, c) => sum + odds[c], 0);
  return { coins: Math.round((odds.coins / total) * 100), honey: Math.round((odds.honey / total) * 100), notes: Math.round((odds.notes / total) * 100) };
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
 * Coins one portion is worth: a share of what her plot would earn as crops while this gift
 * ripens (paced gift time ÷ her kind's grow time × its sell price).
 */
export function portionValue(plot: Plot, gift: Gift): number {
  const def = PLANTS[plot.plant];
  return FRIENDS.portionShare * (gift.ms / def.growMs) * def.sellPrice;
}

export interface GiftContents {
  currency: Currency;
  amount: number;
}

/** What this friend's gift holds: one currency for the whole bundle, at D27 rates, at least 1. */
export function giftContents(plot: Plot, friend: Friend): GiftContents {
  const { gift } = friend;
  const currency = pickCurrency(giftOdds(friend), gift.roll);
  const coins = giftPortions(gift) * portionValue(plot, gift);
  return { currency, amount: Math.max(1, Math.round(coins / COINS_PER[currency])) };
}

export type GiftStatus =
  | { kind: 'ripening'; remainingMs: number; progress: number }
  | ({ kind: 'ripe' } & GiftContents);

/** One gift is held: once ripe it waits (the timer stops) until collected. */
export function giftStatus(plot: Plot, friend: Friend, now: number): GiftStatus {
  const { gift } = friend;
  const left = gift.startedAt + gift.ms - now;
  if (left > 0) return { kind: 'ripening', remainingMs: left, progress: 1 - left / gift.ms };
  return { kind: 'ripe', ...giftContents(plot, friend) };
}

const CURRENCY_WORDS: Record<Currency, string> = { coins: 'coins', honey: 'honey', notes: 'notes' };

/**
 * A glance label for her odds while a gift ripens (proposal "Layered disclosure"). Takes the
 * rounded percentages, sorted high to low as A ≥ B ≥ C (ties in the order 🪙, 🍯, 📖); the first
 * rule that fits wins. [PLACEHOLDER: thresholds 60 / 15 / 15 / 5 from the proposal]
 */
export function giftLabel(percent: Record<Currency, number>): string {
  // CURRENCIES is in tie order and the sort is stable.
  const [a, b, c] = CURRENCIES.slice().sort((x, y) => percent[y] - percent[x]);
  const [A, B, C] = [percent[a], percent[b], percent[c]];
  if (A >= 60) return `mostly ${CURRENCY_WORDS[a]}`;
  if (C <= 15) return `${CURRENCY_WORDS[a]} and ${CURRENCY_WORDS[b]}`;
  if (A - C <= 15) return 'a bit of everything';
  return `a bit of everything, extra ${CURRENCY_WORDS[a]}${A - B <= 5 ? ` and ${CURRENCY_WORDS[b]}` : ''}`;
}

export interface GiftDetails {
  personality: PersonalityId;
  /** Her personality's base weights. */
  base: Record<Currency, number>;
  /** Each filled petal's shift: its weight on one currency, and its portions. */
  petals: { petal: PetalId; currency: Currency; weight: number; portions: number }[];
  /** The resulting odds, rounded (the same numbers the label reads). */
  percent: Record<Currency, number>;
  portions: { base: number; total: number };
}

/** The "more info" numbers behind her gift: base weights, each petal's shift, odds and portions. */
export function giftDetails(friend: Friend): GiftDetails {
  return {
    personality: friend.personality,
    base: PERSONALITIES[friend.personality].odds,
    petals: giftPetals(friend.gift).map((p) => ({ petal: p, currency: PETALS[p].tilts, weight: PETALS[p].weight, portions: PETALS[p].portions })),
    percent: oddsPercent(giftOdds(friend)),
    portions: { base: FRIENDS.giftPortions, total: giftPortions(friend.gift) },
  };
}

/** Why this petal can't be filled right now, or null if it can. */
export function fillPetalBlock(s: GameState, tile: number, petal: PetalId, now: number): string | null {
  const friend = s.plots[tile]?.friend;
  if (!friend) return 'No friend there';
  if (petalFilled(friend, petal, now)) return 'Already filled';
  if (giftStatus(s.plots[tile]!, friend, now).kind === 'ripe') return 'Collect her gift first';
  const cost = PETALS[petal].waterCost;
  if (waterAt(s, now).amount < cost) return `Need ${cost} 💧`;
  return null;
}

/** Fill a petal from the well: it steers and grows the gift on its way, then clears when it ripens. */
export function fillPetal(state: GameState, tile: number, petal: PetalId, now: number): Result {
  const s = settle(state, now);
  const blocked = fillPetalBlock(s, tile, petal, now);
  if (blocked) return { ok: false, error: `${blocked}.` };
  const plot = s.plots[tile]!;
  const friend = plot.friend!;
  const gift = { ...friend.gift, petals: [...giftPetals(friend.gift), petal] };
  const plots = s.plots.slice();
  plots[tile] = { ...plot, friend: { ...friend, gift } };
  const water = { amount: waterAt(s, now).amount - PETALS[petal].waterCost, updatedAt: now };
  return { ok: true, state: { ...s, plots, water } };
}

/** Collect a ripe gift into your currencies; the next one starts ripening now. */
export function collectGift(state: GameState, tile: number, now: number, pace: BPlusPace, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  const plot = s.plots[tile];
  if (!plot?.friend) return { ok: false, error: 'No friend there.' };
  const status = giftStatus(plot, plot.friend, now);
  if (status.kind !== 'ripe') return { ok: false, error: 'Her gift is still ripening.' };
  // Honey has no storage limit in this build (the hive's capacity is for flowers), so a gift
  // always fits; if a cap comes, a gift that doesn't fit stays on her (nothing lost).
  const plots = s.plots.slice();
  plots[tile] = { ...plot, friend: { ...plot.friend, gift: newGift(now, pace, rng) } };
  return { ok: true, state: { ...s, plots, [status.currency]: s[status.currency] + status.amount } };
}
