# Phase 2 playtest: friends and herbs (personalities, rest states, pollinating, the Meadow's name, herb pots)

**Date:** 2026-12-10 · **By:** game designer · **For:** KC (item by item), then the PM (scope) · **Status:** proposal, KC decides
**From:** [playtest 2026-12-10, phase 2](../playtest-2026-12-10.md) ("Friends", "Meadow", "Herb pots", and two Copy lines)
**Brief:** no phase-2 brief yet. The nearest is [playtest consistency](../briefs/2026-12-10-playtest-consistency.md)
(one rule per item, copy and small UI first); KC's verbatim notes stand in for the intent. PM: a short brief would
help if any of these grows past words (item 6 might).
**Shares the work with:** the artist's `design/ui/2026-12-10-phase2-visual.md` (not written yet when this was). I own
what the player does; the artist owns how corners, marks and lists look. Exact words are the artist's (glossary R-rules);
the words below are working copy.

## Summary
1. **Most of this is words, not rules.** The rules underneath (personality perks, the two rest states, awake-only
   pollinating, the gift carrying to the Meadow, the seed-back rule) work; the screens describe them wrongly or not
   at all. The biggest one: "Eager: grows faster" is shown on the friend, but it only speeds up their *seeds' plants*.
2. **Two real rule questions:** merge napping into resting (one state, the reason as a subline), and a pot-placing
   mode so ＋ corners show only when you're placing a pot.
3. **Keep Meadow; give "Nursery" to the clearing** where seeds open, which is where both meanings are true.

## Decisions for KC

