// Currencies, personalities, voice lines, petals and the CARE switch. Part of the content tables; see ./index.ts.

import type { PatternId } from './looks';

// ---------- B+ plant friends (plan 2026-12-09, step 2) ----------

/** The three things a gift can be. */
export type Currency = 'coins' | 'honey' | 'notes';
export const CURRENCIES: Currency[] = ['coins', 'honey', 'notes'];
/**
 * What one 💧 of gift is paid as (B+ round 15, L1: the loops' own parity, 1 💧 of crop ≈ 1 🍯 ≈
 * 1 📖 ≈ 12 🪙). [PLACEHOLDER: 12 🪙 per 💧, KC 2026-12-09 (R15)]
 */
export const GIFT_PER_WATER: Record<Currency, number> = { coins: 12, honey: 1, notes: 1 };

export type PersonalityId = 'eager' | 'generous' | 'spicy';
export interface PersonalityDef {
  name: string;
  /** Who they are and what they bring, under their name (W1, D50): `Loves to share · Gifts a bit of everything`. */
  note: string;
  /** Gift odds: base weights (sum 100) for 🪙 / 🍯 / 📖. */
  odds: Record<Currency, number>;
  /**
   * Her perk on her line's crops (plan step 6, see lineBonus.ts). `growTime`: they grow in this
   * share of the time; `value`: they sell for this many times as much.
   */
  bonus: { growTime?: number; value?: number };
}
/**
 * Rolled 50/50 when a plant is asked to stay. [PLACEHOLDER: odds from the B+ proposal; bonuses
 * from round 14b V5b with Generous ×1.15 (KC, R14 Q1, 2026-12-09)]
 */
export const PERSONALITIES: Record<PersonalityId, PersonalityDef> = {
  // Notes from the friends-words proposal's shared set; KC picked W1 (D50). Eager's `Always in a hurry` (D147 item 1) is
  // the artist's final words (2026-12-10): a temper, not a promise that the plant grows faster; More info says the perk.
  eager: { name: 'Eager', note: 'Always in a hurry · Gifts mostly Coins or Honey', odds: { coins: 50, honey: 40, notes: 10 }, bonus: { growTime: 0.85 } },
  generous: { name: 'Generous', note: 'Loves to share · Gifts a bit of everything', odds: { coins: 34, honey: 33, notes: 33 }, bonus: { value: 1.15 } },
  // The first-friend slice's third voice (D208), Meadow builds only: no gifts or perk there, so its odds and bonus are
  // plain. [PLACEHOLDER: voices; the note is the developer's stand-in for Desire]
  spicy: { name: 'Spicy', note: 'Says what they think · Gifts a bit of everything', odds: { coins: 34, honey: 33, notes: 33 }, bonus: {} },
};
/** The personalities the normal game rolls (spicy is the Meadow builds' only, FIRST_FRIEND.voices). */
export const PERSONALITY_IDS: PersonalityId[] = ['eager', 'generous'];

/**
 * A kept plant's voice (D50, speaking plants A): one line per moment and personality. `named` and
 * `intro` are the first meeting's two beats. `{name}` is their name. Without the quote marks (the
 * UI adds them). [PLACEHOLDER: the game designer's V2 script, the 13 essential lines plus the
 * softer napping line (KC, 2026-12-11)]
 */
export type VoiceLineId =
  | 'named' | 'intro' | 'firstGift' | 'watered' | 'grown' | 'ready' | 'roots' | 'napping' | 'paired' | 'hatched'
  | 'sprouted';
