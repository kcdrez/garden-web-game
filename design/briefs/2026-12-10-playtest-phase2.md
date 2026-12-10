# Brief: playtest phase 2, the PM's items (chips, renaming, moving to the Meadow, copy rules)

**Date:** 2026-12-10 · **For:** KC (the decisions below), then the artist (style-guide wording) and the developer
**Status:** Approved (KC, 2026-12-10: "everything else is good", D154). **Update 2026-12-10:** e′ (herb Undo) and (e)'s Dig up
line are decided by D150 (KC's words; the herb pot note follows `Snip`, artist's final words). KC asked for (a)'s
reasoning (below). (a)–(d) and the rest of (e) are still open
**Links:** [playtest 2026-12-10, phase 2](../playtest-2026-12-10.md) · [backlog](../backlog.md) · [bugs](../bugs.md) ·
visual items: [artist](../ui/2026-12-10-phase2-visual.md) · friends and herbs: [game designer](../proposals/2026-12-10-phase2-friends-herbs.md) ·
related: D45, D47, D98, D106, D116, D120, D144, style guide §4a

**Summary.**
1. Keep the two helper chips as they are: both take you to their work when busy. When free, the builder needs a list because its work is spread across the garden and the places, and the researcher's list is the Almanac itself.
2. Tapping away from a name field should **cancel**, as you expected. Tapping outside already means "never mind" everywhere else, and phones have no Esc, so today a phone has no way to cancel. Moving a plant to the Meadow should **take you there** and show them settling in.
3. Copy: currencies are already capitalised everywhere (D106 is built), so I think the lower case you saw is the word **after a ` · `** (`· gifts mostly`). One rule: a capital after every ` · `. A gift is one currency at a time, so it's "or", never "and". "Or" lists drop the commas, as the seed card already does.

## Intent
KC (playtest, phase 2): "Consistency": the researcher chip navigates but the builder chip opens a popover; clicking off a
name input saves with no way to cancel; moving a plant to the Meadow "should navigate user to meadow I'd think"; currency
capitals, "and" vs "or", and lists of "or" ("make consistent with other locations"); and five copy fixes.

## Who and why now
Every player who reaches friends, the Hive and the Almanac (the first day). Each of these is a small "wait, why is
this different?" moment. They're cheap now, and every new D29 place and gate will copy whatever rule we set.

## What success feels like
"Things that look alike behave alike. When I back out of something, nothing changes. When I move a friend, I see where
they went. Every line reads the same way, so I read what it says, not how it's written."

## Constraints and out of scope
- Copy and small UI behaviour only. No new mechanics, no new places.
- Out (other owners): the visual items (artist), personalities, napping/resting names, pollinating while resting, the
  Meadow → Nursery rename, the gift on moving, herb-pot placement, the prune/dig-up seed rule and the "Make pot" name
  (game designer). If KC renames the Meadow, (c) still holds under the new name.
- Inventory is against the working tree (the phase-1 batch, built but not committed).

---

## (a) Researcher chip navigates, builder chip opens a popover

**Inventory**
- `src/ui/header/BuilderChip.tsx:17-29`: busy → `openBuilderTarget` (goes to the plot, pot or place,
  `src/ui/actions/builderActions.ts:26-31`); free → a popover, "What should I build?" (`WhatToBuild`, D45).
- `src/ui/header/ResearcherChip.tsx:14-21`: busy → `showResearch(id)` (the Almanac, chapter glowing); free → the Almanac.
- Words: `src/ui/header/builderLabels.ts:23` (`Builder free` / `What should I build?`),
  `src/ui/header/researcherLabels.ts:13` (`Free to study` / `Tap to pick a chapter`).
- Spec: [researcher chip](../ui/2026-12-11-researcher-chip.md) §Tap (lines 43-45).

So they're only different when they're **free**. When busy, both navigate.

| Option | What | Pros | Cons |
|---|---|---|---|
| **A. Keep, and say the rule (recommended)** | Rule: a helper chip takes you to its work. When free, it shows you where the work is. The builder's work is spread over plots, pots, the Hive, the Well and Boxes, so it needs a list. The researcher's is all in the Almanac, which is already that list. One copy tweak: the free researcher's subline becomes `Pick a chapter in the Almanac`, so the tap's result isn't a surprise. | No new UI. The Almanac shelf (D144 item 6) stays the one place to study. | The shapes still differ (a popover vs a jump). The words carry the difference. |
| B. A "What to study" popover | Free researcher opens a popover listing each chapter's next level with a Study button and its cost, like D45. | The same shape for both chips. | It duplicates the Almanac just as it becomes the shelf, so there would be two places to study from. Medium build. |
| C. The builder navigates too | Free builder jumps to the best build. | The same shape for both chips. | There's no single place to jump to. It throws away D45's list, which KC liked. |