| # | Item | Recommendation | Alternatives | KC's call |
|---|---|---|---|---|
| 1 | Personalities in More info | **A**: one plain line per perk, on friends *and* rooted plants, saying it's for plants from their seeds | B rename perks to match notes · C (bold) perks act on the plant itself | |
| 2 | Napping vs resting | **C (bold)**: one state, `🌙 Resting`; the Well's case adds `until the Well has room` | A Awake · Dormant · Resting · B Awake · Napping · Tucked in | |
| 3 | Pollinate while not awake | **A**: keep the awake-only rule; show the button blocked with its reason, and sleeping partners blocked in the list | B "Wake and pollinate" in one flow | |
| 4 | Meadow → Nursery | **A**: keep Meadow; the clearing becomes the Nursery | B rename the place to Nursery · C (bold) two places | |
| 5 | Move to the Meadow: is the gift lost? | **No, it isn't.** Say it in the next-step note; the button warns when there's no room | B say it on the button | |
| 6 | Busy herb corners | **B**: a pot-placing mode (KC's idea); no ＋ outside it, no dim corners ever | A only valid spots, only on Herbs · C (bold) pots only where four plots meet | |
| 7 | Dig up after a pick, and the pick's Undo | **A**: keep D16's rule ("seed back until it gives you something"), say it; herb Pick gets Undo and becomes `Snip` | B the seed always comes back (reopens D16) | |
| 8 | "Make pot" reads as "plot" | **A**: `Make herb pot` (KC's) | B verb only, like the Hive's `Build` · C rename the thing | |

---

## 1. Personalities: what each one does, and what More info says

**KC:** "Eager grows faster. Should we define how much faster … Min maxers are gunna want that and that's what the more
info section is for." / "'Loves to share' … just a personality and not mechanical or does it mean mechanics too?"

**What the game does today.** Two personalities, rolled 50/50 when a plant is kept (`friends.ts:98–100`); line
crops and seedlings inherit theirs (`lineBonus.ts:14`, a seedling 1 in 5 gets any, `content.ts:764`). Each one does
exactly two things (`content.ts:613–617`, numbers from R14 Q1 / P13, open-questions P13):

| | Gift odds (`gifts.ts:41–45`) | Perk (`lineBonus.ts:18–27`) | Where the perk acts |
|---|---|---|---|
| Eager | 50% 🪙 · 40% 🍯 · 10% 📖 | `growTime: 0.85` | Plants grown **from their line seeds** (or an Eager seedling) take 85% of the time (`growth.ts:38`) |
| Generous | 34% 🪙 · 33% 🍯 · 33% 📖 | `value: 1.15` | Plants grown from their line seeds **sell** for 15% more Coins, rounded; only Sell, not Notes or the Hive (`harvest.ts:36`, `:85`) |

Everything else is flavour: the voice lines (`content.ts:627–640`) and the words before the `·` in the note.

**What the screens say** (W1, D50; D102):
- Under the name, the note: `Can't wait to grow · gifts mostly Coins and Honey` / `Loves to share · gifts a bit of everything`.
- A friend's More info: `Gift odds: …` (D102), then `Eager: grows faster` / `Generous: bigger harvest`
  (`friends/labels.ts:25`, `FriendDetails.tsx:60–66`).
- A rooted plant's More info: odds only, **no perk** (`MotherBody.tsx:52`), though rooted plants are the only ones
  whose line seeds carry it.
- A line seed's card: `Eager: grows faster.` and the real time and price (`garden/recipe.ts:107–125`). So the numbers
  already show where the perk acts; only the friend's words are off.

**Three problems, in order of harm:**
1. **"Grows faster" on a friend reads as "this friend grows faster."** It doesn't: the friend's stages and gifts
   are the same for both personalities. "Can't wait to grow" in the note says the same wrong thing. A min-maxer who
   keeps Eager plants to reach the Meadow sooner gets nothing for it.
2. **"Bigger harvest" isn't bigger.** It's a better coin price, and only when sold.
3. **The rooted plant's More info leaves the perk out**, where it matters most.

**"Loves to share": flavour or mechanic?** The phrase is flavour. The words after the dot (`gifts a bit of
everything`) are the gift odds, which are real. Generous's actual perk (more Coins from their seeds' plants) appears in
neither half of the note. **Flavour-only flags:** "Loves to share" (fine, it fits an even gift mix) and "Can't wait
to grow" (**misleading**, see 1). The voice lines are flavour and should stay that way.

### Option A. One plain line per perk, everywhere the plant is (recommended)
- **Identity:** More info says exactly what the personality does, and where.
- **How it plays:** no rule changes. More info on a friend *and* a rooted plant shows, under the odds:
  - Eager: `Eager: plants from their seeds grow in 15% less time`
  - Generous: `Generous: plants from their seeds sell for 15% more 🪙`
  - On a friend who isn't rooted yet, one muted line after it: `Their seeds come once they're in the Meadow.`
  - The note under the name: Eager's flavour half changes from `Can't wait to grow` (reads as the plant) to something
    that doesn't promise speed, e.g. `Always in a hurry · gifts mostly Coins and Honey`. Generous's note stays.
  - The line seed's card keeps its `Eager: grows faster.` (true there: that plant does) and its real numbers.
- **Feels:** "I know what I'm choosing to breed for." Pride in a line that's yours *and* good.
- **Phase:** mid game (the Meadow, line seeds), and end game (breeding for a personality is a long goal).
  Replayability: a reason to want both personalities in your Meadow.
- **Pros:** words only; uses the numbers layer for what KC says it's for; "15%" is a simple comparison, not a table.
  **Cons:** "from their seeds" asks a new player to know line seeds exist; the muted line covers that.
- **Size:** small (three strings, add the perk to `MotherBody`'s More info).

### Option B. Rename the perks so the note and the perk agree
- **Identity:** each personality has one idea, said once.
- **How it plays:** the note carries the perk instead of flavour: `Quick seeds · gifts mostly Coins and Honey`,
  `Seeds that sell well · gifts a bit of everything`. More info adds the %.
- **Feels:** clear, but plainer; less "who they are".
- **Pros:** no second place to read. **Cons:** trades identity for numbers in the first line the player reads, which
  is KC's "identity first" backwards; personality notes become stat lines.
- **Size:** small.

### Option C (bold). The perk acts on the plant you're looking at
- **Identity:** an Eager plant is eager *now*: their own gifts ripen sooner; a Generous plant's gifts are bigger.
- **How it plays:** Eager: gifts in 85% of the time. Generous: gifts 15% bigger. Line crops keep inheriting it.
  Breaks the assumption that a personality only matters two generations later.
- **Feels:** you see the personality every visit, not only on a seed card.
- **Pros:** "grows faster" becomes literally true; personality matters from the first gift.
  **Cons:** it's a new rule, not a fix: it moves the friend and Meadow economy the sim balanced (gift share, upkeep,
  D130's ¾). Under KISS it needs a sim run first, and A fixes KC's actual complaint without it.
- **Size:** medium (rule + sim).

**Recommendation: A.** KC's question is "tell me the number"; A does that with no rule change. C is worth keeping in
mind for D29 if personalities feel distant in play, after a sim.
**Pushback:** with two personalities, every new player meets Eager or Generous and nothing else. That's fine for the
test, but "no solved best pick" gets hard to judge with two. More personalities belong to D29's content, not this.

---

## 2. Napping vs resting

**KC:** "Napping and resting are such similar words. We sure those are the right choices? Maybe dormant or something
more planty?"

**What the game does today** (D78; D89 for the switch; D114 for the state box):
- **Napping 😴:** the Well can't fit them (no seat, `wellMothers.ts:10`). Automatic. They **wake on their own** when
  a seat frees. Waking one by hand always needs someone else to rest instead (`restSwitch.ts:29–43`).
- **Resting 🌙:** you switched them to rest (`mothers.ts:33–34`). They stay resting until you wake them.
- **The same in both:** no water, the gift pauses and waits safely (`mothers.ts:29`, `:88–89`), can't pollinate.
- So the one real difference is **who did it, and whether it ends by itself**. The meadow-tweaks proposal (§1)
  already called them near-synonyms; this is that weak spot showing up.

### Option A. Awake · Dormant · Resting (KC's word)
- **Identity:** dormant is what a plant does when conditions aren't there (dry, cold): not chosen, and it ends when
  water comes back. That's exactly the Well's case.
- **How it plays:** `😴 Napping` → a dormant mark and `Dormant`; the state line `Dormant until the Well has room`.
  Resting stays the player's switch.
- **Feels:** "the Well is short, they're waiting it out", not "I did this".
- **Pros:** planty, and the two words now differ in kind (a condition vs a choice). **Cons:** "dormant" is a cold,
  technical word in a cozy game, close to "dead" for some players; KC's softer napping line ("A nap in the sun. Your
  gift is safe with me.", D50) has to be rewritten.
- **Size:** small (words, one voice line).

### Option B. Awake · Napping · Tucked in
- **Identity:** the chosen state names the act of care.
- **How it plays:** the switch `☀️ Awake | 🌙 Tucked in`; the act `Tuck Pip in`. Napping stays for the Well's case.
- **Feels:** warm: you tucked them in.
- **Pros:** keeps D50's napping line; the chosen word can't be mistaken for the automatic one.
  **Cons:** a bedroom metaphor, not a planty one (KC asked for planty); two words on a switch half is long at 390px.
- **Size:** small.

### Option C (bold). One state: Resting, with the reason when the Well did it (recommended)
- **Identity:** a plant is awake or resting. Why they're resting is a subline, not a second word.
- **How it plays:** 😴 and "napping" go. Every not-awake plant shows 🌙 `Resting`. The state line says the
  difference: `Resting until the Well has room` (wakes on their own) or `Resting` (until you wake them). The switch
  stays `☀️ Awake | 🌙 Resting` (D89). Waking works as today (`wakeNeedsChoice` already handles both). D50's napping
  line stays as the line for resting-because-of-the-Well.
- **Feels:** nothing to learn; "they're resting, and here's why".
- **Phase:** mid game. No replayability change (it's a word).
- **Pros:** the near-synonym problem disappears instead of being renamed; one fewer word and mark (names last, KISS);
  no rule changes. **Cons:** in the field, a plant you rested and one the Well rested look the same at a glance (the
  rail count `5 of 8 awake` is the same either way, and the details tell them apart). Amends D78.
- **Size:** small.

**Recommendation: C.** Both states pause the gift and drink nothing; the player only needs "not awake" plus the reason.
If KC wants the two kept apart, **A** is the better pair of words, because dormancy really is condition-driven.

---

## 3. Pollinate while napping or resting

**KC:** "napping and resting needs a disabled pollinate button" / "Polinate options should have disabled resting or
napping friends I think"

**What the game does today.** Both plants must be awake (D111, test 2 rules): `pairBlock` returns `Wake Pip first`
(`pairing.ts:48`) and `pairPartners` keeps only awake plants (`pairing.ts:33–38`). On screen, the 🐝 Pollinate button
is **hidden** unless the plant is awake (`MotherBody.tsx:51`), so `Wake Pip first` is never seen; sleeping partners are
**left out** of `Pollinate Pip with:` (`PartnerPicker.tsx:18`).

**Is the rule right? Yes.** A pollinating pair keeps their seats and drinks while their gifts pause (`mothers.ts:43`):
the Water is the price of a seedling. If a resting plant could pollinate, pollinating would cost nothing, and "rest
them, then pollinate" would be the solved pick. So only the display changes.

### Option A. Same rule, shown as blocked (recommended)
- **How it plays:** D144's blocked tap. A not-awake plant shows `🐝 Pollinate` blocked; its subline and the shake
  say why: `Wake Pip first`, or `Resting until the Well has room` (with item 2 C). In `Pollinate Pip with:`, sleeping
  partners show blocked with their 🌙 mark; a tap shakes and says `Wake Moss first`. The button opens the list
  whenever any partner exists, so "No one awake to pollinate with" becomes the list showing who's asleep.
- **Feels:** "I see who could pair, and what to do about it", not a button that comes and goes.
- **Pros:** KC's own rule (D144) applied; the reason string already exists. **Cons:** a list with more dimmed faces
  in a big Meadow (artist: order awake first, `partnerOrder` already sorts).
- **Size:** small.

### Option B. Wake and pollinate in one flow
- **How it plays:** tapping a resting partner wakes them (with `Who rests instead?` when the Well is full) and starts
  pollinating.
- **Pros:** fewer taps. **Cons:** stacks two choices (who rests, who pairs) into one tap; a full Well makes it a
  three-step flow; easy to rest the wrong plant. Better as a later shortcut if A feels slow in play.
- **Size:** small to medium.

**Recommendation: A.**

---

## 4. Meadow → Nursery?

**KC:** "Should we rename meadow to be nursery? Its more thematic and double meaning for plant nursery and baby
nurseries where you make baby plants"

**Today:** the place is the Meadow, and the stage is Rooted (KC, 2026-12-09, [neutral-language
proposal](2026-12-09-neutral-language-and-names.md) Decision: "i like the rooted and meadow"), then D56, D67, D68,
D107 (`Move to the Meadow`), D127 (keep Rooted, 🌳), D140 (lock line). Pollinated seeds open in the Meadow's
**clearing**, which the artist's bee-path spec already calls "a little nursery" (D126, [bee path](../ui/2026-12-10-bee-path.md) §4).

**The 'mother' label review:** on screen it's done: Rooted and the Meadow replaced Mother and the mother garden, and
plants are they/them. What's left is in code only: the place id `mothers` (e.g. `friends/labels.ts:15`), `Mother`,
`mothers.ts`, `wellMothers`, and "she/her" in comments (`mothers.ts:17–47`). The neutral-language proposal suggested
one `chore:` rename after KC decided; it hasn't happened. That's the PM's to schedule; it changes nothing a player sees.

**Why "Nursery" fights the Meadow's job.** In gardening, a nursery is where *young* plants are raised before they go
out to their real home. The Meadow is the opposite: where grown friends go for good and put down roots. "Rooted in the
Nursery" reads like they've gone back to being seedlings, and the move becomes "Move to the Nursery" for a plant that
has grown up. The baby meaning is true only of pollinating, which is one corner of the Meadow and opens later (D29).

### Option A. Keep the Meadow; the clearing is the Nursery (recommended)
- **How it plays:** the place stays `Meadow`. The clearing where a seed opens is named `Nursery` on screen
  (its pill, the hatch toast `🌱 A seedling in the Nursery`, the seedling card). Both of KC's meanings land where
  they're literally true: young plants raised, babies made.
- **Feels:** the Meadow is home; the Nursery is the little bed where new life shows up.
- **Pros:** no rename of decided words (D107, D127, D140); gives the clearing a warmer name than "clearing".
  **Cons:** a place inside a place (one more name); "nursery" may read as a human baby room, which is fine but
  worth KC's ear.
- **Size:** small.

### Option B. Rename the Meadow to the Nursery (KC's)
- **Pros:** thematic; the double meaning KC likes. **Cons:** backwards for rooted, grown plants (above); every lock
  line, link and toast changes (D56, D68, D107, D140 words); "Rooted" sits oddly in a nursery.
- **Size:** small (strings), but it reopens four decisions.

### Option C (bold). Two places: the Meadow and the Nursery
- **How it plays:** when pollinating opens (D29), the Nursery becomes its own place: the seed bed, seedlings waiting,
  and maybe line seed pouches. The Meadow keeps the rooted plants.
- **Pros:** each place has one job; room to grow breeding in the end game. **Cons:** a sixth place goes into the phone
  bar's `More` slot (D120); splits the plants from their seeds; big.
- **Size:** big. A D29 question, not now.

**Recommendation: A.**

---

## 5. Moving a plant to the Meadow: is the gift lost?

**KC:** "Move to meadow desc maybe include the gift isn't lost (or is it?). either way should probably say so right?"

**Today: nothing is lost.** `graduate` carries the gift on its way over as it is; a ripe gift stays ripe
(`mothers.ts:65–86`). Two things do change: the plot frees up, and **if the Well has no room they arrive resting
(napping today) and their gift pauses** until there's room. The words: the next-step note `Pip can move to the
[Meadow]. There they bring gifts while they're awake, and this plot frees up.` (`friends/labels.ts:13–15`), the button
`🌳 Move to the Meadow` with `5 of 7 awake there` or `This plot frees up` (`friends/labels.ts:37–39`, D107).

### Option A. Say it in the note; warn on the button only when there's no room (recommended)
- Note: `Pip can move to the [Meadow]. Their gift comes with them, and this plot frees up.`
- Button subline: `5 of 7 awake there` as today; with no seat free, `No room to wake · they'll rest` (one line, D144).
- **Pros:** the note answers KC's question; the button tells the truth exactly when it matters.
  **Cons:** the "while they're awake" idea leaves the note (the no-room subline carries it).
- **Size:** small.

### Option B. Say it on the button
- Subline `Gift comes too · 5 of 7 awake`.
- **Pros:** read at the moment of the tap. **Cons:** long for one line at 390px; repeats on every move, when only the
  first one needs it.

**Recommendation: A.** KC's other note ("Moving a plant to meadow should navigate user to meadow") is the PM's (flow);
I agree with it, since the voice toast and the new spot are the moment's reward.

---

## 6. Herb pots make the garden busy

**KC:** "once unlocked garden is visually busy … At minimum remove disabled ones … Maybe needs a 'add pot' mode … if a
user is saving one they just have a perpetual crosses and circles on all indices." Also: the hover and tap tips fight,
"Are the yellow lines around plots needed when looking at an herb?", and "Herb pop over should explain what it does".

**Today** (`cornerView.ts:12–23`, `PotLayer.tsx`, D52; the dim corner is KC #38): once Herbs 1 is learned,
- on the **Herbs tab**, every free corner shows a ＋ (make a pot, `MakePotCorner.tsx`) or a dimmed ＋ (no open plot
  beside it, `potLabels.ts:13`);
- on **every tab, while a pot waits** by the bed, every free corner shows a ＋ to set it down (`potLabels.ts:16`).
The bed is 4 × 3 (`content.ts:341–342`), so that's up to 20 corners (`corners.ts`) on a 12-plot bed. A player who keeps
one pot waiting has 20 marks on every tab, for good.

**What the player does with a corner** is a small coverage puzzle: which plots does this herb help (up to 4, the same
herb doesn't stack, `herbs.ts:16–26`). That's worth keeping; the problem is that the puzzle's board is always out.

### Option A. Only valid spots, only on the Herbs tab
- **How it plays:** dimmed corners never show. ＋ corners show only on the Herbs tab. A waiting pot no longer lights up
  other tabs; the `1 pot waiting` chip (`potLabels.ts:31`) links to the Herbs tab.
- **Pros:** the smallest change; fixes the perpetual crosses. **Cons:** the Herbs tab is still 10–20 ＋ marks over
  the bed, and switching to Herbs to buy a seed shows them all.
- **Size:** small.

### Option B. A pot-placing mode (KC's idea; recommended)
- **Identity:** pots are placed on purpose, not offered on every corner.
- **How it plays:** outside the mode, the bed shows only real pots (and one being made). `🪴 Place a pot` enters the
  mode from three places: the Herbs tab, the `1 pot waiting` chip, and an herb seed's `Need a 🪴 pot` line (D49).
  In the mode, only corners where a pot can help show a ＋; tapping one previews the plots it would help (that's
  what the yellow lines are for; outside the mode they go) and then sets the waiting pot down, or opens
  `Make herb pot` (item 8) when none is waiting. The mode ends after a pot is placed, or with `Done`. Saving a pot is
  free: it waits by the bed and the garden stays calm.
- **Feels:** a deliberate little puzzle when you want it, a quiet garden the rest of the time.
- **Phase:** mid game (Herbs 1–3) and on, every time a pot moves (D52's pick up / set down). Replayability: the
  coverage puzzle changes as the bed grows and herbs change.
- **Pros:** fixes all four notes (busy, saved pots, fighting tips, yellow lines) with one rule; the tips can go in the
  mode because the preview says it. **Cons:** a mode to enter and leave; one more control on the Herbs tab.
  Overlap: build or decorate modes in many games (Stardew's furniture, Animal Crossing's layout). Ours differs in
  that a corner's worth is which plots it covers, shown live; still, the mode itself is familiar, and that's fine.
- **Size:** small to medium (UI state, no rule change).

### Option C (bold). Pots only where four plots meet
- **Identity:** fewer, better spots: a pot always sits in the middle of four plots.
- **How it plays:** only the inner corners take pots: 6 on a 4 × 3 bed, not 20. No edge or outer corners, so no "helps
  1 plot" spots and fewer dim ones. Combined with A, the Herbs tab shows at most 6 ＋.
- **Pros:** a calmer bed for good; every pot helps 4 plots once the land is open. **Cons:** a rule change (KISS: not
  needed to fix the clutter, B does it); fewer choices, and on a part-open bed an inner corner may touch locked land;
  the bigger beds of D29 change the count again.
- **Size:** small (rule) but it changes a decided layout (KC, 2026-12-08).

**Recommendation: B**, with A's "no dim corners, ever" inside it. Herb popover (KC: "should explain what it does"):
a growing or full herb's details should say its help in one line (`Plots beside it grow 1.5× faster` / `… use half
the Water` / `… give more Honey`), the help text the seed card already has (`recipe.ts:151`). The progress ring on a
growing pot is the artist's.

---

## 7. Dig up after a pick, and picking with no Undo

**KC:** "Herb Dig up after pruning it doesn't return the seed. That's not explained very well. Are berries affected the
same way?" / "'Picking it pauses its help for 1h.' ii read this as 'picking it up pauses…'. There's no undo on that
action (intentional?) and the language isn't clear" / "'The seed comes back, the Water does not' I think reads better"

**Today:**
- **One rule for every plant (D16, KC option B):** Dig up gives the seed back only while the plant hasn't given you
  anything yet: before its first pick, not once it's ready, never from a seed head (`growth.ts:72–74`). Herbs use it
  (`pots.ts:82–93`), and so do fruits and berries (`plots.ts:105–123`). **So yes, berries work the same way:** a picked
  strawberry plant gives nothing back. D16 rejected both "nothing back" (punishes changing your mind) and "full refund"
  (free plot-holding).
- **The words:** before, `The seed comes back, not the Water` (`garden/labels.ts:98`); after, on a pot,
  `Frees the pot · nothing comes back` (`potLabels.ts:59`). The flip from one to the other is never explained.
- **Picking an herb** replants it, so its help stops for the regrow time (`pots.ts:68–80`, `herbs.ts:12–13`); the
  details say `Picking it pauses its help for 1h.` (`potLabels.ts:56`) right above **🪴 Pick up pot**
  (`PotButtons.tsx:13`). That's why it read as "picking it up".
- **No Undo on an herb pick: an oversight, not a decision.** A crop harvest has Undo ("Undo instead of asking",
  `gardenActions.ts:72–73`); the herb pick passes no Undo (`potActions.ts:42–45`). Dig up an herb has one.

### Option A. Keep D16's rule; say it, add Undo, and rename the herb's pick (recommended)
- **The rule, in one sentence for the glossary:** *A plant gives its seed back until it first gives you something.*
  For an herb, its help counts: a fully grown herb is already helping.
- **Words (working copy):** before: `The seed comes back, the Water does not` (KC's). After: `Nothing comes back: it's
  already given`; on a pot: `Frees the pot · no seed back`.
- **Undo** on the herb pick, like every harvest.
- **Rename the herb's Pick to `Snip`** (KC's own word was "pruning"): `Snipping it stops its help for 1h while it grows
  back.` and the buttons `Sell` / `Notes` under a `Snip` heading. "Pick" and "Pick up pot" no longer share a word.
- **Pros:** no rule change; one sentence explains every plant; Undo matches harvests. **Cons:** a fourth harvest verb
  (Harvest, Pick, Snip); keep Snip to herbs only.
- **Size:** small.

### Option B. The seed always comes back (reopens D16)
- **How it plays:** Dig up always returns the seed; the Water is still spent.
- **Pros:** the kindest and simplest rule; nothing to explain after the flip. **Cons:** reopens KC's D16; fruit
  plants are long investments (and trees, D80, longer still), so moving a paid-off fruit plant for only Water and time
  changes the fruit economy, which needs a sim run first (KISS). Only KC reopens D16.
- **Size:** small (rule) plus a sim run.

**Recommendation: A.** Aside for the simulator, not this proposal: an herb sells for 6 🪙 (`content.ts:210–212`) against
an hour of 1.5× growth on up to 4 plots, so snipping may never be worth it (a solved "never snip"). If play shows that,
it's a numbers fix (the snip's value), not a new rule.

---

## 8. "Make pot" reads like "plot"

**KC:** "'make herb pot' maybe? Feels so similar to 'plot' and read fast might be confusing since the player is so used
to reading that word everywhere"

**Today:** the corner's build button says `Make pot` (`MakePotCorner.tsx:23`) under the head `🪴 Herb pot · Helps the
plots around it` (`potLabels.ts:25`, #94); the ＋ tip says `Make a pot here · −150 🪙` (`potLabels.ts:19–22`). The rocky
plot's button is `Clear plot` (`ClearTile.tsx:29`), so `Make pot` and `Clear plot` both exist.

### Option A. `Make herb pot` (KC's; recommended)
- Button `Make herb pot`; tip `Make an herb pot here · −150 🪙`. Other pot words keep `🪴` beside "pot" (an artist
  rule: never "pot" without its icon), so it's never mistaken for a plot.
- **Pros:** says what it's for; one word longer. **Cons:** "herb pot" repeats the head right above it.
- **Size:** tiny.

### Option B. The verb only, like the Hive's `Build`
- Button `Make` (or `Build`, as the Hive and Boxes); the head names the thing.
- **Pros:** shortest; the head already says Herb pot. **Cons:** `Make` alone is vague; the confusion moves to the tip.

### Option C. Rename the thing: planter
- `Make planter`, `🪴 Planter`, `1 planter waiting`.
- **Pros:** no look-alike word at all. **Cons:** renames a decided, built word everywhere (D52's pick up / set down
  strings), and "planter" sits next to "plant". Names last: not worth it unless A still confuses.

**Recommendation: A.**

---

## Discussion
_(KC's pushback and the designer's replies go here.)_

## Decision
**KC, 2026-12-10: all as recommended except items 2, 4 and 7** (recorded by the PM; [decision log](../open-questions.md)).
- **1, 3, 5, 6, 8: as recommended** (D147). Item 3: KC asked why sleeping plants can't pollinate; the answer is this
  item's reasoning (the Water is the price of a seedling; otherwise "rest them, then pollinate" is the solved pick).
  It stands unless KC objects.
- **2: one state** (C, merge napping into resting), **the word still open** (D148, #84): KC asked "call it dormant
  anyways or keep resting?".
- **4: keep the Meadow; the clearing is the Nursery** (A, D149). KC asked whether the player sees the name: yes, on the
  clearing's pill, the hatch toast and the seedling card.
- **7: as recommended** (A, D150): keep D16's rule and say it, Undo on the herb snip, Pick → `Snip`. KC worries snipping
  is useless; the simulator is checking it ([herb snip](../sim/2026-12-10-herb-snip.md)), and the snip's value stays
  open until it lands (#85).
