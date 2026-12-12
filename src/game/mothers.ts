// B+ mothers (plan 2026-12-09, steps 4–5): a ready friend graduates into the mother garden; who
// drinks from the well changes only at events, so gifts pause and resume there. Collecting a
// mother's gift. Pure rules: `now`, the B+ `pace` and the `rng` come in as arguments.

import { BPLUS_PACE, MOTHERS, type BPlusPace, type Drinks, type Lean, type PersonalityId, type PestKind, type PlantId } from './content';
import type { PlantColour, Rng } from './colour';
import { giftClock, syncPauses } from './drinking';
import { friendStage, type Friend } from './friends';
import type { Plot } from './growth';
import { giftStatus, takeGift, type Gift, type GiftStatus } from './gifts';
import type { GameState, Result } from './state';
import { rebaseWater, tankBatch, waterFor, wellBatch } from './well';
import { settle } from './settle';
import type { Dish } from './nectarTable';
import { cleanName } from './names';
import { openWatering } from './petals';
import { patternTrait, type Pattern, type PatternCopies } from './patterns';

/**
 * A friend who graduated (B+ step 4): she left her plot for the mother garden and keeps giving
 * gifts. No petals (her odds are her personality's). She drinks from the well, naps when there's
 * no seat, or rests when you switch her to 🌙 (step 5, see drinking.ts).
 */
export interface Mother {
  name: string;
  personality: PersonalityId;
  plant: PlantId;
  colour?: PlantColour;
  /** The Looks slice: their pattern (see patterns.ts). Missing: no pattern dial (the normal game, a hybrid). */
  pattern?: Pattern;
  /** Their two pattern copies (D221), with `pattern`. */
  copies?: PatternCopies;
  /** Grown from a pair's seedling: their parents (indexes in the Meadow; rooted plants never leave). Missing: none. */
  parents?: [number, number];
  /** Kept from their raise (stageMoments.ts): the way they leaned at the leaves, and what they love. Missing: neither. */
  lean?: Lean;
  loves?: string;
  /** Kept from their raise (pests.ts): the pests they lived through unhelped, that the player saw (D265). Missing: none. */
  marks?: PestKind[];
  /** Kept from their raise (pests.ts): how they drink, once tended in their thirst. Missing: unknown. */
  drinks?: Drinks;
  /** Dew gathering (dew.ts): when the dew was last gathered from them. Missing: never. */
  gatheredAt?: number;
  /** The nectar dish out beside them (nectarTable.ts): when it was set and which guest is coming. Missing: none. */
  dish?: Dish;
  /** One of the gardener's elders (the first-friend slice, family.ts): never paired with another elder. Missing: no. */
  elder?: true;
  /** When she was asked to stay, and when she graduated. */
  since: number;
  graduatedAt: number;
  /** Her gift ripens on drinking time only: `startedAt` moves on by the time she spent not drinking. */
  gift: Gift;
  /** Water per real hour while she drinks (paced, stored at graduation). Missing: MOTHERS.upkeepPerHour. */
  upkeep?: number;
  /** 🌙 Switched to rest by the player: she doesn't drink or take a seat. */
  resting?: boolean;
  /** Her place in the seat line (lower drinks first). Missing: `graduatedAt` (oldest first). */
  seat?: number;
  /** Set while she isn't drinking (napping or resting): when her gift timer paused. */
  pausedAt?: number;
  /** Step 6: her line's seeds in your pouch (see lineSeeds.ts). Missing means none. */
  seeds?: number;
  /** When the newest line the player has seen was said (D50, see voice.ts). Missing: none seen in the meadow. */
  heard?: number;
  /** Test 2: pairing in the clearing (see pairing.ts). They stay awake, first in the seat line, and their gift pauses. */
  pairing?: true;
  /** Test 2: their latest line from a pairing (paired, or their seed hatched), and when. Missing: none. */
  said?: { line: 'paired' | 'hatched'; at: number };
}

/** Who a newly rooted plant is: what they keep from their time on a plot (or the Meadow start's roster). */
export type Rooting = Pick<Mother, 'name' | 'personality' | 'plant' | 'colour' | 'pattern' | 'copies' | 'parents' | 'elder' | 'since' | 'lean' | 'loves' | 'marks' | 'drinks'>;