// Spicy's lines, and `sprouted` (the first-friend slice's S2), are Desire's draft
// (first-friend proposal, "Draft lines") where she wrote one, else the developer's stand-in. [PLACEHOLDER: lines; names last]
export const VOICE: Record<VoiceLineId, Record<PersonalityId, string>> = {
  named: { generous: '{name}. I like that. Thank you.', eager: '{name}! That’s me!', spicy: '{name}? Fine. It’s growing on me.' },
  intro: {
    generous: 'I love to share, so my gifts are a bit of everything.', eager: 'I can’t wait to grow! My gifts are mostly Coins or Honey.',
    spicy: 'I’m the interesting one. You’ll see.',
  },
  firstGift: { generous: 'That one’s for you. There’s more on the way.', eager: 'I made that! Already starting the next one!', spicy: 'Don’t make a fuss. It’s for you.' },
  watered: { generous: 'Ahh, thank you. My next gift will be sweeter.', eager: 'Ooh, cold! Next gift’s going to be sweet!', spicy: 'Cold! Warn a plant first.' },
  grown: { generous: 'Look how tall I’ve grown.', eager: 'Look! Look how big I got!', spicy: 'Taller than you expected, I bet.' },
  ready: { generous: 'I think I’m ready.', eager: 'I think I’m ready.', spicy: 'I think I’m ready.' },
  roots: { generous: 'So much room. Thank you for all of it.', eager: 'Look at all this space! Roots, go!', spicy: 'This spot will do. For now.' },
  napping: { generous: 'A rest in the sun. Your gift is safe with me.', eager: 'A rest in the sun. Your gift is safe with me.', spicy: 'A rest in the sun. Your gift is safe with me.' },
  // Test 2's pairing and hatch (plan Step 8 §3). [PLACEHOLDER: the developer's stand-in until the game designer writes them]
  // [PLACEHOLDER: designer] D111: a bee visits them now (the spec's example line).
  paired: { generous: 'A bee! It tickles.', eager: 'A bee! Wait and see!', spicy: 'Careful, bee. Those are my good petals.' },
  hatched: { generous: 'Look what we made. Be gentle with them.', eager: 'It opened! Look, look!', spicy: 'Obviously they take after me.' },
  // S2: their first words, at sprout, before they have a name (Desire's example for spicy).
  sprouted: { generous: 'Oh, hello. Is there room in the sun for me too?', eager: 'Hi! Hi! Am I big yet?', spicy: 'Ha. Took you long enough to plant me.' },
};

/**
 * Lens lines (D298, the lens lines proposal): a plain-looking friend tells what they carry, once. `{pattern}` is a
 * CARRIES_WORD. [PLACEHOLDER: 3 waterings, Desire; a feel number] [PLACEHOLDER: lines and words, Desire; names last]
 */
export const LENS_LINES = { afterWaterings: 3 };
export const CARRIES_VOICE: Record<PersonalityId, string> = {
  generous: 'I wasn’t going to say, but I think there’s some {pattern} in my family.',
  eager: 'Oh! A secret! There’s some {pattern} in my family!',
  spicy: 'Fine, I’ll tell you. Some {pattern} in my family. Don’t act so surprised.',
};
export const CARRIES_WORD: Record<Exclude<PatternId, 'plain'>, string> = {
  spots: 'spots', stripes: 'stripes', rings: 'rings', patches: 'patches', dipped: 'dipped petals',
};
/** A plain-looking friend with nothing hidden (the proposal's optional set, adopted by D298). */
export const ALL_OF_ME_VOICE: Record<PersonalityId, string> = {
  generous: 'What you see is all of me.', eager: 'I’m just me! All of me!', spicy: 'No secrets. I’m exactly this interesting.',
};

/**
 * The Meadow builds' lines over VOICE (mode.ts): no Coins or Honey in any Meadow line (the first-friend brief), so the
 * intro is Desire's Meadow row; a friend moves to the Meadow when they flower (R2), so `roots` is her Flower row.
 * [PLACEHOLDER: lines; names last]
 */
export const MEADOW_VOICE: Partial<Record<VoiceLineId, Record<PersonalityId, string>>> = {
  intro: { generous: 'I’ll share anything. Mostly the sun.', eager: 'I want to be big already!', spicy: 'I’m the interesting one. You’ll see.' },
  roots: { generous: 'Oh. I’m a flower now.', eager: 'I flowered! Who’s next?', spicy: 'Took me long enough. Worth it, though.' },
};

/**
 * Petals on a friend (proposal "Gifts and petals"; test 1 has only 💧). A filled petal adds its
 * weight to one currency's gift odds and its portions to the gift, until that gift ripens.
 */
export type PetalId = 'water';
export interface PetalDef {
  emoji: string;
  name: string;
  /** The currency it tilts toward, and by how much (added to the personality's base weight). */
  tilts: Currency;
  weight: number;
  /** Extra gift portions while filled. */
  portions: number;
  /** 💧 from the well to fill it. */
  waterCost: number;
}
export const PETALS: Record<PetalId, PetalDef> = {
  // [PLACEHOLDER: +20 to 🍯 (proposal); flat 6 💧 for +1½ portions for test 2 (D82, F1; care sim
  // 2026-12-10: the only point in the not-solved band for every profile at day 14). It doesn't scale
  // with the well; after test 2, F2 adds a second care.]
  water: { emoji: '💧', name: 'drink', tilts: 'honey', weight: 20, portions: 1.5, waterCost: 6 },
};
export const PETAL_IDS = Object.keys(PETALS) as PetalId[];

/**
 * Care (watering a kept plant's gift, D82) is off for test 2 (D95) while #55 redesigns it. Off: no
 * care shows, watering is refused, and a gift watered before keeps the size it earned. Tests turn it on.
 */
export const CARE = { enabled: false };