**Recommend A.** Size: tiny (one string).

**KC asked (2026-12-10): why keep the researcher chip as it is?**
- **They already match where it counts.** When busy, both chips take you to the job. They differ only when free,
  and there the shape follows where the work lives.
- **The builder's work has no home.** Its next job could be a plot, a pot, the Hive, the Well or Boxes, so the only
  way to show the options in one tap is a list (D45, which you liked).
- **The researcher's work has one home, and it's already a list.** Every chapter, its price and its Study button
  are in the Almanac. A "What to study" popover would be a second Almanac: two places to study from, two lists to
  keep in step, built just as the Almanac becomes the shelf (D144 item 6).
- **The surprise is fixed with words, not UI.** The free subline `Pick a chapter in the Almanac` says what the tap
  does before you tap.
- **The honest cost:** with the shelf (one chapter open at a time) studying from a free chip may take a tap more
  than a popover would (chip, chapter, Study). If that drags in play, the cheaper fix is the shelf opening on a
  chapter you can afford, not a second list.

## (b) Name editing: what tapping away does

**Inventory**
- `src/ui/common/RenameField.tsx:54`: `onBlur` saves. `:36-38`: when the field closes, the name still saves (tapping
  outside the popover). `:45`: Esc cancels. `:56`: ✓ saves.
- Used by `src/ui/details/EditableTitle.tsx` (a plant's name) and `src/ui/header/GardenName.tsx` (the garden's name).
- `src/ui/common/NameField.tsx:15-23`: naming a plant the first time. Enter or the button saves, Esc cancels, tapping
  away does nothing. That's fine and out of scope.
- D98 and style guide line 374: the popover's ✕ hides while you rename, so phones (no Esc) have **no cancel at all**.

| Option | What | Pros | Cons |
|---|---|---|---|
| **A. Tapping away cancels (recommended; your gut)** | Only ✓, Enter or the keyboard's Done saves. Tapping away or Esc puts the old name back. | It matches the game's habit: a tap outside means "never mind" (popovers close without acting, D116). Phones get a cancel with nothing new in the field. | Tapping away after typing loses the typed name. That's cheap to retype, and nothing in the game is lost. |
| B. Tapping away saves (today), plus a ✕ in the field | A cancel ✕ beside the ✓. | Explicit. | Two marks in a small field. You already found the ✓ beside the popover's ✕ odd (D98). |
| C. Tapping away saves, with an Undo toast | `Renamed to Pip` · `↩ Undo`. | Lets you cancel afterwards. | A toast for every rename is noise, and it's a cancel you have to chase. |

**Recommend A.** Small: one handler, the close effect, tests, and the style-guide line (artist). It amends D98's
"tapping away saves".

## (c) Moving a plant to the Meadow: take the player there?

**Inventory**
- `src/ui/actions/friendActions.ts:31-40`: `graduate` stays on the garden. The voice toast (their roots line) shows at
  the freed plot with Undo, and the selection clears.
