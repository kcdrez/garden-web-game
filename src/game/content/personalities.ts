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
  // plain. [PLACEHOLDER: voices; the note is the developer's stand-in for Desmond]
  spicy: { name: 'Spicy', note: 'Says what they think · Gifts a bit of everything', odds: { coins: 34, honey: 33, notes: 33 }, bonus: {} },
};
/** The personalities the normal game rolls (spicy is the Meadow builds' only, FIRST_FRIEND.voices). */
export const PERSONALITY_IDS: PersonalityId[] = ['eager', 'generous'];

/**
 * A kept plant's voice (D50, speaking plants A): one line per moment and personality. Each is a list of variants; index 0 is the original line (dialogue variety, 2026-12-12; pick: variants.ts). `named` and
 * `intro` are the first meeting's two beats. `{name}` is their name. Without the quote marks (the
 * UI adds them). [PLACEHOLDER: the game designer's V2 script, the 13 essential lines plus the
 * softer napping line (KC, 2026-12-11)]
 */
export type VoiceLineId =
  | 'named' | 'intro' | 'firstGift' | 'watered' | 'grown' | 'ready' | 'roots' | 'napping' | 'paired' | 'hatched'
  | 'sprouted';
// Spicy's lines, and `sprouted` (the first-friend slice's S2), are Desmond's draft
// (first-friend proposal, "Draft lines") where she wrote one, else the developer's stand-in. [PLACEHOLDER: lines; names last]
export const VOICE: Record<VoiceLineId, Record<PersonalityId, string[]>> = {
  named: {
    generous: ['{name}. I like that. Thank you.', '{name}. That feels like mine already.', '{name}. What a kind thing to be called.', 'Thank you. {name} it is.', '{name}. I’ll wear it gladly.'],
    eager: ['{name}! That’s me!', '{name}! Say it again!', '{name}! Ooh, I’ve got a name now!', '{name}! Best word ever!', '{name}! I’m going to be so good at this!'],
    spicy: ['{name}? Fine. It’s growing on me.', '{name}. I’ve been called worse.', '{name}. Hm. Yes. That works.', 'Not bad. {name}, then.', '{name}. Don’t get used to my approval.'],
  },
  // The Meadow builds replace `intro` and `roots` (MEADOW_VOICE); these are the normal game's (Coins and Honey allowed).
  intro: {
    generous: ['I love to share, so my gifts are a bit of everything.'], eager: ['I can’t wait to grow! My gifts are mostly Coins or Honey.'],
    spicy: ['I’m the interesting one. You’ll see.'],
  },
  firstGift: {
    generous: ['That one’s for you. There’s more on the way.', 'This one’s for you. I hope it brightens things.', 'A little something I made. Take it, please.'],
    eager: ['I made that! Already starting the next one!', 'Got you something! Got you something!', 'Made it myself! Do you like it?'],
    spicy: ['Don’t make a fuss. It’s for you.', 'Here. Don’t say I never give you anything.', 'Take it. It’s nothing. It’s a lot, actually.'],
  },
  watered: {
    generous: ['Ahh, thank you. My next gift will be sweeter.', 'Mm, that’s just what I wanted. Thank you.', 'Oh, lovely. I feel it in my roots.'],
    eager: ['Ooh, cold! Next gift’s going to be sweet!', 'Splash! More! Kidding. Thanks!', 'Whoa, wet! Good wet!'],
    spicy: ['Cold! Warn a plant first.', 'Cold. But I’ll allow it.', 'Thanks. I was getting to it. Slowly.'],
  },
  grown: {
    generous: ['Look how tall I’ve grown.', 'I’ve stretched all the way up. Isn’t it lovely?', 'I feel so full of sun.', 'Taller, and still glad to see you.', 'Thank you for all this growing.'],
    eager: ['Look! Look how big I got!', 'Bigger! I got bigger!', 'Did you see that? I grew!', 'Top of the world! Nearly!', 'Whoa, I’m tall! Check me out!'],
    spicy: ['Taller than you expected, I bet.', 'Grown. As planned.', 'Look at that. Not bad for a sprout.', 'I’d say I look good. I’d be right.', 'Yes, I got tall. Don’t make it weird.'],
  },
  ready: {
    generous: ['I think I’m ready.', 'I believe it’s time, whenever you are.', 'I’m ready for somewhere new, if you are.', 'I’ve a feeling it’s my turn.', 'Take your time. But I’m ready.'],
    eager: ['I think I’m ready.', 'I’m ready! So ready!', 'Now? Is it now? I’m ready!', 'Ready, ready, ready!', 'Let’s go! Please? I’m ready!', 'I think I’m ready!'],
    spicy: ['I think I’m ready.', 'I think I’m ready. Obviously.', 'Ready. Don’t keep me waiting.', 'Any time now. I’m not tapping a leaf.', 'Ready when you finally are.', 'Yes, ready. Go on, then.'],
  },
  roots: {
    generous: ['So much room. Thank you for all of it.'], eager: ['Look at all this space! Roots, go!'], spicy: ['This spot will do. For now.'],
  },
  napping: {
    generous: ['A rest in the sun. Your gift is safe with me.', 'Resting a while. Everything’s kept safe.', 'Just a snooze in the sun. I’ll be back.'],
    eager: ['A rest in the sun. Your gift is safe with me.', 'A quick nap! Don’t start without me!', 'Resting my eyes. Quickly. Very quickly.', 'Napping! Only a little! Don’t go!'],
    spicy: ['A rest in the sun. Your gift is safe with me.', 'I’m not asleep. I’m resting my eyes.', 'Napping. Do not narrate.', 'A rest in the sun. Don’t gloat.'],
  },
  // Test 2's pairing and hatch (plan Step 8 §3). [PLACEHOLDER: the developer's stand-in until the game designer writes them]
  // [PLACEHOLDER: designer] D111: a bee visits them now (the spec's example line).
  paired: {
    generous: ['A bee! It tickles.', 'A visitor! How kind.', 'Hello, bee. Take what you like.'],
    eager: ['A bee! Wait and see!', 'Bzzz! Ooh, bzzz!', 'It’s a bee! It’s a bee!'],
    spicy: ['Careful, bee. Those are my good petals.', 'Bee. Mind the petals.', 'Hm. Hello, bee. You’re early.'],
  },
  hatched: {
    generous: ['Look what we made. Be gentle with them.', 'Oh, they’re beautiful. Hello, little one.', 'A new one. Isn’t that something.'],
    eager: ['It opened! Look, look!', 'It popped! Come see!', 'Hatched! There’s a new one! Look!'],
    spicy: ['Obviously they take after me.', 'Yes. That’s mine. Ours. Ahem.', 'Not bad. Family resemblance, naturally.'],
  },
  // S2: their first words, at sprout, before they have a name (Desmond's example for spicy).
  sprouted: {
    generous: ['Oh, hello. Is there room in the sun for me too?', 'Oh, hello. I think I’m going to like it here.', 'Hello, little world. Be gentle with me?', 'Oh! Sun. Thank you for that.', 'Hello. I’ll try to be worth the wait.'],
    eager: ['Hi! Hi! Am I big yet?', 'I’m up! I’m up! What’s next?', 'Hello! Is that the sky? It’s huge!', 'First! I’m first! Right?', 'Hi! Can I grow now? Now?'],
    spicy: ['Ha. Took you long enough to plant me.', 'Oh good, a view. Mostly dirt, though.', 'Up already. You’re welcome.', 'Hm. Bright out here.', 'Hello. I’ll reserve judgement.'],
  },
};

