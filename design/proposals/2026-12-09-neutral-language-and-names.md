# Neutral language, friend names and the "Study free" label

**Date:** 2026-12-09 · **By:** game designer · **For:** KC · **Status:** proposal, KC decides
**From:** KC's L3 feedback, batch 2, items #17, #18, #20 ([feedback file](../ui/2026-12-09-kc-feedback-l3.md))
**Brief:** none for this question; KC's feedback stands in. Related: [B+ test brief](../briefs/2026-12-09-bplus-playable-test.md) · [B+ write-up](2026-12-09-plant-friends-bplus.md) · [B+ test plan](../plans/2026-12-09-bplus-playable-test.md) · open question #28 (Let it stay acts at once, with Undo)

Nothing is renamed yet, in the B+ file or the code. All new words are `[PLACEHOLDER]` until KC picks.

## The questions, in KC's words
- **#17** "unsure about gendered plants. yes we're calling it mother but "keep her...". maybe rethink the whole mother thing as a label. ideally everything is neutral with they/them"
- **#20** "where do names after letting it stay come from? i thought user would make it"
- **#18** ""study free" seems unclear to me. need better label i think"

**Today:** stages Crop → Friend → Grown → **Mother** → Elder; graduated friends live in the **mother garden**; text says *she/her*. Names come at random from a 20-name list in `src/game/content.ts`, no rename (test plan: "picked at random, no rename in the test"). The Almanac's rail status says `Study free` when nothing is being studied.

---

## (a) A neutral name for the Mother stage and the mother garden

**What the word has to carry:** (1) warmth: this is an old friend, not a machine; (2) *settled for good*: they left the plot and won't come back; (3) *the start of a line*: line seeds come from them, and two of them can be **paired**; (4) pride: a milestone you reach ("my first …!"). "Parents" in the pairing rules is already neutral and can stay.

**One writing rule for every option** (KC: "they/them"): **name first, *they* second.** Say "Pip naps" or "Pip's gift" where a name fits; use *they/their/them* otherwise, with plural verbs ("they wake", not "they wakes"). Never "it" for a named friend. "It" is fine for an unnamed crop, and the switch from *it* to a name is itself a small, warm beat. When two friends share a sentence, use both names (as "Who rests instead?" already does).

### Option A1. **Rooted**, in **the Meadow**
- **Identity:** a friend who has put down roots for good.
- **How it plays:** stages read Crop → Friend → Grown → **Rooted** → Elder. The 🎓 Graduate button becomes **🌳 Put down roots** (subline: `moves to the meadow · 5 of 8 drinking`). The mother garden is **the Meadow**. Line seeds stay "Pip's line"; pairing is "pair two rooted friends". Toast: `🌳 Pip put down roots in the meadow.`
- **Player feels:** "Let it stay" grows into "put down roots": the same promise, deeper. "Roots" also means where a family comes from, so line seeds read naturally.
- **Phase:** mid game (~week 1–3 per kind). Replayability: unchanged; this is a word.
- **Pros:** garden-native; carries *settled* and *lineage* at once; a clear milestone verb; Rooted is an adjective, so it fits sublines (`Eager radish · Rooted · 😴 Napping`). **Cons:** no tidy plural noun ("5 rooted" is awkward), so text says "friends" or names; *Meadow* suggests wild growth while the canvas is an arranged grid (the UI designer can make it a tended meadow). Overlap: Stardew 1.6 has a "Meadowlands" farm type; ours is a place, not a farm map, so low risk.
- **Size:** small (words only).

### Option A2. **In bloom**, in **the Meadow**
- **Identity:** a grown friend flowers, and flowers make seeds.
- **How it plays:** Crop → Friend → Grown → **In bloom** → Elder. Graduating shows the plant flowering. Pairing becomes **cross-pollination**: the bees carry pollen between two blooming friends (a natural tie to the hive). Line seeds are what the flowers set.
- **Player feels:** surprise (a radish in flower?) and a real "this is what plants do" moment.
- **Phase:** mid and end game (pairing).
- **Pros:** the most botanically true; gives pairing a picture and a reason the hive matters. **Cons:** **collision**: "bloom" already means a flower crop's output (the reblooming sunflower in [first hybrids](2026-12-09-first-hybrids.md), and the hive takes flowers), so "a bloom" would mean two things; resting friends "in bloom" while not drinking reads oddly; asks for flowering art on every kind.
- **Size:** small for words; medium if every kind needs flowering art.