/** A plant rooted at `now` with this `gift` on the way; their upkeep is paced and stored now. */
export function newMother(who: Rooting, gift: Gift, now: number, pace: BPlusPace): Mother {
  const { name, personality, plant, colour, parents, elder, since, lean, loves, marks, drinks } = who;
  const upkeep = MOTHERS.upkeepPerHour * pace.motherUpkeep;
  const looks = { ...(colour ? { colour } : {}), ...patternTrait(who), ...(parents ? { parents } : {}), ...(elder ? { elder } : {}),
    ...(lean ? { lean } : {}), ...(loves ? { loves } : {}), ...(marks ? { marks } : {}), ...(drinks ? { drinks } : {}) };
  return { name, personality, plant, ...looks, since, graduatedAt: now, gift, upkeep };
}

/** Who a friend on this plot becomes in the Meadow: their kind, colour, pattern and parents, from the plot. */
const rootingFrom = (plot: Plot, { name, personality, since }: Friend): Rooting =>
  ({ name, personality, plant: plot.plant, colour: plot.colour, ...patternTrait(plot), parents: plot.hatch?.parents, since });

/** Pause or resume mothers' gifts to match who drinks as of `at`. Same object if nothing changed. */
export function syncMothers(s: GameState, at: number): GameState {
  if (!s.mothers?.length) return s;
  const mothers = syncPauses(s.mothers, wellBatch(s), at);
  return mothers === s.mothers ? s : { ...s, mothers };
}

/**
 * Change the mothers as of `now` (graduate, rest, wake, collect): water is recorded first, so
 * batches so far count with the old drinkers; then gifts pause or resume for the new ones.
 */
export function changeMothers(s: GameState, now: number, mothers: Mother[]): GameState {
  const water = rebaseWater(waterFor(s.water, s.well, now, tankBatch(s)), now);
  return syncMothers({ ...s, water, mothers }, now);
}

/**
 * Graduate a ready friend: her plot frees (empty) and she joins the mother garden with her name,
 * personality, kind, colour, pattern and parents (the lineage line). Her gift on the way carries over (nothing lost, a ripe one stays
 * ripe); later gifts are plain (mothers have no petals). She drinks if a seat is free, else naps
 * (her gift pauses from now). Her upkeep is paced and stored now.
 */
export function graduate(state: GameState, tile: number, now: number, pace: BPlusPace = BPLUS_PACE): Result {
  const s = settle(state, now);
  const plot = s.plots[tile];
  const friend = plot?.friend;
  if (!plot || !friend) return { ok: false, error: 'No one there' };
  if (friendStage(plot, friend, now).kind !== 'ready') return { ok: false, error: `${friend.name} isn't ready yet` };
  const mother = newMother(rootingFrom(plot, friend), friend.gift, now, pace);
  const plots = s.plots.slice();
  plots[tile] = null;
  return { ok: true, state: changeMothers({ ...s, plots }, now, [...(s.mothers ?? []), mother]) };
}

/** A mother's gift: it ripens on drinking time only, so it reads frozen while she naps or rests. */
export const motherGiftStatus = (s: GameState, mother: Mother, now: number): GiftStatus => giftStatus(s, mother, giftClock(mother, now));

/**
 * Collect a mother's ripe gift (same as a friend's, and allowed while she naps or rests: nothing
 * is lost); her next one starts now, paused from now if she isn't drinking. Watering opens (P2).
 */
export function collectMotherGift(state: GameState, index: number, now: number, pace: BPlusPace, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  const mother = s.mothers?.[index];
  if (!mother) return { ok: false, error: 'No one there' };
  const taken = takeGift(s, mother, giftClock(mother, now), pace, rng);
  if (!taken.ok) return taken;
  const next = nextMotherGift(s, index, { ...mother, gift: { ...taken.gift, startedAt: now } }, now);
  return { ok: true, state: openWatering({ ...next, ...taken.wallet }) };
}

/** Put `mother` (with her next gift, starting now) at `index`; her gift pauses from now if she isn't drinking. */
export function nextMotherGift(s: GameState, index: number, mother: Mother, now: number): GameState {
  const { pausedAt: _, ...rest } = mother;
  const mothers = s.mothers!.slice();
  mothers[index] = rest;
  return changeMothers(s, now, mothers);
}

/** Rename a Rooted friend (any time; it's free, like a friend on a plot, KC #27). */
export function renameMother(s: GameState, index: number, typed: string): Result {
  const mother = s.mothers?.[index];
  if (!mother) return { ok: false, error: 'No one there' };
  const name = cleanName(typed);
  if (!name) return { ok: false, error: 'They need a name' };
  const mothers = s.mothers!.slice();
  mothers[index] = { ...mother, name };
  return { ok: true, state: { ...s, mothers } };
}