/**
 * Lens lines (D298, the lens lines proposal): a plain-looking friend tells what they carry, once. `{pattern}` is a
 * CARRIES_WORD. [PLACEHOLDER: 3 waterings, Desmond; a feel number] [PLACEHOLDER: lines and words, Desmond; names last]
 */
export const LENS_LINES = { afterWaterings: 3 };
export const CARRIES_VOICE: Record<PersonalityId, string[]> = {
  generous: [
    'I wasn’t going to say, but I think there’s some {pattern} in my family.', 'There’s a little {pattern} that runs in my family.',
    'My family has some {pattern}. I thought you’d like to know.', 'I carry a bit of {pattern}, you see.', 'Some {pattern} in my family. I’m a little proud of it.',
  ],
  eager: [
    'Oh! A secret! There’s some {pattern} in my family!', 'Guess what! {pattern} in my family!', 'Shh, don’t tell! Some {pattern} in my family!',
    'I know a thing! There’s {pattern} in my family!', 'Secret! Some {pattern} in my family!',
  ],
  spicy: [
    'Fine, I’ll tell you. Some {pattern} in my family. Don’t act so surprised.', 'Some {pattern} in my family. Yes, really.',
    'Since you’re so curious: {pattern}, in my family.', 'There’s {pattern} in my family. Make of that what you will.', 'Some {pattern} in the family. I could say more. I won’t.',
  ],
};
export const CARRIES_WORD: Record<Exclude<PatternId, 'plain'>, string> = {
  spots: 'spots', stripes: 'stripes', rings: 'rings', patches: 'patches', dipped: 'dipped petals',
};
/** A plain-looking friend with nothing hidden (the proposal's optional set, adopted by D298). */
export const ALL_OF_ME_VOICE: Record<PersonalityId, string[]> = {
  generous: ['What you see is all of me.', 'Nothing hidden. Just me, happily.', 'No family secrets here. Only me.'],
  eager: ['I’m just me! All of me!', 'No secrets! Just me!', 'Nothing hidden! Ask me!'],
  spicy: ['No secrets. I’m exactly this interesting.', 'Nothing up my leaves.', 'What you see is what you get. Lucky you.'],
};

