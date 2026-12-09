// B+ plant friends (plan 2026-12-09, step 2): "let it stay", names, personality, gifts.
// Pure rules: `now`, the B+ `pace` and the `rng` come in as arguments.
//
// One roll per gift (KC, round 9), kept compute-on-read: the random number is drawn when the
// gift's timer starts and stored with it; once ripe, it's read against her odds at that moment.
// So the result is fixed (no re-rolling by reloading), yet odds that change while it ripens
// (💧 petals, step 3) still count.

import {
  COINS_PER,
  CURRENCIES,
  FRIENDS,
  PERSONALITIES,
  PERSONALITY_IDS,
  PLANTS,
  type BPlusPace,
  type Currency,
  type PersonalityId,
} from './content';
import type { Rng } from './colour';
import { pacedMs } from './pace';
import { settle, tileStatus, type Friend, type GameState, type Gift, type Plot, type Result } from './state';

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

/** Her gift odds as weights for 🪙 / 🍯 / 📖 (step 3 adds petal weights). */
export const giftOdds = (friend: Friend): Record<Currency, number> => PERSONALITIES[friend.personality].odds;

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
  const coins = FRIENDS.giftPortions * portionValue(plot, gift);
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
 * A glance label for her odds while a gift ripens. [PLACEHOLDER: a simple stand-in until the
 * full label rule in step 3] Close odds → "a bit of everything", else her top two, high first.
 */
export function giftLabel(odds: Record<Currency, number>): string {
  const sorted = CURRENCIES.slice().sort((a, b) => odds[b] - odds[a]);
  if (odds[sorted[0]] - odds[sorted[2]] <= 15) return 'a bit of everything';
  return `${CURRENCY_WORDS[sorted[0]]} and ${CURRENCY_WORDS[sorted[1]]}`;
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
