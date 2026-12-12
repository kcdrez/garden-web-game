// B+ pace dividers (BPLUS_PACE) and the dev panel choices. Part of the content tables; see ./index.ts.

/**
 * B+ "plant friends" test pace (plan 2026-12-09, §4; KC: a dev control per kind of timer).
 * Each B+ timer runs at its design time ÷ its divisor (÷720: one design day ≈ 2 real minutes).
 * Crops, the well, builds and research don't use this; they keep the dev clock speed-up.
 */
export const BPLUS_PACE = {
  /** Friend → Grown → "I think I'm ready". */
  friendStages: 720,
  /** Gift ripening (friend: plot time; mother: drinking time). */
  gifts: 720,
  /** Pairing (test 2). */
  pairing: 720,
  /**
   * Mother upkeep: 1 water per design hour, every HOUR ÷ this in real time.
   * [PLACEHOLDER: ÷1, not ÷720. The plan's seat count (¼ × flow ÷ upkeep = 5–10 seats) assumes the
   * well and upkeep share a clock; at ÷720 mothers would drink 720/hr from a 20/hr well.]
   */
  motherUpkeep: 1,
};

export type BPlusTimer = keyof typeof BPLUS_PACE;
/**
 * The pace the game starts at: every B+ timer at its real design time (KC, 2026-12-10, D156: "the default values for
 * growth be the real ones"). BPLUS_PACE stays the fast pace for rule tests; the dev panel still offers ÷60 and ÷720.
 */
export const PLAY_PACE: { [K in BPlusTimer]: number } = { friendStages: 1, gifts: 1, pairing: 1, motherUpkeep: 1 };
export type BPlusPace = Record<BPlusTimer, number>;
/** The divisors the dev panel offers per timer. */
export const BPLUS_PACE_CHOICES = [1, 60, 720];
