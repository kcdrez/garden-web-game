// Friends, mothers, line seeds and pairing rules. Part of the content tables; see ./index.ts.
import type { PlantId } from './plants';
import { HOUR } from './time';

export const FRIENDS = {
  /** Kinds that can be asked to stay (test 1; test 2 adds the hybrid, D105). */
  kinds: ['radish', 'pumpkin', 'hybrid'] as PlantId[],
  /** [PLACEHOLDER: 12 h of design time; paced by BPLUS_PACE.gifts] */
  giftMs: 12 * HOUR,
  /** [PLACEHOLDER: 7 portions, + PETALS[…].portions per filled petal (round 14b, V5b: `7 + ½ per petal`)] */
  giftPortions: 7,
  /**
   * A gift of `giftPortions` is worth this many hours of the well's flow (B+ round 15, W3), the
   * same for every kind, paid at GIFT_PER_WATER. It reads the well, never the gift's (paced) time,
   * so the dev pace can't change a gift's value. [PLACEHOLDER: 0.8 h, the sim's WC0.8-U1 (KC, R15)]
   */
  giftWellHours: 0.8,
  /**
   * Design time from asking her to stay until she's Grown, and until "I think I'm ready" (step 4).
   * Paced by BPLUS_PACE.friendStages and stored on her when she stays.
   * [PLACEHOLDER: radish ~2⅓ d → 7 d, pumpkin 7 d → 21 d (plan §4); the hybrid a radish's (plan Step 8 §7, D105)]
   */
  stages: {
    radish: { grownMs: 56 * HOUR, readyMs: 7 * 24 * HOUR },
    pumpkin: { grownMs: 7 * 24 * HOUR, readyMs: 21 * 24 * HOUR },
    hybrid: { grownMs: 56 * HOUR, readyMs: 7 * 24 * HOUR },
  } as Partial<Record<PlantId, { grownMs: number; readyMs: number }>>,
  /**
   * Suggested names (the player names each friend; one of these is prefilled). Object, food and
   * nature words, none that reads as a girl's or boy's name (KC, neutral language). No tree names or titles, ever: those
   * are the elders' (D237), so the elders always stand out. [PLACEHOLDER: list, names last]
   */
  names: [
    'Pip', 'Acorn', 'Bramble', 'Pickle', 'Sprout', 'Moss', 'Teacup', 'Bean',
    'Thimble', 'Fern', 'Biscuit', 'Wren', 'Dot', 'Nutmeg', 'Puddle', 'Pebble', 'Peanut', 'Button',
  ],
};

/**
 * B+ mothers drink from the one shared well (proposal round 13; plan 2026-12-09 §4 "Water").
 * Each drinking mother takes a flat upkeep from the well's flow; the guard keeps a share of the
 * flow for planting, so seats = floor((1 − plantingShare) × flow per hour ÷ upkeep).
 */
export const MOTHERS = {
  /**
   * Water per design hour per drinking mother, paced by BPLUS_PACE.motherUpkeep and stored on her
   * when she graduates. [PLACEHOLDER: 1/hr for the test (KC, plan Q3); the design's is 4/hr]
   */
  upkeepPerHour: 1,
  /** [PLACEHOLDER: ¾ of the flow always goes to planting (round 13)] */
  plantingShare: 0.75,
};

/**
 * B+ line seeds (plan 2026-12-09, "Step 6 details", KC 2026-12-10): when a mother's gift is ripe,
 * the player takes her gift or `perTap` seeds of her line. Each line's seeds sit in her pouch.
 * A line crop carries her personality and her colour, shifted a little.
 */
export const LINE_SEEDS = {
  /** [PLACEHOLDER: 3 seeds a tap (plan §4)] */
  perTap: 3,
  /** [PLACEHOLDER: the pouch holds 5 per line (plan §4)] */
  pouch: 5,
  /** [PLACEHOLDER: colour ± 4° hue, ± 3 saturation and brightness (plan §4)] */
  shift: { hue: 4, saturation: 3, brightness: 3 },
  /**
   * A shifted colour stays inside these bounds, so a line can drift over generations but never
   * leaves the colour band. [PLACEHOLDER: brightness 25–90 is the plan's band; saturation 0–100]
   */
  bounds: { saturation: [0, 100] as [number, number], brightness: [25, 90] as [number, number] },
};

/**
 * Test 2: two awake rooted plants pair; the Meadow's clearing holds their seed; when it opens, a seedling stands
 * there (plan 2026-12-09, Step 8 refresh; D104). All [PLACEHOLDER: plan Step 8 §7, test pace].
 */
/**
 * The pairing's one verb on screen (D111: a bee pollinates them), in every form a line needs, so a rename is one place:
 * the button, the picker, the toast, the state line, the chips, the rail and the reasons it can't start.
 */
export const PAIR_VERB = { base: 'pollinate', ing: 'pollinating', done: 'pollinated' } as const;

export const PAIRING = {
  /** Kinds that can pair (a rooted hybrid can't: level 2 is out of test 2; corn: the first-friend slice's elders, D208). */
  kinds: ['radish', 'pumpkin', 'corn'] as PlantId[],
  /** One gift's length of design time; paced by BPLUS_PACE.pairing (÷720: 1 min). */
  ms: 12 * HOUR,
  /** What a radish × pumpkin makes; a same-kind pair makes its own kind. */
  hybrid: 'hybrid' as PlantId,
  /** Seedlings waiting in the seed tray; past this one waits in the clearing. */
  trayCap: 3,
  /** The blend: hue the parents' midpoint ± this many degrees, saturation and brightness their average ± these. */
  blend: { hue: 4, saturation: 3, brightness: 3 },
  /** "A bit of both": its colour is within this ΔE of being as near one parent as the other. */
  bothWithin: 3,
  /** 1 in this many seedlings gets any personality; the rest take one parent's, 50/50. */
  anyPersonalityOneIn: 5,
};