/**
 * The Meadow builds' lines over VOICE (mode.ts): no Coins or Honey in any Meadow line (the first-friend brief), so the
 * intro is Desmond's Meadow row; a friend moves to the Meadow when they flower (R2), so `roots` is her Flower row.
 * [PLACEHOLDER: lines; names last]
 */
export const MEADOW_VOICE: Partial<Record<VoiceLineId, Record<PersonalityId, string[]>>> = {
  intro: {
    generous: ['I’ll share anything. Mostly the sun.', 'There’s always enough to go around. I’ll show you.', 'I like sharing. It makes me grow.', 'Whatever I have, you’re welcome to it.', 'I’m the one who hands things out. Gently.'],
    eager: ['I want to be big already!', 'Ready when you are! Actually, ready now!', 'I’m the quick one. Watch me go!', 'Is it time yet? It’s always time!', 'Big plans! Tiny me. Not for long!'],
    spicy: ['I’m the interesting one. You’ll see.', 'I say what I think. Sorry in advance.', 'Don’t expect sweet. Expect right.', 'I’m the odd one in the row. On purpose.', 'Ask me anything. I’ll answer. Probably.'],
  },
  roots: {
    generous: ['Oh. I’m a flower now.', 'A flower. Imagine that.', 'So many petals. Thank you for them.', 'I bloomed. It feels like a hug.', 'Look at me, all open.'],
    eager: ['I flowered! Who’s next?', 'Flower! I’m a flower! Wow!', 'Petals! Look at my petals!', 'I bloomed! Can I do it again?', 'Open! All open! Hello, meadow!'],
    spicy: ['Took me long enough. Worth it, though.', 'Flower. Fine. I’ll allow it.', 'Yes, I bloomed. Yes, I’m smug.', 'Petals out. Try to keep up.', 'There. Happy now? I am.'],
  },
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