- `src/ui/friends/GraduateButton.tsx`, `NextStep.tsx`, `src/ui/friends/labels.ts:15` (the move's description).
- Layout: on desktop the places sit beside the garden (D47). On phones each tab swaps the whole screen (D120).

| Option | What | Pros | Cons |
|---|---|---|---|
| **A. Go to the Meadow (recommended; your instinct)** | After the move, the Meadow opens with the newcomer glowing (the same glow as a link landing). The voice toast and Undo play there. | You see your friend settle in, which is the moment this feature is for (*plants that feel like friends*). On desktop the garden stays in view and only the side panel changes. | On phones the freed plot is one tab away when you want to replant. |
| B. Stay, with a link | The toast gains `Meadow ›`. | Keeps the replant flow. | The moment depends on an optional tap that most players will skip. |
| C. Go there the first time only | The first move (the Meadow opens with them) goes there, later moves are B. | It teaches where they went. | Two behaviours for one button. |

**Recommend A.** Small. It pairs with the designer's answer on whether the gift survives the move (that changes the
move's description, not this).

## (d) Copy rules: capitals, "and" vs "or", lists of alternatives

### d1. Capitals
**Currencies are already capitalised in running text.** D106 R1 is built (5615768). Every visible string says Coins,
Honey, Notes: `src/game/content.ts:615,629`, `src/game/gifts.ts:110`, `src/ui/garden/needLines.ts:13`,
`src/ui/garden/recipe.ts:112-119`, `src/ui/garden/labels.ts:77-78`, and the errors (`Not enough Coins` in `well.ts:108`,
`potBuilds.ts:82`, `seeds.ts:79`, `hive.ts:150`, `plotUnlocks.ts:79`, `boxes.ts:54`; `Not enough Honey / Notes` in
`research.ts:81-82`). What's left:
- **Water** is still lower case in four friend lines: `src/ui/mothers/labels.ts:17` (`has water for N awake`, `when
  there's water`), `:55`, `:76`, `:77`. D106 R1 capitalises Water when it means the 💧 you have, which these do. → `Water`.
- The style guide's voice example (line 548) still says `coins and honey`. That's a stale doc, not the build (artist).

So when you wrote "maybe should be capitalized … looks funny as it is in all cases", I read it as **the word after
` · `**. `Can't wait to grow · gifts mostly Coins and Honey` has a lower-case `gifts`, and that's style-guide §4a line
778's rule ("the part after ` · ` stays lower case"). It's already mixed in the build: the Meadow head capitalises
(`Eager radish · 🌳 Rooted · ☀️ Awake`), the sublines don't. Every lower-case-after-dot string:

| File:line | Today |
|---|---|
| `src/game/content.ts:615` | `Can't wait to grow · gifts mostly Coins and Honey` |
| `src/game/content.ts:616` | `Loves to share · gifts a bit of everything` |
| `src/ui/garden/labels.ts:54` | `Picked · waiting for a drink` |
| `src/ui/garden/labels.ts:89` | `Stays here · gets a name · brings gifts` |
| `src/ui/garden/labels.ts:95` | `Growing · 🌿 basil next to it helps` |
| `src/ui/garden/labels.ts:99` | `Frees the plot · nothing comes back` |
| `src/ui/garden/potLabels.ts:59` | `Frees the pot · nothing comes back` |
| `src/ui/garden/seedingLabels.ts:15` | `goes to seed · gives up this harvest` (it also **starts** lower case, which breaks §4a's subline rule either way) |
| `src/ui/garden/seedingLabels.ts:42` | `… is in your seeds · tap an empty plot to plant` |
| `src/ui/garden/needLines.ts:32` | `Well holds N · make it bigger at the Well` |
| `src/ui/mothers/labels.ts:33-34` | `N 💧/hr · gift grows`, `No Water · gift waits` |
| `src/ui/friends/labels.ts:32-33` | `🌱 Young · full-grown in`, `🌿 Grown · to the Meadow in` |
| `src/ui/pairing/labels.ts:43,65` | `… · back in 12h`, `+1 🌱 Pip · tap an empty plot to plant` |
| `src/ui/actions/messages.ts:23,29,53` | `Basil dug up · the pot waits by the bed`, `Dug up the radish · seed back`, `+3 🎃 Pip's seeds · tap an empty plot to plant` |
| `src/ui/actions/nudges.ts:22` | `Wait for it to fill · next +5 in 1m` |
| `src/ui/panels/BoxesRow.tsx:9` | `📦 Boxes · holds 5` |

Options:
- **A. A capital after every ` · ` (recommended).** Each part is its own short line, like a label. `Can't wait to grow ·
  Gifts mostly Coins or Honey`, `Picked · Waiting for a drink`. There are no judgement calls, and it matches the heads
  that already do it. About 20 strings, one developer sweep plus the copy-guard test. The artist rewrites §4a line 778.
- B. Keep lower case after ` · ` (today's rule) and fix only the heads. It changes the fewest strings, but it's what
  looked funny to you.
- C. Use ` · ` only between labels, and turn sentence-like second parts into their own line or a full stop. It's the
  most correct, but it rewrites a lot and runs into D144's one-line rule.

If you meant the currencies after all: they're done, and only the four `water` lines above change.

### d2. "and" vs "or"
A gift is **one** currency each time, and so is a harvest. Rule: **alternatives are "or", never "and"**. Things you
pay or get together keep the price-tag form (`5 🍯 4 📖`), which already doesn't use "and".

| File:line | Today | Proposed |
|---|---|---|
| `src/game/content.ts:615` | `gifts mostly Coins and Honey` | `Gifts mostly Coins or Honey` |
| `src/game/content.ts:629` (voice) | `I mostly bring Coins and Honey.` | `My gifts are mostly Coins or Honey.` |
| `src/game/gifts.ts:126` (ripening label) | `Coins and Honey` | `Coins or Honey` |

### d3. Lists of alternatives
The seed card already writes them KC's way: `🪙 21 or 🍯 2 or 📖 3`, "or" between each and no commas
(`src/ui/garden/SeedRecipe.tsx:29-31`). Two outliers:

| File:line | Today | Proposed |
|---|---|---|
| `src/ui/friends/labels.ts:72-73` (More info) | `Gift size: 192 🪙, or 16 🍯, or 16 📖` | `Gift size: 192 🪙 or 16 🍯 or 16 📖` |
| `src/ui/garden/recipe.ts:102-103` (`orList`, screen-reader words) | `4 Coins, 2 Honey or 3 Notes` | `4 Coins or 2 Honey or 3 Notes` |

Also `src/game/gifts.ts:91` (a comment) says the old form. The developer updates it with the code.

**Rule for the style guide (one line):** "Alternatives: ` or ` between every item, no commas, never `and`. Things
together: the price-tag form, no word." Tiny build.

## (e) Copy items with KC's words

| Where | Today | Final (proposed) | Note |
|---|---|---|---|
| Harvest's first Notes choice, `src/ui/garden/labels.ts:78` | `Any harvest can go into the Almanac as 📖 Notes, instead of selling it.` | `Any harvest can now go to the Almanac as 📖 Notes, or be sold for 🪙 Coins.` | Your words, with "be sold" for grammar and the icon and word per D106 |
| Friend's stage row, `src/ui/friends/labels.ts:32-33` | `🌱 Young · full-grown in` … `12m 25s` | `🌱 Young · Full-grown in:` … `12m 25s` (`🌿 Grown · To the Meadow in:`) | **Rule:** a label whose value sits apart on the right ends with a colon. The same goes for `Ready in:` (`src/ui/garden/GrowingDetails.tsx:29`) and `Helps in:` (`src/ui/garden/potLabels.ts:50`), so all four countdown rows match `Size: 250 💧` |
| Dig up subline, `src/ui/garden/labels.ts:98` (pots reuse it, `potLabels.ts:62`) | `The seed comes back, not the Water` | `The seed comes back, the Water does not` (your words) | A button subline must fit one line (D144). If it doesn't fit at 360px, the fallback is `Seed comes back · Water doesn't`. Artist checks |
| Full herb pot note, `src/ui/garden/potLabels.ts:56` (`FullPotDetails.tsx:21`) | `Picking it pauses its help for 1h.` | `Harvest it and its help stops for 1h while it regrows.` | Drops "pick", which reads as "pick up" because pots can be picked up |
| Herb harvest has no Undo, `src/ui/actions/potActions.ts:42-44` | No anchor is passed to `apply`, so no Undo (plot harvests have one) | Give it Undo like a plot harvest | **Flagged to the game designer** in case there's a mechanical reason (I found none: Undo restores the earlier state). If there isn't, it's a one-line fix |
| "Make pot" | | | Game designer's item (naming) |

---

## Decisions for KC

| # | Question | Recommend | Other options |
|---|---|---|---|
| a | Researcher chip jumps to the Almanac, builder chip opens a list. OK? | **A.** Keep it. Both go to their work. The free researcher says `Pick a chapter in the Almanac` | B: a "What to study" popover · C: the builder jumps too |
| b | Tapping away from a name field | **A.** Cancels. ✓ / Enter / Done saves | B: saves, plus a ✕ in the field · C: saves, plus an Undo toast |
| c | Moving a plant to the Meadow | **A.** Takes you there, the newcomer glowing | B: stay, with a `Meadow ›` link · C: only the first time |
| d1 | Capitals: did you mean the word after ` · ` (`· gifts`)? | **A.** A capital after every ` · ` (about 20 strings). The four lower-case `water` lines become `Water` either way | B: keep lower case · C: split into lines |
| d2 | "and" vs "or" | Alternatives are always "or" (3 strings) | |
| d3 | "Or" lists | `192 🪙 or 16 🍯 or 16 📖`, no commas, like the seed card (2 strings) | |
| e | Copy: Notes line, the colon, Dig up, the herb pot note | As in the (e) table | Your exact words for any line |
| e′ | Herb harvests get Undo like plot harvests? | Yes, unless the designer finds a reason | |