### Option A3. **Parent**, in **the family bed**
- **Identity:** the plain neutral swap.
- **How it plays:** Mother → Parent, mother garden → family bed, everything else as today.
- **Player feels:** clear at once; little extra warmth.
- **Pros:** zero learning; matches the existing "parents" in pairing. **Cons:** "parent" reads clinical in a cozy game, and "family bed" has an unfortunate human meaning; it names a role, not a friend.
- **Size:** small.

### Option A4 (bold). **No stage title at all**: the place carries it
- **Identity:** friends don't get a rank; they get a home.
- **How it plays:** stages are Crop → Friend → Grown → Elder. A ready Grown friend **moves to the Meadow** (button: `🏡 Move to the meadow`). In text they're just *Pip*, a *friend in the meadow*; in design docs, "meadow friends". Sublines say `Eager radish · Grown · in the meadow`.
- **Player feels:** this is a friend who moved house, not a unit that leveled up. The most "plants are friends".
- **Pros:** one fewer label (KC's "names last"); breaks the assumption that every phase needs a role word; no gender, no family metaphor to explain. **Cons:** loses the milestone word ("my first Mother!") that pride in progress leans on; the stage table gets a gap between Grown and Elder; docs and code need a working term anyway.
- **Size:** small.

**Recommendation for (a): A1, Rooted in the Meadow,** with the name-first writing rule. It keeps a milestone (pride), the verb "put down roots" continues "Let it stay", and "roots" carries the line meaning that "mother" did. A4 is a close second if KC finds a fourth stage word too many. I'd avoid A2 because of the "bloom" collision, and A3 because it's cold.

### Every gendered term, with its replacement (using A1)

**Player-facing text in code** (`src/ui`, `src/game` error strings; developer applies after KC decides):

| where | today | neutral (A1) |
|---|---|---|
| `ui/garden/LetItStayButton.tsx` | Let it stay · *Keep her as a friend: a name and gifts* | Let it stay · *becomes a friend: a name and gifts* |
| `ui/actions/messages.ts` letItStayQuestion (likely goes with #28's Undo) | She becomes a friend and gives gifts… | They become a friend and give gifts, but can't be harvested any more. |
| `ui/actions/messages.ts` graduateQuestion | Graduate X? She leaves this plot for the mother garden and keeps giving gifts there. | Put down roots? X leaves this plot for the meadow and keeps giving gifts there. |
| `ui/actions/friendActions.ts` toast | 🎓 X moved to the mother garden. | 🌳 X put down roots in the meadow. |
| `ui/friends/labels.ts` NEXT_STEP_TEXT | She can move to the mother garden. She keeps giving gifts there while she drinks, and frees this plot. | They can move to the meadow. They keep giving gifts there while they drink, and this plot frees up. |
| `ui/friends/labels.ts` stageText | Grown · ready to be a mother (in 3m) | Grown · ready to put down roots (in 3m) |
| `ui/friends/labels.ts` graduateSubline | to the mother garden · 5 of 8 drinking | to the meadow · 5 of 8 drinking |
| `ui/friends/labels.ts` petalEffectText | Her next gift leans to 🍯… / Fill it: her next gift… | Their next gift leans to 🍯… / Fill it: their next gift… |
| `ui/gifts/GiftBox.tsx` box title | Her gift | Pip's gift (name-first; fallback "Gift") |
| `ui/gifts/labels.ts` giftWhenText | paused while she naps / rests | paused while they nap / rest |
| `ui/mothers/labels.ts` STATE_NOTE napping | …so the newest mothers nap. She wakes on her own when a cup frees. | …so the newest arrivals nap. They wake on their own when a cup frees. |
| `ui/mothers/labels.ts` STATE_NOTE resting | Her gift waits where it was. | Their gift waits where it was. |
| `ui/mothers/labels.ts` motherSubline | Eager radish · Mother · 😴 Napping | Eager radish · Rooted · 😴 Napping |
| `ui/mothers/labels.ts` nextToDrinkText | the next mother to graduate naps / the next mother drinks / the next 2 mothers drink | the next friend to put down roots naps / the next friend drinks / the next 2 drink |
| `ui/mothers/MotherBody.tsx` | 💧 Wake her now | 💧 Wake Pip now (KC's own wording was "Wake her now"; name-first keeps its shape) |
| `ui/mothers/MotherGarden.tsx` heading, aria-label | 💛 Mother garden | 💛 The meadow |
| `ui/mothers/WellMothersRow.tsx` | Each drinking mother: 4 💧/hr | Each drinking friend: 4 💧/hr |
| `game/friends.ts` error | She is already staying. | They're already staying. |
| `game/harvest.ts`, `game/plots.ts` errors | She is staying as a friend. | They're staying as a friend. |
| `game/gifts.ts` error | Her gift is still ripening. | This gift is still ripening. |
| `game/petals.ts` reason | Collect her gift first | Collect their gift first |
| `game/mothers.ts`, `game/restSwitch.ts` errors | No mother there. / Only a drinking mother can rest instead. | No one there. / Only a friend who's drinking can rest instead. |
| mockups `design/ui/mockups/r2-desktop.html` | place "Mothers" | place "Meadow" (UI designer) |

**Not player-facing:** code comments ("her art", "her plot", ~40), type and file names (`Mother`, `mothers.ts`, `wellMothers`, `.mother-garden`, `data-action="collect-mother-gift"`), golden-test step names ("rest her", "wake her") and the save field `s.mothers`. Suggest renaming comments and identifiers in one `chore:` commit after KC decides, so docs and code speak the same words; the save field can keep its name, or rename with a migration (developer's call).

**Already neutral, keep:** Friend, Grown, Elder, personalities, "parents" (pairing), "Pip saved up for you" (B+ round 11 C), the cups line (`5 of 8 drinking`), "Who rests instead?".

**Design docs** (term-level; ~102 hits in the B+ file: ~25 *her*, ~11 *she*, ~66 *mother/mothers/mother garden*):

| term | replacement (A1) |
|---|---|
| Mother (stage name, stage table) | Rooted |
| a mother / mothers (the plants) | a rooted friend / rooted friends (or the friend's name) |
| mother garden | the Meadow |
| motherhood ("growing each plant to motherhood", line 227) | until they put down roots |
| Graduate her | Put down roots (verb) / graduate them |
| she / her / hers ("wakes on her own", "rest her any time", "a pairing beside her", "her line", "her colour") | they / them / their ("wake on their own", "rest them any time", "beside them", "their line", "their colour") |
| "Mother plant" (older [plant friends](2026-12-09-plant-friends.md) file, year-1 row) | rooted elder |
| Brief ("she's Pip, she grew up and now she drinks") and plan ("becomes a mother") | "they're Pip, they grew up and now they drink" · "puts down roots" (PM's files) |
| parent / parents | keep |

The B+ file is mid-edit by another designer (gift sizes), so this rename waits for KC and then goes in as one pass.

---

## (b) Where friend names come from

Constraint: open question #28 decided Let it stay **acts at once, with an Undo toast** (no "are you sure?" box). Core rule 2 also says a plant can be harvested "only until it's named", so naming is the moment of commitment.

### Option B1. **Name card at Let it stay** (suggested name prefilled)
- **Identity:** you name your friend at the moment you keep them.
- **How it plays:** tapping 💛 Let it stay opens a small card: the plant's face, its personality ("an *Eager* radish"), a name field prefilled with a suggestion, 🎲 for another suggestion, and **Stay**. One tap on Stay keeps the suggestion. Cancel = nothing happened, so no Undo needed here.
- **Player feels:** ownership at the exact moment of choosing; seeing the personality first lets the name fit ("identity first, names last").
- **Pros:** the clearest answer to KC's "I thought the user would make it"; still one extra tap at most. **Cons:** reopens #28 for this action (a card instead of act-at-once); a keyboard on a phone mid-harvest sweep can break flow.
- **Size:** small.

### Option B2. **Stays at once with a suggested name; name them right there** (recommended)
- **Identity:** kept now, named when you like, first chance right away.
- **How it plays:** Let it stay acts at once (as #28 decided). The toast says `💛 Pip is staying · ✏️ Name · Undo`. ✏️ (or tapping the new name ribbon) opens the name field, prefilled with "Pip", personality shown beside it. You can **rename any time** from their details (✏️ next to the name). No tap at all = they keep "Pip".
- **Player feels:** no friction for the quick player; the naming player gets the moment immediately and can fix a typo or a name that stopped fitting.
- **Pros:** respects #28; one tap still works; answers KC's question; rename fixes regret, never punishes it. **Cons:** some players will never see ✏️ and keep the suggestion (fine, but the name feels less theirs); two places to name from (toast and details).
- **Size:** small.

### Option B3. **Random only, with a story**
- **Identity:** the plant tells you their name.
- **How it plays:** as today, but the first line explains it: *"Hi! I'm Pip."* No field, no rename.
- **Pros:** zero UI; it answers "where does it come from?" with fiction. **Cons:** KC expected to name them; players lose an easy, free way to care. I wouldn't pick this.
- **Size:** small.

### Option B4 (bold). **Name them once you know them**
- **Identity:** a friend earns a name, after the first gift.
- **How it plays:** Let it stay acts at once; the new friend is "your Eager radish" until their **first gift**, which arrives with *"…what should I be called?"* and the name card (suggestion prefilled). The harvest lock (core rule 2) moves from "named" to "stayed".
- **Player feels:** anticipation and a real reason to come back; the name lands after getting to know them.
- **Pros:** "identity first, names last" made literal; a second warm beat in the first day. **Cons:** the first hours have no name (the brief's success line is "she's Pip" from the start); changes rule 2's wording; one more moment to build.
- **Size:** small to medium.

**Recommendation for (b): B2,** with rename any time. It keeps #28's act-at-once, so the one-tap player is untouched, and it gives KC's "user makes it" right at the moment of keeping. Add a 🎲 "another suggestion" in the name field.

**Smaller notes:**
- **The suggestion list** should read neutral too. Some current names read as girls' names (Clementine, Rosie, Poppy, Tilly, Hazel, Olive); swap those for object, food and nature words like the rest (Pip, Bean, Pebble, Button, Biscuit, Sprout, Nutmeg, Wren). `[PLACEHOLDER: list]`, names last.
- **Pronouns per friend** (she/he/they on the name card, default *they*) would let players who see "her radish" say so. KC asked for neutral everywhere, so I'm not recommending it; I'm raising it because some players will want it. Medium size (every line needs templates).
- **Later, with neighbours:** player-typed names will be seen by others and need a filter and a report button (PM, later). Name-tag cosmetics are already in the [monetization list](../monetization-ideas.md) ("name tags"); renaming itself should always be free (a paid rename would punish a typo).

---

## (c) A clearer label for "Study free"

Where: the Almanac's line in the place rail (`src/ui/panels/places.ts`) and the header slot in the mockups (`📖 Study free · Tap to study in the Almanac`). It means: nothing is being studied; you can start a chapter. Its busy form is `Studying · 12m`. Copy and layout belong to the UI designer (#18 is shared); these are options for the words.

| option | rail | header slot | for | against |
|---|---|---|---|---|
| **C1. Pick a chapter** (rec) | Pick a chapter | 📖 Pick a chapter · in the Almanac | says what to do; uses the Almanac's own word (every chapter costs honey) | reads oddly if no chapter is affordable (see question 5) |
| C2. Ready to study | Ready to study | 📖 Ready to study · Tap to pick a chapter | matches the Hive's "Ready to build" | "ready" elsewhere means something waits to be collected (crops, honey, gifts), so it may read as "study done" |
| C3. Not studying | Not studying | 📖 Not studying · Pick a chapter | plain state, pairs with "Studying · 12m" | a negative; sounds like something's wrong |
| C4. Nothing on the desk | Nothing on the desk | 📖 Desk is clear · Pick a chapter | the cozy voice of a study nook | cute but slower to read; invents a "desk" nobody has seen |

**Recommendation for (c): C1, "Pick a chapter".** It's an invitation, not a status code, and it tells a new player the Almanac's unit is a chapter.

---

## Recommendation (all three)
- **(a) A1:** the stage is **Rooted** (verb: *Put down roots*), the place is **the Meadow**; name first, *they/them* second, never "it" for a friend. A4 (no stage title) if KC wants fewer words.
- **(b) B2:** stays at once with a suggested name; `✏️ Name` in the toast; rename any time.
- **(c) C1:** "Pick a chapter".

**Pushback on the question:** #17 is bigger than a find-and-replace. "Mother" was doing three jobs (milestone, place, lineage), and a word that only removes gender (A3) drops the warmth. Pick the stage word and the place together. Also, KC's own "Wake her now" (restSwitch decision) and the brief's "she's Pip" are KC's words. Under B2 they become "Wake Pip now" and "they're Pip", which I think keep their warmth.

## Questions for KC
1. Stage word: Rooted (A1), In bloom (A2), Parent (A3), or no stage title (A4)?
2. Place name: the Meadow, or another? (Grove is taken by wood; Heirloom by the seed track.)
3. Naming: B2 (act at once, ✏️ in the toast, rename any time), or B1 (a name card, reopening #28 for this one action)?
4. Per-friend pronouns as an option, or *they* for everyone (your note says neutral everywhere)?
5. "Pick a chapter" even when no chapter is affordable, or a second wording for that case?

## Discussion
_(KC's pushback and the designer's replies go here.)_

## Decision
**KC, 2026-12-09:** "i like the rooted and meadow." The stage is **Rooted** and the mother garden is **the Meadow** (Q1, Q2). Q4: **they/them for every friend** (KC: "pronous yes"); no per-friend choice for now. Q3 (KC): **not in the toast** ("thatll get missed") **but a default name:** tapping Let it stay asks for a name with a suggested name prefilled, so confirming at once still works (this reopens #28's "act at once" for this one action). Rename any time from the friend's popover. Q5 (KC): **"Pick a chapter" works for now.**
