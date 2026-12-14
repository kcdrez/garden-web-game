# Elder voices: three old friends who stay all game (2026-12-13)

Direction (KC, 2026-12-13): the elders "always felt flat". Small, KC asked directly, so there is no brief. Draft by Desmond.
Context: D204 (pick one elder), D237 (Old Rowan red/spicy, Old Linden yellow/eager, Old Yew blue/generous), D243 (a child's bloom earns the gift), S3 (parents greet), dialogue variety A2 ([proposal](2026-12-12-dialogue-variety.md)). All lines `[PLACEHOLDER: lines; names last]`. No Coins or Honey, no numbers, in any line (checked).

## Why they're flat
- A2 varies a line by friend name plus the order of same-personality friends. An elder has one name and order 0, so A2 always picks the same variant. Variety between friends does nothing here.
- The long-stay moment is `given` (after the pick or the gift). It reuses the Meadow `intro`, which says "I'm the one who hands things out", a line for a friend still growing up, not an old friend who has watched the Meadow. That is the line heard most often, and it is the flattest.
- `pickMe` and `promise` are developer stand-ins, and `greeting` is one line each.

## 1. Rotation: three options

- **R1, per visit (or per day).** Pick = hash of [elder, moment, visit key], like A2, but the key is the visit: a module-level constant set when the page loads (or the clock's day number). Stable inside a visit, so no flicker; new next time you come back.
  - Pros: tiny, pure, gives fresh lines on every return.
  - Cons: it is random, not about you; a long single sitting hears one line per elder.
  - Save change: **none.**
- **R2, by your history with them.** Lines are tiered by what has happened: gift earned just now, a child of theirs bloomed (once, then "a few", then "many"), you pick them often. Same line until the tier changes.
  - Pros: this is the "old friend" feel: they notice what you did. Rewards play, no punishment.
  - Cons: nothing changes between milestones, so a quiet session still hears one line; more careful writing per tier.
  - Save change: **probably none.** Bloomed children of an elder should be derivable from the family tree (`familyMembers`, parents, bloom state); Devin confirms. If not, one optional counter per elder on `gardener` (additive, old saves read as 0).
- **R3, both: history picks the tier, the visit picks the line inside it.** Two tiers (see section 3, "old friends" lines): new friends (until `[PLACEHOLDER: 2 of their children bloomed]`), then old friends. Within a tier, R1's per-visit pick.
  - Pros: fresh every visit and it grows with you. Costs about 2 extra lines per elder.
  - Cons: the most to build; only worth it if the tier is cheap to derive (R2's note).
  - Save change: same as R2.

**Recommendation: R3 if Devin confirms the bloom count is derivable; otherwise R1 now and R2's tier later.** R1 alone already fixes "same line forever" at no save cost, so it is the safe first step. Pushback: `pickMe` and `promise` are heard in the first minutes only, so R1 matters most for `given`; I wrote the `given` set to carry the weight.

## 2. The elders as people

*(Revised for KC, 2026-12-13: they/them for all three, "garden" only, and they grew up in another garden and are visiting this one.)*

- **Old Rowan (red, spicy).** The grumpy old relative, visiting from the garden they grew up in. Proud of their red, claims the sunny spot, and complains in order to say they care. Always the one who "wasn't waiting". Soft where it counts; never cruel (the 24-hour huff is theirs too).
- **Old Linden (yellow, eager).** The oldest and youngest at once: decades old and still the first to ask "is it time?". Everything is news, they want to hear all of it, and they can't keep a secret about a gift.
- **Old Yew (blue, generous).** The quiet grandparent. Slow, never in a hurry, a place by them always kept warm. Their kindness is plain, not sugary: they say less than the others, and mean all of it.

All three grew up in another garden and are visiting this one for good: they compare it with "back home" and speak of "this garden", which also keeps them from sounding like friends you raised.

## 3. Lines

Order: Rowan / Linden / Yew. `|` separates variants. Variant 1 of `pickMe`, `promise`, `greeting` is today's line.

**pickMe** (tapped at the first choice; 5 each)
- Rowan: Me. Obviously me. Mine come out with opinions. | Pick me and you’ll never be bored. Annoyed, maybe. Never bored. | Go on, then. Best red in any garden I’ve visited, and I’ll say so. | Careful. Mine talk back. | Finally, someone with taste.
- Linden: Pick me! Pick me! Mine grow so fast! | Me! Me! I’ve been ready since breakfast! | Mine’s the sunniest, I promise! Pick me! | Oh, I’ll be so good at this! Well, mine will! | Ooh, you’re looking at me! Are you looking at me?
- Yew: If you like, dear. I’d be glad to. | Mine’s a quiet one, but it’s good company. | Take your time. There’s no wrong seed here. | I’d be honoured. Mine will keep you company. | Whichever you choose, I’ll be glad. If it’s mine, a little gladder.

**promise** (a waiting elder: "raise one of mine"; 5 each)
- Rowan: Raise one of mine, and I’ll give you something worth having. | Grow one of mine up and I’ll hand over a seed of my own. Don’t dawdle. | I’m not saying I’m waiting. I’m waiting. | Get one of mine to flower. Then we’ll talk. | Don’t mind me. Just standing here, being worth choosing.
- Linden: Raise one of mine, and you get one of my very own! | When one of mine blooms, I get to give you something! Hurry! Or don’t! Hurry! | Any time! I’ll be right here! Not moving! Mostly! | One of mine, flowering, and my seed is yours! I can’t wait! | Psst. I’ve got something for you. Just raise one of mine first!
- Yew: When one of mine flowers for you, dear, this is yours. | No hurry. I’ve kept a place warm. | I’ve something for you, once one of mine has flowered. It’ll keep. | Whenever it suits you. Raise one of mine, and it’s yours. | A seed, set aside. It’s not going anywhere. Neither am I.

**given** (its own set; the elder's seed is yours, picked or earned; 5 each)
- Rowan: Mine’s out there somewhere, being difficult. Good. | Go and see mine. I’ll be here. I’m in no hurry to go home. | A decent garden, this. Don’t tell them back home I said so. | Mine’s got my colour. Yours will do better. Possibly. | I’ve found the sunny spot. Guests get first pick, I’ve decided.
- Linden: Mine’s growing! I can tell! Can you tell? | Ooh, what’s everyone up to? Tell me everything! | I’ve visited so many gardens, and this is the best one! Isn’t it? | Have you seen mine lately? Go on! I’ll wait! Not long! | Back home it was never this busy! I love it!
- Yew: Mine’s in good hands. I can tell. | Sit a while, if you like. The garden will keep. | I’ve visited many gardens. This is a happy one. | There’s always room by me. | Everything I had to give is out there growing now. That’s a fine feeling.

**given, old friends** (R3 only; 2 each, said once a few of their children have bloomed)
- Rowan: Look at all that red going about. Mine’s everywhere. Insufferable. | I’ll admit it. You’re good at this. Once. Don’t ask twice.
- Linden: So many of mine! And they’re all so big! Look at them! | We’re a whole family now! Isn’t that the best?
- Yew: It’s a full garden now. I’m glad I got to see it. | Look how far we’ve come, you and I. Slowly, and well.

**greeting** (parent to named child; 4 each; a cross gets both, so no line says "only mine")
- Rowan: Look at that colour. That’s mine, that is. | Hm. Good petals. Good. | Not bad. Don’t tell anyone I said so. | Another one with my nerve, I hope.
- Linden: Welcome, little one! Grow fast! | Hello, hello! You’re here! | Oh, look at you! Look at you! | A new one! Hello, new one!
- Yew: Welcome, little one. | Hello, you. There’s a place in the sun for you. | There you are. We’ve been expecting you. | Welcome. You’re in good company.

### Beyond the brief: reactions (optional; a step further, each is a new trigger)
All warm, none guilt, so they respect "no punishment for missing a day".
- **A child of theirs blooms** (a quick toast, or the elder's card): Rowan: Mine flowered. Of course it did. | Don’t look at me, I’m not crying; it’s pollen. / Linden: Mine flowered! Mine flowered! Did you see?! | Petals! Look at its petals! / Yew: There it goes. Doesn’t it look lovely? | Oh, how nicely they’ve opened.
- **You come back after a while** (the existing 4-hour return; Rowan's huff at a day stays hers): Rowan: Oh. You’re back. Good. The sun was getting wasted. | There you are. Come look at the bee. / Linden: You’re back! You’re back! Tell me everything! | I saved my best news for you! / Yew: Welcome back. Your garden kept your place. I made sure. | There you are. The kettle’s on, so to speak.
- **One of their line's patterns shows up** (a friend of theirs wears `{pattern}`): Rowan: {pattern}? Mine started that. I’m sure of it. / Linden: Oh! Oh! {pattern}! That’s so us! / Yew: A bit of {pattern} in the family. Lovely.

## 4. Notes for Devin
- `src/game/content/firstFriend.ts`: `pickMe`, `promise`, `greeting` become `Record<PersonalityId, string[]>` (variants, variant 1 = today). Add `given: Record<PersonalityId, string[]>` and, for R3, `givenOld`. Reactions, if wanted, later as `elderReacts`.
- `src/ui/firstFriend/labels.ts`: `pickMeText`, `promiseText`, `greetingText` take the elder's name and a visit key and pick with `variantIndex(count, [name, moment, key])` (`src/game/variants.ts`; order 0, the elders' personalities are unique). New `givenText`. A tiny helper keeps the pick in one place.
- `src/ui/firstFriend/ElderLine.tsx`: the `given` branch calls `givenText`, no longer `voiceText('intro', …)`. `elderMoment.ts` is unchanged.
- The visit key (R1): a module constant at load, or the clock's day. R3's tier: count bloomed children of the elder from `familyMembers`; the threshold goes in `FIRST_FRIEND` `[PLACEHOLDER: 2 children bloomed]`.
- Check tests that compare an elder's exact string (e.g. `elderGifts.test.ts`, `meadowStart.test.ts`) before changing the shapes. The Meadow `intro` set stays for friends.
- Hand over the same greeting for crosses: both parents speak, so every `greeting` line must work beside another elder's.

## Playbook line (for Paige)
Elders now vary what they say per visit (and, if R3, as your history with them grows); the Meadow `intro` is no longer used for an elder. Nothing unlocks or hides differently.

## Discussion
(Pending.)

## Decision
**KC, 2026-12-13:** rotation **R3**, with **R2 as the backup** if R3 doesn't feel right in play. Lines and sketches good with small changes: no gendered words (they/them), "garden" only (the Meadow is archived), and the elders grew up in another garden and are visiting this one (sketches and lines above revised to match). The rest of the document is approved, the reactions included. Recorded as [D301](../open-questions.md).
