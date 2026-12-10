# A new friend's words: keep, stages, personality, gift, care, numbers

**Date:** 2026-12-11 · **By:** game designer · **For:** KC (PM scopes) · **Status:** proposal, KC decides
**Question:** [#36 in open-questions.md](../open-questions.md) (KC feedback #79, #82–#87, verbatim in [the L3 feedback log, batch 8](../ui/2026-12-09-kc-feedback-l3.md#batch-8-2026-12-11-main-6a479b4--build-48281ed-builder-chip-d37-clear-details-toast-b-plant-friends-test-1)), plus the older open call "Generous reads 'bigger harvest' but means 'sells for more'".
**Brief:** none for this question. The PM's #36 ask and KC's batch 8 stand in; the [B+ test brief](../briefs/2026-12-09-bplus-playable-test.md) gives the success line ("I kept this radish, they're Pip, they grew up and now they drink from my well and bring me honey"). PM: say if you want a separate brief.
**Related:** [B+ write-up](2026-12-09-plant-friends-bplus.md) (layered disclosure, gift label rule, petals) · [neutral language and names](2026-12-09-neutral-language-and-names.md) (Rooted, the Meadow, they/them, name step) · D5/D12 (master gardener at fixed points).
**UI side:** layout and length questions for the UI designer are at the end. All words are `[PLACEHOLDER]` until KC picks; KC's rule is names last, so the aim is *clear for test 1*, not final.

## KC's points, in KC's words
- "not sure if the 'let it stay, becomes a friend' makes sense. yes thats the theme but i think better wording for becomes a friend. also not sure if let it stay works either. again mechanically correct but feels off"
- "'💧 drink petal' capitalize" · "'🎁 a bit of everything' capitalize. '🎁 a bit of everything, extra ...' cut off."
- "'Grows up in' similar to others, not sure this is clear what this means. tutorial may fix it but should consider it now if its the right phrasing"
- "id like the personality to be highlighted better somehow. the first time you get one youre like 'oh its generous, what does that even mean both mechanically and thematically'"
- "'Gift size: 7 portions + 0.5 💧 = 7.5' what does this even mean? (not an answer to me, to the user)"
- "petals are not clear what they do, why you need them, or anything. its just a 'heres a buttonn to click who knows what it does'"

## What the build does today (facts the words must match)
I checked the rules, not just the copy, because three of KC's points come from copy that says something the game doesn't do.
1. **A personality does two things, and only one of them touches the friend in the plot.** It sets their **gift mix** (Eager 50/40/10, Generous 34/33/33 🪙/🍯/📖). Its **perk** (Eager grows ×0.85 the time, Generous sells ×1.15) applies only to **crops grown from their seeds** after they're rooted (`game/lineBonus.ts`). So "Generous: bigger harvest" is wrong twice: it's a sell price, and it isn't this plant's harvest at all. A new friend's perk is a *promise about their seeds*.
2. **Grown changes only looks in test 1** (`game/friends.ts:103`). So "Grows up in" counts down to nothing the player can do. The timer that matters is the one to "ready for the meadow".
3. **The petal is a one-off drink per gift.** 5 💧 from the well; until the gift ripens it adds +20 to 🍯's weight and +½ portion (≈ +7% size), then clears. On a Generous friend it flips the label from "a bit of everything" to "a bit of everything, extra honey", which is KC's cut-off label.
4. **"Portions" are an internal unit.** A gift is worth 0.8 h of the well's flow at the moment (`giftWater`), paid at 1 🍯 = 1 📖 = 12 🪙. At an early well of +20/hr that's about **192 🪙 or 16 🍯 or 16 📖**, and the drink adds about **1 🍯 (14 🪙)**.
5. **"Friend" is both the relationship and the first stage's name** (`stageText`), so "Eager radish · Friend" reads as a tautology, and "becomes a friend" restates the button.

## The writing rules (apply to every option)
- **Name first, *they* second, never "it"** for a friend (KC, neutral language). An unkept crop is "it"; the switch to a name is a small warm beat.
- **Verbs on buttons, results in the subline.** A button says what you do; its subline says what you get *and what it costs* (today's Let it stay hides the cost: the plot).
- **One word, one job.** "Grow" is for crops ("ready in"). "Friend" is the relationship, never a stage. "Petal" leaves player copy (it stays a design/code word for the mark on the tile). "Portion" never reaches the screen.
- **Glance, then More info** (B+ layered disclosure, KC round 8): the glance is enough to play; More info holds exact numbers in units the player already has (🪙 🍯 📖 💧, minutes, %). No weights that sum to 120, no undefined units.
- **Teach when it matters.** A perk about seeds is explained fully where seeds are (the line seeds button and a line crop), and promised once at the first meeting.
- **Capital first letter** on every label and chip.

---

## The shared set (no real fork; I recommend these whichever options KC picks)

### Stage words: Young → Grown → Rooted
"Friend" stops being a stage. A kept plant is **Young** (their art is smaller), then **Grown**, then **Rooted** in the Meadow (decided). The subline becomes identity only: **`Generous radish`**. The stage lives in the stage row (below), with what comes next.
- *Feels:* a life with chapters, not a status code. "Young" also makes the small art read as intended.
- *Con:* "Young pumpkin" for a pumpkin drawn at full crop size is a slight stretch; the smaller art carries it.

### The stage row (replaces "Grows up in")
One row, always the same shape: **where they are now · the next change and when**, naming the change in plain words.

| stage | row (glance) |
|---|---|
| Young | `🌱 Young · full-grown in 12m 25s` |
| Grown | `🌿 Grown · can move to the meadow in 2d 4h` |
| ready | the say line `"I think I'm ready."` and the Next step box (as built) |

Why this fixes KC's point: "grows up" sounded like the crop timer and didn't say what happens. "Full-grown" is a plant word with an obvious meaning, and the second row names the real destination. When Grown gains its verb later (neighbour influence), the Grown row gains a clause (`· helps the plots beside them`), same shape.

### Personality: one meaning in character, one in play
Each personality is shown as **a word, a character line, and what it means**. Glance lines (≤ ~40 characters each; UI checks):

| | character | gifts (now) | their seeds (later, once rooted) |
|---|---|---|---|
| **Generous** | Loves to share. | A mix of 🪙 🍯 📖 | Crops from their seeds sell for more |
| **Eager** | Can't wait to grow. | Mostly 🪙 and 🍯 | Crops from their seeds grow faster |
| *(later)* Sweet / Curious / Thrifty / Sunny | Has a sweet tooth. / Always learning. / Knows a good price. / Cheers up the neighbours. | Mostly 🍯 / 📖 / 🪙 / a mix | …make more 🍯 / …more 📖 / …sell for more 🪙 / *(gift only)* |

- **The perk text is fixed:** `PERSONALITIES[…].perk` becomes the seeds line ("crops from their seeds sell for more"), never "bigger harvest". This closes the open call.
- **Where it's taught:** (1) the first meeting, see the fork below; (2) a permanent one-line note under the subline in their details (`Loves to share · gifts a bit of everything`), so a returning player never needs the tutorial; (3) the seeds line repeats on the `Or take 3 🎃 seeds` button's subline in the Meadow (`Generous: their crops sell for more`), where it starts to matter.
- **First time per personality:** the first friend of each personality gets the full introduction and a `New` pill on the word; later friends of a known personality get the compact form. That is the "highlighted the first time" KC asked for, without repeating it on every friend.
- *Resembles:* Pokémon natures (a word shown when you catch one that shifts stats). *Different:* ours is said in plain words with a character line, shows its effect on the gift label you can see, and has no hidden stat table; the numbers are one tap away.

### Gift label: four short forms, capitalised
Same rule as today, shorter words, one sub-case merged:

| rule (rounded %, A ≥ B ≥ C) | today | new | example |
|---|---|---|---|
| A ≥ 60 | mostly honey | **Mostly honey** | a Sweet friend |
| C ≤ 15 | coins and honey | **Coins & honey** | Eager (50/40/10) |
| A − C ≤ 15 | a bit of everything | **Mixed** | Generous (34/33/33) |
| otherwise | a bit of everything, extra honey (and coins) | **Mixed, more honey** | Generous + water (28/44/28) |

The "…extra A and B" sub-case merges into **Mixed** (A − B ≤ 5 means the top two are nearly even, which "Mixed" already says; More info has the exact numbers). Longest form: `🎁 Mixed, more coins`, 19 characters with the emoji (today's longest is 44). **Show, don't tell:** watering a friend visibly flips their label (Eager: *Coins & honey* → *Honey & coins*; Generous: *Mixed* → *Mixed, more honey*), so the label itself teaches what watering does. *Fragile spot:* Generous + water sits at A − C = 16 against a threshold of 15; if the numbers move, the simulator or developer should check that watering still flips the label.

### More info: readable numbers
Keep the numbers layer (PM's pushback, B+ round 8), in the player's own units. Example, Generous radish, watered, well at +20/hr:

```
Gift chances   🪙 28% · 🍯 44% · 📖 28%
               Generous alone: 🪙 34% · 🍯 33% · 📖 33%. Watering adds to 🍯.
Gift size      192 🪙, or 16 🍯, or 16 📖, whichever it turns out to be
               Watering adds about 1 🍯. Sized from 48 minutes of your well's
               flow, so a bigger well means bigger gifts.
Generous       Crops from their seeds sell for ×1.15.
```
- Chances are shown **before and after** as two percent lines, a simple comparison instead of `50/40/10 → 💧 +20 🍯 → 42/50/8`.
- Size is the **amounts you'd actually get**, not portions. The well line explains why the number moves (and gives well upgrades a second, visible payoff, which is already the design).
- Eager's last line: `Crops from their seeds grow in ×0.85 the time`.
- A rooted friend's More info is the same minus the watering parts.

### Small words that follow
- Name step title stays `💛 What's their name?`; its button `💛 Stay` becomes **`💛 Keep`** (matches the keep button below).
- Toast `💛 Pip stays` → **`💛 Pip is staying`**.
- New line (D44/#77 already restyle it): `New: now you can keep one as a friend.` → **`Keep a plant as a friend instead of harvesting it.`** (with the `New` pill).

---

## Fork 1: the button that keeps a plant (#79)

### K1. "💛 Keep as a friend" (recommended)
- **Identity:** say the choice in the player's own word.
- **How it plays:** button `💛 Keep as a friend`, subline **`stays in this plot · brings gifts`**. Tapping opens the name step (as built).
- **What the player feels:** a clear trade at a glance: instead of coins now, a friend who stays and gives. The subline finally shows the cost (the plot) next to the reward.
- **Phase:** early (the first friend), and every keep after; no replayability effect on its own.
- **Pros:** "keep" is the opposite of "harvest", so it still says *the plant stays* (the PM's condition). It's already the word our own New line uses. "Friend" moves into the label, so the subline is free for cost and reward instead of restating it.
- **Cons:** loses the gentle, slightly odd charm of "Let it stay", which some may prefer. "Keep" could read as "keep the crop in your bag" for a second; "as a friend" settles it.
- **Size:** small (copy).

### K2. Keep "💛 Let it stay", fix the subline
- **How it plays:** button unchanged; subline **`gets a name, keeps this plot, brings gifts`**.
- **Pros:** KC's own phrase stays; the subline does the work KC found missing.
- **Cons:** KC said the verb "feels off" too, and this keeps it. "It" for a plant about to become a named friend sits on the edge of the they/them rule (fine before naming, but it's the very button that names them).
- **Size:** small.

*Not proposed:* "Befriend" (game-y), "Let it grow on" (a real gardening term, but most players won't know it).

---

## Fork 2: who teaches what a friend is (#85, the first meeting)

### V1. Plain labels, with a personality card at naming (recommended)
- **Identity:** the details explain themselves; the first meeting shows who they are before you name them.
- **How it plays:** the name step shows the face, **`Generous radish`** with the `New` pill if it's the first Generous, the character line and the gifts line (`Loves to share. Gifts: a mix of 🪙 🍯 📖.`), and one line of promise (`Later, crops from their seeds sell for more.`), then the name field (suggestion prefilled) and `💛 Keep`. After that, every friend line is a plain label as in the shared set.
- **What the player feels:** "oh, a Generous one, I'll call them Penny." Identity first, name second, literally in that order on screen.
- **Phase:** early (first friends); replayability comes from meeting new personalities (6 planned), each introduced once.
- **Pros:** works with no tutorial and for a player returning weeks later; one screen, already built (the name step), just more lines. The master gardener can add one line at the first keep (D12 fixed point): *"Every friend has their own nature. It shapes their gifts, and one day the crops from their seeds."*
- **Cons:** a wordier name step on a 390px phone (UI checks). It explains rather than shows, though the label flip on watering shows.
- **Size:** small.

### V2 (bold). The friend speaks for themselves
- **Identity:** breaks the assumption that labels teach. The friend's own voice carries character and wants; labels keep only the numbers.
- **How it plays:** extends the one voice line we already have (`"I think I'm ready."`). After you name them, their details open with an intro in their voice, by personality: Generous: *"I'm Pip! I like to share, so my gifts are a bit of everything."* Eager: *"I'm Pip! I can't wait to grow, and I mostly bring coins and honey."* Watering gets a thank-you: *"Ahh. My next gift will be sweeter."* Full-grown: *"Look how big I got!"* A few lines per personality, rotated so they don't go stale. Every line has a plain label under or beside it with the mechanic, so nothing depends on reading the quote.
- **What the player feels:** the heart of the game in its strongest form: the plant tells you who they are. Character shown, not described.
- **Phase:** all phases; replayability through personality voices (and, later, quirks as bond rises, which the B+ design already plans).
- **Pros:** the warmest option; turns the personality into a character instead of a stat; makes the "first time" moment memorable without a tutorial.
- **Cons:** content cost grows with every personality and stage (writing, not code). **A risk to guard:** a friend who *asks* ("I'm thirsty!") turns into a needy pet and a guilt nudge, which our no-nagging rule bans; lines may thank, describe or hint, never ask or complain. Voice lines also take popover space the UI designer may not have.
- *Resembles:* Animal Crossing villagers' chatter, Tamagotchi. *Different:* every line is tied to the plant's real state (what their gift will be, what watering did), so the voice *is* the teaching, and nothing they say ever declines or demands.
- **Size:** small to medium (writing).

---

## Fork 3: petals (#82, #87)

One line *can* explain the petal, once it's called what it is: **a drink**. Water becomes nectar, so the next gift comes out sweeter (more 🍯) and a little bigger. So hiding isn't required to explain it; the real question is *when* it should appear.

The words, for P1 and P2:
- Box title **`Care`**. Row: **`💧 Water Pip`**, button **`Water · 5 💧`**. Under it: **`Their next gift: a little bigger and sweeter (more 🍯).`**
- Watered: **`✓ Watered`** and **`Until their gift ripens: a little bigger, more 🍯.`** The gift label beside it has already flipped (see the shared set).
- Blocked: `Need 5 💧` (as now), `Collect their gift first` (as now).
- The tile's corner mark stays petal-shaped (UI designer); its name for screen readers is `watered` / `not watered`.
- Later care kinds keep the verb pattern: 🌱 **Feed** (compost → more 🪙), 😊 **company** (a neighbour they like → more 📖). "Petal" stays the design word for the three-part mark that shows which care they've had.
- *Why "water" and not "give a drink":* rooted friends in the Meadow are "💧 drinking" all the time (their upkeep). "Water" is the gardener's own verb for a plant and keeps the young friend's one-off care apart from a rooted friend's drinking.

### P1. Watering from the first meeting
- **How it plays:** as built, with the new words.
- **Pros:** no change to rules; the friend has a verb from minute one (choices over passive effects).
- **Cons:** the first meeting already carries a name, a personality, a gift and a stage timer; a fifth thing is a lot, and that crowding is part of why KC read it as "a button to click, who knows what it does".
- **Size:** small (copy).

### P2. Watering appears after their first gift (recommended)
- **How it plays:** same words. The Care box (and the corner mark) appears once you've collected that friend's **first gift**, with the `New` pill the first time ever. Until then the details show name, personality, gift and stage.
- **What the player feels:** meet them; come back to their first gift ("oh, they brought honey!"); *then* learn you can help the next one. Each visit adds one thing (D26's "one new thing at a time").
- **Phase:** early; it gives the second check-in with a friend its own small new beat.
- **Pros:** a player meets watering knowing what a gift is, so "bigger and sweeter" means something. Order only, no new rule (KISS).
- **Cons:** the first 12 h (design pace) of a friend's life have no verb; per friend, or only for the first friend ever? I'd say **only the first friend ever**: once you know watering, every later friend shows it from the start.
- **Size:** small.

### P3 (bold). No watering in test 1
- **Identity:** cut the lone petal until all three care kinds can arrive together.
- **How it plays:** test 1 friends have no Care box; gifts are personality only. Care returns as a set (water, feed, company) when soil and placement are built, where three marks on a flower shape explain each other.
- **Pros:** the friend screen gets simpler at once; one petal alone can't show the "flower of care" idea the name came from. The numbers also say watering barely pays today (below).
- **Cons:** a young friend becomes passive: nothing to *do* for them for days, against "choices over passive effects" and the brief's "care". It also hides the 🍯 lean, the only way to steer a gift. I wouldn't pick it; it's here because it's the honest version of "hide petals".
- **Size:** small (removal).

**A balance note for the PM and simulator (not a decision):** at an early well of +20/hr, watering costs **5 💧** and adds about **1 💧's worth** to the gift (½ of 7 portions of a 0.8 h gift = about 1.1 💧). For players whose well spills (casual and regular, round 13), the 5 💧 is free in practice; for water-bound players it's a small loss whose only payoff is the 🍯 lean. Once More info shows "Watering adds about 1 🍯", players will see it too. Numbers-only options to sim if KC wants watering to feel worth it: fill cost `[5 → 2]` 💧, or a bigger share per watering `[½ → 1]` portion (check it against round 12's "three cared-for petals never outearn a crop"); not a new rule.

---

## Before → after (for the developer, once KC picks; recommended options shown)

| where | today | after |
|---|---|---|
| `garden/LetItStayButton.tsx` | 💛 Let it stay · becomes a friend: a name and gifts | 💛 Keep as a friend · stays in this plot · brings gifts |
| `garden/NameFriendStep.tsx` | 💛 What's their name? · [name] · 💛 Stay | face · **Generous radish** (New) · Loves to share. Gifts: a mix of 🪙 🍯 📖. · Later, crops from their seeds sell for more. · [name] · 💛 Keep |
| `actions/messages.ts` stayMessage | 💛 Pip stays | 💛 Pip is staying |
| `garden/labels.ts` NEW_CHOICE_LINE.stay | New: now you can keep one as a friend. | (New pill) Keep a plant as a friend instead of harvesting it. |
| `friends/labels.ts` friendSubline | Eager radish · Friend | Eager radish |
| new line under the subline | – | Can't wait to grow · gifts mostly 🪙 and 🍯 |
| `friends/labels.ts` nextStageRow | Grows up in 12m 25s / Ready to put down roots in 2d | 🌱 Young · full-grown in 12m 25s / 🌿 Grown · can move to the meadow in 2d 4h |
| `content.ts` PERSONALITIES perk | grows faster / bigger harvest | crops from their seeds grow faster / crops from their seeds sell for more |
| `game/gifts.ts` giftLabel | mostly honey / coins and honey / a bit of everything / a bit of everything, extra honey (and coins) | Mostly honey / Coins & honey / Mixed / Mixed, more honey |
| `friends/PetalBox.tsx`, `content.ts` PETALS.water.name | Petals · 💧 drink petal · Fill · 5 💧 · Fill it: their next gift leans to 🍯 and grows a little. | Care · 💧 Water Pip · Water · 5 💧 · Their next gift: a little bigger and sweeter (more 🍯). (P2: shown after the first friend's first gift) |
| `actions/messages.ts` petalMessage | 💧 Pip's drink petal is filled. | 💧 Pip is watered. |
| `friends/GiftDetailsView.tsx` | Gift odds 🪙/🍯/📖: Eager 50/40/10 → 💧 +20 🍯 → 42/50/8 % · Gift size: 7 portions + 0.5 💧 = 7.5 | the four More info lines above |
| `friends/labels.ts` perkText | Eager: grows faster | Eager: crops from their seeds grow in ×0.85 the time |
| `mothers/labels.ts` lineSeedsButtonText subline | Pip's pouch: 2 of 5 | Pip's pouch: 2 of 5 · Generous: their crops sell for more |

Not changed: `"I think I'm ready."`, Next step text, `🌳 Put down roots`, Meadow states and the Rooted subline (already aligned with Young / Grown / Rooted).

## Master gardener (optional, D12 fixed points, each said once)
If the guide exists by then, three lines carry first-time teaching; every label above still stands without them:
1. First keep: *"Every friend has their own nature. It shapes their gifts, and one day the crops from their seeds."*
2. First gift collected (with P2): *"A little water makes the next gift sweeter."*
3. First friend ready: *"When they're ready, they can put down roots in the meadow and free up the plot."*

## Monetization
Nothing here is a paid extra. (Personality voice packs under V2 would be one, but selling a friend's voice is selling their character; I'd not log it unless KC wants it on the list.)

## Recommendation
**The shared set + K1 + V1 + P2.**
- **K1 "Keep as a friend"** says the choice in the player's word and shows the cost (the plot) next to the reward.
- **V1** fixes the personality where it's born: you see who they are, in character and in play, *before* you name them. The perk text stops lying ("bigger harvest" → "crops from their seeds sell for more").
- **P2** answers "who knows what it does" twice: a verb with a one-line reason ("Water Pip: their next gift is a little bigger and sweeter"), arriving one visit later, when "gift" already means something. The gift label flip shows the effect without a word.
- The stage row and readable More info are needed under every option.
- I'd keep **V2's voice** in reserve and borrow one piece now only if KC wants more warmth: the watered thank-you line, which costs one string.

## Pushback on the question
- **Two of the seven points are rule facts, not copy.** "Grows up in" is unclear partly because Grown does nothing in test 1, and "Generous" is unclear partly because its perk only exists for crops from their seeds. Better words help, but KC should know that the first friend's personality has *no effect you can see* except the gift label until they're rooted and you plant their seeds. If that feels thin in play, the fix is the planned Grown verb (neighbour influence, out of test 1), not more words.
- **"Hide petals" isn't needed for clarity** once the petal is called a drink; it's a pacing question, which P2 answers with order only.
- **Watering may not be worth its water** for active players (balance note above). Better words will make that visible, which is honest, but the simulator should look before KC judges watering in play.

## Questions for KC
1. Keep button: **K1 "Keep as a friend"** or K2 "Let it stay" with the new subline?
2. First meeting: **V1 plain labels with a personality card** or V2 the friend speaks (bold)?
3. Petals: **P2 watering appears after the first friend's first gift**, P1 from the start, or P3 none in test 1?
4. Stage words **Young → Grown → Rooted**, with "Friend" kept for the relationship only?
5. Should the simulator check whether watering is worth 5 💧 (numbers only)?

## Questions for the UI designer
1. **Gift label in the details chip:** longest new form is `🎁 Mixed, more coins` (19 characters) beside `ripe in 4h 48m` at 390px. Does it fit on one row? If not, the emoji fallback is `🎁 Mixed · more 🪙`.
2. **Name step:** it now holds a face, the personality word (+ `New` pill), two short lines and the name field (which #81 already moves to its own row). How is the personality highlighted (a ribbon, a badge, a tinted line)? It's the moment KC asked to "highlight better".
3. **Personality note under the subline** (`Loves to share · gifts a bit of everything`): one muted line in the details head, or a tap on the personality word that opens it?
4. **Stage row:** text (`🌱 Young · full-grown in 12m 25s`) or a small three-step strip (Young → Grown → Meadow) with the current step marked and the time beside it?
5. **Keep button subline** `stays in this plot · brings gifts` on a wide button at 390px, with the `New` pill (#78 already moves the pill off the label).
6. **Care box:** does the tile's corner mark stay petal-shaped, and is "Care" the right box title next to "Pip's gift"? Under P2 the mark appears only after the first gift.
7. **More info:** four short lines with a label column (`Gift chances`, `Gift size`, `Generous`), or plain sentences?

## Discussion

### 2026-12-11 · KC's answers, round 1
- **Watering:** P2, yes (Care appears after the first friend's first gift).
- **Stages:** Young → Grown → Rooted, "fine for now, I'll try it".
- **Keep button:** "I'm not sure I like the friend language inside of the game, so I don't really like either [K1 'Keep as a friend' or K2 'Let it stay']."
- **First meeting:** "I like the bolder option (V2, the friend speaks) but need to see mocks for it. That makes it more personal."

K1 and K2 are both out. Below: (1) vocabularies with no "friend" on screen, (2) the V2 script for the UI designer's mocks.

### 2026-12-11 · Designer reply 1: words without "friend"

**I agree with KC, and I think it's the stronger design.** The heart is plants that *feel like* friends. A label that says "friend" tells the player how to feel; a plant with a name, a voice and gifts shows it. KC's two answers fit together: **the plant says the warm things (V2), so the screen can say plain things.** "Friend" stays a design and code word (like "petal"), never on screen.

**What changes in every option below:**
- On screen, a kept plant is **their name** first, then **they**. When a group word can't be avoided, use **"everyone in the meadow"**, "each one", or "no one", never "friends".
- Every string that says "friend" today, or did in this proposal, gets rewritten: the keep button, the New line, the master gardener lines, the Meadow's well row, "the next friend to put down roots", the error texts.
- The stage row stays as decided: `🌱 Young · full-grown in 12m 25s` → `🌿 Grown · can move to the meadow in 2d 4h` → Rooted.

#### W1. "Keep", and then just their name (recommended)
- **Identity:** harvest or keep: two plain verbs, side by side. After that, the plant only has a name.
- **How it plays:** the ripe crop shows `Harvest` and `💛 Keep this radish`. Keeping opens the name step. After that, no noun for what they are: the name, the kind, the stage.
- **What the player feels:** a clear trade ("coins now, or this radish stays"), then a small surprise when the plant turns out to be someone (the V2 reveal). The warmth comes from them, not from the label.
- **Phase:** early (first keep) and every keep after. Replayability comes from the voices, not from these words.
- **Pros:** "keep" is the opposite of "harvest", so it's a simple comparison you can read at a glance. It says that the plant stays, which was the PM's condition on K1. It has no category word to be wrong about, and it suits every kind of plant (a pumpkin, a mint, a tree).
- **Cons:** plain, close to cold, if V2 isn't built. There's no plural noun, so group lines need "everyone" or "each one" (it's doable; see the strings). "Keep" can read as "put it in my bag" for half a second; "this radish" and the subline settle it.
- *Resembles:* nothing in particular. "Keep or sell" choices are common, but there the kept thing doesn't become a someone.
- **Size:** small (copy).

| where | string |
|---|---|
| keep button | `💛 Keep this radish` |
| its subline | `stays in this plot · gets a name · brings gifts` |
| New line (with the `New` pill) | `Keep a plant instead of harvesting it. They'll get a name and bring gifts.` |
| name step | `💛 What's their name?` · [name] · `💛 Keep` |
| toast | `💛 Pip is staying` |
| details head | **`Pip`** / `Generous radish` / `Loves to share · gifts a mix of 🪙 🍯 📖` / `🌱 Young · full-grown in 12m 25s` |
| put down roots subline | `to the meadow · 5 of 8 drinking` |
| Meadow heading | `🌳 The meadow` |
| Meadow card | **`Pip`** / `Generous radish · Rooted · 💧 Drinking` |
| well row | `Everyone in the meadow: 4 💧/hr each` |
| next to drink | `The next to put down roots will nap` / `The next one drinks` / `The next 2 drink` |
| errors | `No one there.` / `Only someone who's drinking can rest.` |
| master gardener, first keep | *"Every plant you keep has their own nature. It shapes their gifts, and one day the crops from their seeds."* |

#### W2. "Perennial", a garden word for the kept plant
- **Identity:** give the kept plant a real gardening category: a perennial is a plant that stays.
- **How it plays:** `🌿 Keep as a perennial`. Kept plants are *perennials*; the Meadow is a perennial meadow (a real kind of planting).
- **What the player feels:** a gardener's pride, the feeling of learning the craft's words. It's calmer and less tender than W1 with V2.
- **Phase:** early; it reads more naturally in the mid game, once the Meadow holds several.
- **Pros:** it fixes the one gap in W1, the plural (`5 perennials drinking`). It's garden-native and carries "lasting". It has a nice echo with Rooted.
- **Cons:** it's jargon to many players. It's botanically wrong for a radish (an annual), which gardeners will notice. A perennial literally "comes back every year", which isn't our mechanic. It's a category, not an identity: "Pip, a perennial" is further from friend-feel than just "Pip". And it stacks: `Young perennial` sits beside `Generous radish`.
- *Resembles:* no game I know uses it as a status. That's partly because it's an odd fit.
- **Size:** small (copy).

| where | string |
|---|---|
| keep button | `🌿 Keep as a perennial` |
| its subline | `stays in this plot · gets a name · brings gifts` |
| New line | `Keep a plant as a perennial: they stay, get a name and bring gifts.` |
| details head | **`Pip`** / `Generous radish · perennial` / `Loves to share · gifts a mix of 🪙 🍯 📖` / `🌱 Young · full-grown in 12m 25s` |
| Meadow heading | `🌳 The meadow · 5 perennials` |
| Meadow card | **`Pip`** / `Generous radish · Rooted · 💧 Drinking` |
| well row | `Each perennial drinking: 4 💧/hr` |

#### W3 (bold). Naming *is* keeping
- **Identity:** breaks the assumption that there's a keep action at all. You don't keep a plant; you give them a name, and a plant with a name stays.
- **How it plays:** the ripe crop shows `Harvest` and `💛 Name this radish`. The button opens the name field directly (it's the same name step as today, just reached by a different verb). The word "keep" never appears. On screen, the only line between a crop and a someone is the name.
- **What the player feels:** the most personal option. The act that commits you is giving a name, and the first thing they do (under V2) is answer to it. It's the strongest pairing with V2.
- **Phase:** early; every naming is a small ceremony.
- **Pros:** identity first, in the most literal way. No category word at all. "Named" vs "unnamed" is visible state, with no comparison needed.
- **Cons:** "Name" doesn't say the trade. A player can fairly think "can I name it and still harvest it?", so the subline has to carry the cost (the harvest and the plot). That is the same kind of problem KC raised with "Let it stay": correct, but the verb hides the mechanic. It also makes harvesting a named plant unthinkable by design, which is fine today (you can't), but it closes that door forever.
- *Resembles:* naming pets or animals (Stardew's barn animals, Nintendogs). *Different:* there, naming comes after the commitment (you bought the animal). Here the naming *is* the commitment, and it costs the harvest.
- **Size:** small (copy). The name step loses its separate confirm verb.

| where | string |
|---|---|
| name button | `💛 Name this radish` |
| its subline | `instead of harvesting · they stay here and bring gifts` |
| New line | `Give a plant a name instead of harvesting it. They'll stay and bring gifts.` |
| name step | `💛 What's their name?` · [name] · `💛 That's them` |
| toast | `💛 Meet Pip` |
| details head, Meadow, well row | as W1 |

**Recommendation: W1, "Keep this radish", with no noun after that.** Harvest vs Keep is the clearest choice on the screen. It shows the trade without anyone having to explain it, and that clarity is what KC asked for on "Let it stay". The warmth W3 is after is real, but under V2 it arrives anyway, one tap later, in the plant's own voice ("Pip. I like that."). W1 lets each layer do one job: the button is plain, the plant is warm. I'd borrow one string from W3, the toast **`💛 Meet Pip`** instead of `Pip is staying`, because it costs nothing and it's the first moment the name is used. I'd skip W2: it's a nice word, but it's the wrong fact for a radish, and a category takes us further from "feels like a friend", not closer.

**A pushback on myself:** if V2 isn't built, or gets cut back, W1 is the coldest option here. In that case W3 is the better button, and the subline has to work harder.

### 2026-12-11 · Designer reply 2: V2 script for the mocks

**The voice rules (for writing and for review):**
- **They thank, describe or show; they never ask, want or complain.** No "I'm thirsty", no "Can we go?", no "I missed you", no "Where were you?", no "Don't…". A line must read as fine if the player never answers it and never comes back.
- **Only kept plants speak.** An unkept crop never talks, so harvesting never feels like silencing someone. (The task listed "I think I'm ready" first, but in the build it's the line for *ready for the meadow*, so it sits at that point in the order below.)
- **Every line is true.** It matches the plant's real state and the plain label beside it ("sweeter" means more 🍯 on the label). Nothing promises what the rules don't do. For example, Eager's gifts aren't faster, so no Eager line says they are.
- **The label carries the mechanic; the line carries the character.** Nothing depends on reading the quote.
- **Voices:** *Generous* is calm and warm, full sentences, often "for you". *Eager* is quick and bright, short bursts, exclamations, present tense. `{name}` is the player's chosen name. Everything is `[PLACEHOLDER]`.
- **When lines show:** once per moment per plant, and the first time ever they get the `New` treatment (UI designer). Repeat moments (every gift, every watering) rotate through their lines. Whether a line stays visible or fades is the UI designer's call.

**E = essential for the mock · N = nice-to-have**

| # | moment (trigger) | Generous | Eager | | plain label beside it (from the shared set) |
|---|---|---|---|---|---|
| 1 | **Named** (right after `💛 Keep`) | "{name}. I like that. Thank you." | "{name}! That's me!" | E | toast `💛 Meet {name}` |
| 2 | **Who they are** (details open the first time) | "I love to share, so my gifts are a bit of everything." | "I can't wait to grow! I mostly bring coins and honey." | E | `Generous radish` (+ `New`) · `Loves to share · gifts a mix of 🪙 🍯 📖` |
| 3 | **A promise about their seeds** (same screen, second line) | "One day, crops from my seeds will sell for more." | "One day, crops from my seeds will grow faster!" | N | More info: `Crops from their seeds sell for ×1.15` / `grow in ×0.85 the time` |
| 4 | **Gift almost ripe** (last stretch of the first gift timer) | "Something's nearly ready for you." | "Almost… almost…" | N | `🎁 Mixed · ripe in 12m` |
| 5 | **First gift collected** | "That one's for you. There's more on the way." | "I made that! Already starting the next one!" | E | toast with the amount (`🎁 +16 🍯 from {name}`) |
| 5a | first gift, by what came out (replaces 5 when shown; shared by personalities) | 🪙 "Coins, all polished." · 🍯 "Honey! Still warm." · 📖 "A page of notes. I wrote what I learned." | | N (3 lines) | same toast |
| 6 | **Watered** (P2: from their second gift on) | "Ahh, thank you. My next gift will be sweeter." | "Ooh, cold! Next gift's going to be sweet!" | E | `✓ Watered` · `Until their gift ripens: a little bigger, more 🍯` · the gift label flips |
| 6a | watered, second line for rotation | "That's lovely. A little more honey next time." | "Wheee. More honey coming up!" | N | same |
| 7 | **Full-grown** (Young → Grown) | "Look how tall I've grown." | "Look! Look how big I got!" | E | `🌿 Grown · can move to the meadow in 2d 4h` |
| 8 | **Ready for the meadow** (as built) | "I think I'm ready." | "I think I'm ready!" | E (Eager variant N) | Next step box · `🌳 Put down roots` |
| 9 | **Moved to the meadow** (after `🌳 Put down roots`) | "So much room. Thank you for all of it." | "Look at all this space! Roots, go!" | E | toast `🌳 {name} put down roots in the meadow` · the plot frees up |
| 10 | **In the meadow, drinking** (card, first view) | "The water here is good. Gifts as always." | "Growing roots and gifts at the same time!" | N | `Generous radish · Rooted · 💧 Drinking` |
| 11 | **In the meadow, napping** (shared; must never sound sad) | "Napping in the sun. I'll wake when there's water." | | N | `😴 Napping` · existing state note |
| 12 | **Who they are, later personalities** (same slot as 2) | Sweet: "I have a sweet tooth. My gifts are mostly honey." · Curious: "I'm always learning. I mostly bring notes for your books." · Thrifty: "I know a good price. My gifts are mostly coins." · Sunny: "Everyone's day is better with a bit of sun. My gifts are a mix." | | N (4 lines) | the shared-set personality rows |

**Count: 30 voice lines.** (The plain labels and toasts aren't counted here.)
- **13 essential:** 2 lines each (Generous and Eager) for moments 1, 2, 5, 6, 7 and 9, plus the one shared line for moment 8. That's 12 new lines, plus "I think I'm ready.", which is already built.
- **17 nice-to-have:** 3: 2 · 4: 2 · 5a: 3 · 6a: 2 · 8, Eager's variant: 1 · 10: 2 · 11: 1 · 12: 4.

So the mock needs moments 1, 2, 5, 6, 7, 8 and 9. The other 17 lines can come later.

**Notes for the UI designer (questions, not layouts):**
- Moments 1 and 2 happen within seconds of each other. Do they share one bubble that changes, or show as two beats? This is the moment KC wants "more personal", so it's the one most worth mocking twice.
- Moment 6 has to sit next to the gift label flip, so the player sees the line and the label change together. The line says "sweeter"; the label shows it.
- Moment 9 happens as the plant leaves the plot, so it may need to show in the Meadow, or as a toast with their face.
- The napping line (11) is the riskiest for tone. If it reads as sad in the mock, cut it, and let the plain state note carry napping alone.

**Monetization:** still nothing to log. Selling voice packs would be selling a plant's character, as noted above. I'd keep that off the list unless KC asks.

### 2026-12-11 · Designer reply 3: the watering sim
**Sim:** [2026-12-11-watering-worth](../sim/2026-12-11-watering-worth.md). **KC:** "check the simulator's recommendation with the designer, and if agreed then go for it."

**I agree with all three parts: cost `[5 → 2 💧]`, keep ½ portion, Generous label threshold `[15 → 12]`.**
- The sim corrected my balance note: I said the well spills for casual and regular players, so 5 💧 is free. In the first two weeks it almost never spills (19% casual, 0% the others), so 5 💧 was a real loss for everyone. 2 💧 breaks even for every profile, so watering becomes a choice about the 🍯 lean, not a tax. That's what care should be.
- ½ portion, not 1: agreed. 1 portion makes it a sure win, so you'd water every time without thinking about it (a chore, a "solved" pick). And it does less than cutting the cost anyway.
- Threshold 12, not weight 25: agreed. It only changes a label rule, and the gift odds stay as they are. **One condition for later:** when Sunny ("a mix") is designed, its gift weights must keep A − C ≤ 12, or Sunny will show "Mixed, more …" before it's even watered.

**One change to the words, so the screen doesn't show a loss.** At 2 💧 the More info line "Watering adds about 1 🍯" reads like "pay 2, get 1", a comparison players will make without being asked. The real payoff is size *and* better odds of 🍯. Suggested line: **`Watering: about +1 to the gift, and better odds of 🍯.`** (UI to check the length.) Copy to update: `Water · 2 💧`, blocked `Need 2 💧`.

## Decision
**KC decision, 2026-12-11** ([D50](../open-questions.md)): **W1** ("Keep", then just their name; no "friend" on screen), **V2** (the plant speaks) as the UI designer's option A (voice in their details), first meeting in **two beats**, the softer napping line ("A nap in the sun. Your gift is safe with me."), watering **P2**, stages **Young → Grown → Rooted**. Watering 5 → 2 💧 if the game designer agrees with the simulator. Built first: the 13 essential lines (moments 1, 2, 5, 6, 7, 8, 9) plus the napping line; the other nice-to-have lines wait.
**PM decision, KC can override, 2026-12-11** ([D51](../open-questions.md)): speaking in the garden (option B) goes to Stretch. Rejected here: K1, K2 (both say "friend"), W2, W3, V1, P1, P3.
