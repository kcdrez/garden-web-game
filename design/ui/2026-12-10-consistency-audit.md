# Consistency audit: disabled taps, tile pills, the clear tag, no-wrap, icon links, the Almanac

Artist, 2026-12-10. **Status:** proposal. KC decides; the PM records it.
**Source:** KC's playtest, phase 1 ([playtest-2026-12-10.md](../playtest-2026-12-10.md), "Consistency audits" and
"Copy and small visual fixes"). There's no brief: KC's notes are the intent. Inventory taken from the code at `3b0fc7a`
and the real build (my own server, port 5193) at 360, 390, 1280 and 1440 wide, with the dev presets.

**Summary**
1. One rule per pattern: **every blocked tap answers the same way** (a soft shake and the reason); **a tile pill only
   carries a number** (gold for a gain, paper for a cost); **buttons and tags never wrap** (they cut off with `…` and
   never hold a sentence); **link underlines go under words, not icons**.
2. Drop the `Plant`, `🌱 Soil 2` and `After 🎃` pills, and the `Clear ·` word: the ghost sprite, the 🔒 / 🪧 sign and the
   rocks already say it, and a tap explains the rest.
3. The Almanac: **B, the shelf** (one chapter open at a time), with A's tidy rows inside it. It's the same layout as
   research-tree option B, which is still pending, so one decision settles both.

## Decisions for KC

| # | Question | Options | Artist recommends | Size |
|---|---|---|---|---|
| 1 | What happens when you tap something you can't do yet? | A: disabled is silent, the shake only on things that look normal · **B: every blocked tap answers the same way** · C: nothing shakes, a callout only | **B** | small |
| 2 | Which tile pills stay? | A: one look per kind · **B: pills only for numbers** · C: quiet bed, no pills | **B**. `Plant`: **drop it**. `Soil 2`: **drop it** | small |
| 3 | The rocky plot's tag | **1: `−25 🪙` at every width** · 2: `Clear −25 🪙` · 3: `Clear` | **1** | small |
| 4a | Buttons and tags never wrap | the rule + the fix list below | **Yes** | small |
| 4b | `Need N 🪙` on the Seeds rail entry. **Not a regression:** D84 and D91 kept it on purpose. Drop it now? | keep · **drop** | **Drop** (the plot-tap callout now says it) | small |
| 5 | Links that start with an icon | **A: underline the words only** · B: chevron, no underline · C: soft chip | **A** | small |
| 6 | Almanac layout | A: tidy list · **B: the shelf** · C (bold): covers you tap through to a chapter page | **B**, with A's row rules inside | medium |

---

## 1. Disabled states

**What the player feels:** sometimes a "no" wiggles and points at why, and sometimes the tap just dies. On a phone,
a dead tap feels broken, because there's no hover to hint that it was off.

### Inventory: every control that can't act, and what a tap does today

**Shakes (the nudge: warning ring, a 360ms shake, a callout, the missing currency pulses)**

| Thing | Looks | Code |
|---|---|---|
| Empty plot tapped with a seed you can't pay or water | normal plot, `Plant` pill | `actions/gardenActions.ts:41, :46, :61` → `shortNudge.ts:8` |
| Empty pot tapped with a herb you're short for | normal pot | `actions/potActions.ts:20` |
| ＋ corner with no open plot beside it | **dimmed** (`aria-disabled`) | `garden/PotSpot.tsx:14`, `actions/loosePotActions.ts:17` |
| Research-locked single plot (🔒 tile) | **locked** look | `garden/LockedTile.tsx:48` → `panelActions.ts:68` (`nudge`) |
| Rename with an empty name | field | `common/RenameField.tsx:41` (shake only) |

**Callout, no shake**

| Thing | Looks | Code |
|---|---|---|
| Held plot (tutorial) | dotted, 🪧 `After 🎃` (`aria-disabled`) | `garden/HeldTile.tsx:8`, `gardenActions.ts:83` |
| Loose pots chip | chip | `loosePotActions.ts:25` |
| Currency in the top bar | normal | `header/ResourceBar.tsx:38` (explains, isn't blocked) |

**Opens its details, and the disabled button inside says why**

| Thing | Code |
|---|---|
| Rocky plot you can't afford (warning dashed tag) | `garden/ClearTile.tsx:30` |
| ＋ make-a-pot corner, short | `garden/MakePotCorner.tsx:22` |
| Waiting fruit, short of water | `garden/WaitingPlot.tsx` (the D-fruit-drink rule: no pulse, so it never reads as "thirsty") |
| Research-locked fenced land | `garden/Meadow.tsx:20` |
| A place that isn't open yet (rail or tab) | opens its lock line, `panels/PlaceEntry.tsx:53`, `Tab.tsx:28` |
| Short seed packet | **selects** (D36); the seed card says what's short, `garden/SeedChip.tsx:27` |

**Native `disabled`: a tap does nothing at all**

| Button | Its label when off | Code |
|---|---|---|
| 👷 Build / Make bigger / Clear plot / Make pot | `Need 57 more 🪙`, `Builder busy · 12m` | `common/BuildButton.tsx:29` (used by `WellTab.tsx:46`, `HiveBuildRow.tsx:15`, `BoxesRow.tsx:26`, `BuildDetails.tsx:34`) |
| Hive build before it opens | `−90 🪙` (lock line says why) | `HiveBuildRow.tsx:15` (`locked`) |
| Almanac study | `15 🍯 20 📖` / `Need 5 more 📖` | `panels/StudyButton.tsx:15` |
| Take buttons | `Hive full` | `garden/TakeButtons.tsx:22` |
| Fruit drink | `Need 5 💧` | `garden/DrinkBox.tsx:21` |
| Water a kept plant | `Need 6 💧` | `friends/CareBox.tsx:34` |
| Take line seeds | `Pouch full` | `mothers/LineSeedsButton.tsx:20` |
| 🌸 Pair | why, in the subline | `pairing/PairButton.tsx:18` |
| Take the seedling | `Your seeds are full` | `pairing/SeedlingCard.tsx:54` |
| Rest switch, Resting half while pollinating | `Pollinating · 40s` | `mothers/RestSwitch.tsx:30, :45` |
| (dev) Learn | none | `dev/LearnRow.tsx:22` (dev only; out of scope) |

**Two clear outliers:** the 🔒 research plot shakes but the 🪧 held plot doesn't, though both look locked. The dimmed
＋ corner looks disabled but shakes.

### Options

**A. "Looks off, stays quiet" (formalise today).** A control that looks disabled and says why on itself does nothing.
Only things that look normal but can't act (plot, pot) shake. Fix the two outliers so they stop shaking (🔒 plot,
dimmed ＋).
- Pros: the least change. The shake keeps its meaning of "surprise, you can't".
- Cons: **it keeps the dead tap KC flagged.** 13 buttons still do nothing on a phone.

**B. "Every blocked tap answers the same way" (recommended).** Whatever the reason, a blocked tap gets the same soft
"not yet": the nudge ring and the 360ms shake on what you tapped (reduced motion: the ring only, no shake). Then:
- the **reason** shows where it isn't already visible: a callout on tiles, pots, corners and locked land. A button
  that already says why (`Need 57 more 🪙`) gets no callout; its subline does one 1-cycle warning flash instead.
- the **missing currency pulses** in the top bar when the reason is a currency.
- Disabled buttons switch from `disabled` to **`aria-disabled="true"`**. They keep the same grey dashed look, but they
  can be tapped and focused, so screen-reader users can reach the reason (today, keyboard users skip right past it).
- What doesn't change: the short packet still selects (it's a pick, not an action), and the waiting fruit and the
  rocky plot still open their details (they're the place to act; no pulse on water, the "thirsty" rule).
- Pros: one rule, no dead taps, better accessibility, and it extends R2 #14/#15 ("every tap answers where you tapped"),
  which the disabled buttons break today.
- Cons: more shaking overall. It's gentle (3px, 360ms) and only ever follows your own tap, never comes unasked.
  The developer changes about 12 buttons plus one shared helper.
- Size: **small** (one `BlockedButton` wrapper or a prop on the shared button, plus the outlier fixes).

**C. "Nothing shakes".** Retire the shake everywhere: a blocked tap shows the callout (or the flash on a button) and
the currency pulse.
- Pros: the calmest option, and very cozy.
- Cons: drops a cue KC already approved (R2), and a callout alone on a tile is easy to miss on a phone, where the
  thumb covers the tile.
- Size: small.

**Recommendation: B.**

**Style guide rule (§4, "Blocked taps"):** *A control that can't act now still answers a tap, and always the same way:
the nudge (ring + 360ms shake; reduced motion: ring only), plus the reason where it isn't already on the control, plus
a pulse on the missing currency. Never use native `disabled` on a player control; use `aria-disabled="true"` with the
disabled look. A pick (seed packet) is never blocked.*

---

## 2. Tile pills

**What the player feels:** six white pills that look the same but mean four different things. `Plant` is a verb,
`+4 🪙` is what you'll get, `Sunflower` is a name, `−25 🪙` is a price, and `🌱 Soil 2` / `After 🎃` are locks. You
can't learn one meaning for "the white pill".

### Inventory

| Pill | Where | Says | Kind | Code |
|---|---|---|---|---|
| `Plant` (`Plant · 3 💧` beside chives) | empty bed, under the ghost sprite | what a tap does | **action** | `garden/EmptyPlot.tsx:23`, `labels.ts:15–18` |
| `+4 🪙` | ready, one-tap harvest (and a flower waiting for the Hive) | what a tap gives | **gain** | `garden/ReadyTag.tsx:14` |
| `Sunflower` | ready with 2+ choices | its name (**cut off to `Sunfl…` on phones**) | **name** | `ReadyTag.tsx:15` |
| `−5 💧` | waiting fruit | the drink's price | **cost** | `garden/WaitingPlot.tsx:31`, `labels.ts:36` |
| `−25 🪙` / `Clear · −25 🪙`, warning + dashed when short | rocky plot | the clear price | **cost** | `garden/ClearTile.tsx:24–26`, `labels.ts:154` |
| `After 🎃` | held plot (tutorial) | the gate | **lock** | `garden/HeldTile.tsx:11`, `labels.ts:164` |
| `🌱 Soil 2` (dashed) | research-locked fenced land, with 🔒 | the gate | **lock** | `garden/Meadow.tsx:23` |
| *(no pill)* 🔒 only | research-locked single plot | the gate | lock | `LockedTile.tsx:47–51` (inconsistent with the row above) |
| `✓ Ready`, `✓ Gift`, `🌳 Ready` | top corners | state | **status** (corner pip) | `garden/CornerMarks.tsx:3–10` |
| `→ 🪻` | seeding plot, top left | what it becomes | status | style guide §4 "Plot, seeding" |
| rose name pill | friend tile | who they are | **identity** | `friends/FriendTile.tsx:31` (`.ribbon`) |
| plain name + bar + time | growing / seeding | name, then progress | (text, no pill) | `GrowingPlot.tsx:25`, `SeedingPlot.tsx:21` |

All bottom pills share `.tag` (`style.css:325`). There's no `.tag.gain` rule, so a gain looks exactly like a cost.

Mockup: [phone](mockups/consistency-pills-phone.png) · [desktop](mockups/consistency-pills-desktop.png) ·
[html](mockups/consistency-pills.html). The same eight tiles appear in every row. (The mock tiles are approximate; the
widths quoted in item 3 are measured in the real build.)

### Options

**A. One look per kind (small).** Keep every pill, but give each kind its own look. Action is primary-soft green, gain
is gold (accent-soft), cost is paper with a minus, and lock is dashed and transparent. A name loses its pill and becomes
plain text, like a growing plant's name.
- Pros: nothing disappears, and the kinds become learnable.
- Cons: four looks for four kinds on a 4-tile-wide bed is still busy. It answers "they communicate different things"
  by labelling the difference, not by removing it.

**B. Pills only for numbers (recommended, small).** A bottom pill means **"this tap changes your stash"**: a gold
**gain** (`+4 🪙`) or a paper **cost** (`−25 🪙`, `−5 💧`; warning + dashed when you're short). Everything else leaves
the pill:
- **Action → nothing.** `Plant` goes. The faded ghost sprite on dashed, furrowed soil already says "a radish goes
  here, tap". The ghost goes up from .45 to .55 opacity so it carries the meaning alone. (Contrast isn't at stake: it's
  decoration, and the label "Empty plot, tap to plant radish" stays.)
- **Lock → the sign on the land.** 🔒 (research) and 🪧 (tutorial) at full glyph size, no pill. A tap already explains
  it (a callout, or the details with the Almanac link). The 🔒 single plot and the fenced land now match.
- **Name → plain text**, like a growing plant (this also fixes `Sunfl…` on phones). The friend's rose name pill stays:
  it's identity (KC #30), not a tile tag.
- **Status → corner pips**, unchanged.
- Pros: two meanings, both learnable at a glance (gold = you get, paper with a minus = you pay). Three fewer pills on a
  typical early bed. It matches §4a's sign rules.
- Cons: a new player loses the word `Plant` on the first bed. The tutorial's gardener already says "tap an empty plot",
  so I think that's enough, but **mark unsure**: worth watching in the first-session playtest. The tutorial plot can
  keep `Plant` until the first seed goes in, if KC wants a safety net (one extra condition).

**C. Quiet bed (bold, small).** No bottom pills at all. Corner pips carry state; prices and gains live only in the
details and the toast.
- Pros: the calmest bed, with the most room for the art.
- Cons: you lose "can I afford to clear this?" at a glance, and the ready gain that makes harvesting feel good before
  the tap. It also adds a corner mark for the waiting fruit. Too quiet for an idle game, where glancing *is* the loop.

**Recommendation: B.**
- **"Is the Plant pill on a bed needed?"** No. The ghost sprite is the better indicator. Make it a bit stronger
  rather than adding a new mark.
- **"Is Soil 2 on locked plots needed?"** No. The 🔒 says "locked", and one tap says "Opens with 🌱 Soil 2" with a
  link to the Almanac, the same as the single 🔒 plot does today.

**Style guide rule (§4, "Tile pills"):** *A tile's bottom pill holds a number and nothing else: a gain (accent-soft,
`+4 🪙`) or a cost (surface, minus first, `−25 🪙`; warning + dashed when short). State goes in a corner pip, a name is
plain text (a friend's rose name pill is the one exception), and a lock is a sign on the land (🔒, 🪧) with its reason one
tap away. No verbs on tiles.*

---

## 3. The rocky plot's tag (`Clear · −n 🪙`)

**Why the dot looks funny:** ` · ` joins two parts of one phrase (§4a), but here it joins a verb to a signed number:
"Clear, minus 25". Since the `−` was added (§4a, the copy-rules pass), the dot and the minus sit side by side as two
small marks.

**The width budget is also broken now.** The container query switches to the long form at 126px of tile content
(`style.css:384–391`). That was measured for `Clear · 1800 🪙` before the `−` was added. Measured in the build today:

| Text | Width | Fits? |
|---|---|---|
| `Clear · −1800 🪙` | 137px | **no**: widest desktop tile content is 130 (1440) / 121 (1280); clips to `…` |
| `Clear · −25 🪙` | 120px | yes at 1440 |
| `Clear −1800 🪙` | 129px | just, at 1440 only |
| `−1800 🪙` | 90px desktop / **71px phone** | desktop yes; **phone no**: tile content at 360 is 65px |
| `−25 🪙` | 57px phone | yes |

(Prices of 1,200 and 1,800 are plots 10–11, so this is late game. Nobody has hit it yet.)

### Options (mockup: the "Item 3" rows in [consistency-pills](mockups/consistency-pills-phone.png))
1. **`−25 🪙` at every width (recommended).** The same form as every other cost pill (item 2 B), and the rocks already
   say "clear". The container query and the second span (`tag-long` / `tag-short`) go away. For 4-digit prices on
   phones, the tag's inline padding drops from 10px to 6px on a narrow tile (71 → 63px, fits 65).
2. **`Clear −25 🪙`** (no dot). It keeps the verb, but it's still a verb in a pill (against item 2 B), still needs the
   container query, and fits 1800 only at 1440.
3. **`Clear`** with the price only in the details. It's honest about what the tap does, but you lose the price at a
   glance, which is what you're saving toward.

**Recommendation: 1.**

**Style guide rule (§4a):** *Never join a verb and a signed number with ` · `. A cost on a tile is the number alone
(`−25 🪙`); the verb lives on the button inside.*

---

## 4. Buttons and tags never wrap

### Is "Need n coins" on the shop button a regression? No.
I checked the history of `src/ui/panels/seedsStatus.ts`:
- **D84** (`53229b9`, KC #131) dropped the *price* from the Seeds rail entry (the old Shop) but **kept** `Need 3 🪙`,
  `Well too small` and `Need a 🪴 pot`, on purpose. Its stated reason: "on desktop, with another place open, the rail
  is the only spot that says why a tap does nothing".
- **D91** (`d62be20`) then dropped `N left` and again kept the need detail.
- It has shown since `72f174f` (D47) without a break. **So it isn't a bug, and I haven't logged it in `bugs.md`.**
  KC's memory is of #131, where the price went.
- **Mark unsure:** "the shop button" could also mean the 👷 build buttons (`Need 57 more 🪙`), which have always said
  this by design (D46). If that's what KC meant, item 1 B still applies and the label stays: it's the reason.

**Recommendation: drop it now.** With item 1 B, an empty plot tapped with a seed you can't afford answers right there
with `Need 3 more 🪙`, and the seed card says it too. That retires D84's reason. The rail entry becomes one line, the
pick (`🫜 Radish`). This needs a PM call because it amends D84/D91.

### Inventory: labels that wrap or cut off (scanned at 360, 390, 1280, 1440 with 8 presets)
Method: set `white-space: nowrap` on each button, tag, pill and status, and flag any whose height drops (it was
wrapping) or that clips. Not scanned: pairing and hatch popovers, and ready-plot details with 3 choices.

| # | Label | Where | Width | What happens | Fix |
|---|---|---|---|---|---|
| W1 | **`🍓 Strawberry`** (KC's "strawberry selected") | Seeds rail entry status, desktop ≥1200 | 96px slot | the emoji sits alone on line 1 and the name drops to line 2 (and `Need N 🪙` makes a third) | `.place-status`: `white-space: nowrap; overflow: hidden; text-overflow: ellipsis` (`style.css:1168`, `PlaceEntry.tsx:28`). With 4b, nothing else goes in the slot. Long names (`Strawberry`, `Sunflower`) cut off to `Strawb…` only if they don't fit; at 96px `🍓 Strawberry` is about 100px, so also trim the emoji gap to `--space-2`. **Unsure** whether that's enough for every name: the developer measures the longest plant name, and if it doesn't fit the emoji goes and the name stays |
| W2 | `Need 168 🪙` (detail line 2) | same | | intended 2nd line, but a 3rd with W1 | dropped by 4b |
| W3 | `Sunflower` ready tag | ready plot with 2+ choices, phone | 63–71px | clips to `Sunfl…` | item 2 B: plain text name like a growing plot (same ellipsis, no pill padding: fits 8 letters) |
| W4 | `Clear · −1800 🪙` / `−1800 🪙` | rocky plot, desktop / phone | | clips (item 3) | item 3 option 1 |
| W5 | Kind tabs `Veggies · Flowers · Fruits` | phone seed dock at 360 | | **the row** wraps: Fruits drops to a second line (fine at 390). A 4th kind (Herbs) wraps at 390 too | at <390, kind tabs go icon + name at `--text-sm` with padding `--space-3`, `flex: 1`; with 4+ kinds the row scrolls sideways (with a fade at the edge) instead of wrapping. **Mark unsure**: needs a quick check with Herbs in |
| W6 | `I can build one thing at a time` | What I can build head subline, 360 | 340 popover | wraps to 2 lines | allowed (a subline is a sentence, not a button), but shorten it to `One job at a time` (it fits) |
| W7 | `📦 Boxes · holds 5` | Hive row title, 360 | | wraps after `·` | row text, so allowed by the rule; still, `· holds 5` moves to the subline (`Holds 5 · → 6 · 10m`) |
| W8 | Almanac result lines (`… 1m → 48s · 15m`) | Almanac, all widths | | the time wraps onto its own line | item 6: the time moves onto the study button |

No 👷 build button, take button, study button or tab label wraps today; their sublines are separate lines by design.

**Style guide rule (§3 / §4a, "One line"):** *Buttons, tabs, tags, pills, chips and rail statuses are one line,
always: `white-space: nowrap`, with an ellipsis if they overflow (screen readers still get the full label). A label
that doesn't fit at 360px gets shorter words, not a second line. A button may have one subline, also one line. Only
prose (helper text, callouts, lock lines, More info) wraps.*

---

## 5. Links with icons

Today the underline (`style.css:271` `.text-link`, `:1318` `.req-link`) runs under the emoji and the space after it.
You can see it on `🪣 Well`, `🪨 A plot` (What I can build), `🌱 Soil 2` (lock lines) and `🐝 Hive` (Almanac hint).
The links: `common/GoLink.tsx`, `common/ResearchLink.tsx`.

Mockup: [phone](mockups/consistency-links-phone.png) · [html](mockups/consistency-links.html)

- **A. Underline the words only (recommended).** `.req-link { text-decoration: none }` and the underline goes on the
  text part. `IconText` already wraps each emoji in `.ic`, so the developer wraps the text run in a span too, or gives
  `.req-link .ic` `display: inline-block`, which stops the decoration from reaching it. The gap after the icon becomes
  a margin, not an underlined space.
  - Pros: the standard link cue stays (it doesn't rely on colour alone, WCAG 1.4.1), and the line looks tidy.
  - Cons: none worth naming.
  - Size: small.
- **B. No underline, `›` after.**
  - Pros: cleaner.
  - Cons: in a sentence, green bold text is colour-only, and `›` already means "show more" in More info ▸.
- **C. Soft chip.**
  - Pros: very tappable.
  - Cons: a chip reads as a tag or a button, against item 2's "fewer pills".

**Recommendation: A.**

**Style guide rule (§4 Text link):** *The underline goes under the words only, never under an icon or the space after
it.*

---

## 6. The Almanac

**What the player feels (KC: "busy and lots of whitespace"):**
- Every row has a different shape. Bees knobs are indented under a heading with no icon of their own; chapters have
  icons and `Next:`; Herbs has a lock line *and* a Next line.
- Short times like `· 15m` wrap onto their own line, which leaves ragged gaps.
- The study button holds a price with no minus (against §4a), and sometimes a second line.
- Everything shows at once, so the eye has nowhere to land.

Current code: `panels/ResearchTab.tsx`, `AlmanacRow.tsx`, `StudyButton.tsx`. Screens today:
- 390: see `hiveAlmanac` in the playtest build
- the [research-tree proposal](2026-12-10-research-tree.md) has the fuller future design

Mockups, all three in the same state:
- [A](mockups/consistency-almanac-a-phone.png) · [B](mockups/consistency-almanac-b-phone.png) ·
  [C](mockups/consistency-almanac-c-phone.png)
- [board](mockups/consistency-almanac-board.png) · [html](mockups/consistency-almanac.html)

The desktop panel is 400px, so each option shows the same there as on the phone.

### A. Tidy list (small)
```
[🐝] Busy wings (Lv 0)            [ −10 🍯 ]
     🌻 in the Hive 1m → 48s      [  15m   ]
[🐝] Rich comb (Lv 0)             [ −10 🍯 ]
[🌱] Soil (Lv 1)                  [−15 🍯 −20 📖]
     Bigger garden: plots 7–12    [Need 5 more 📖]
[🌿] Herbs (Lv 0)  🔒 Opens with Soil 2   [ −40 🍯 −60 📖 ] (off)
```
- **Layout:** every row is the same grid: a disc, the name with a `Lv` badge, one result line (2 lines at most, then
  `…`), and the button.
- **Button:** shows the price with a minus over the time, like 👷 Build. While you're short, the time gives way to
  `Need N more`.
- **Locked row:** the lock line replaces the result line.
- **Spacing:** no group headings, no indents, even row height.
- **Taps:** study = 2 (tab → button), no change.
- **Pros:** a straight fix of today's mess, with nothing hidden.
- **Cons:** still everything at once. With 5 chapters × 2–3 knobs (the D29 plan), the list grows to 13+ rows.

### B. The shelf: one book open (recommended, medium)
```
╭ [🐝] Bees                 0 ▾ ╮
│   Busy wings · Lv 0   [−10 🍯 / 15m]
│   Rich comb · Lv 0    [−10 🍯 / 15m]
╰─────────────────────────────╯
[🌱] Soil     Next: bigger garden · need 5 📖   1 ▸
[💧] Water    Next: bigger batches              0 ▸
[🌿] Herbs    🔒 Opens with Soil 2           (dashed)
```
- **Layout:** each chapter is a book spine with its disc, name, a big level number and one goal line. One book is open
  at a time, and opening one closes the other (`--dur-base`; instant under reduced motion).
- **Which book opens:** the one being studied, else the last one you opened.
- **Taps:** status = 0. Study = 2 in the open book, 3 in another.
- **Hidden:** the closed books' knobs.
- **Pros:**
  - It's the "click through" KC asked for, without leaving the page.
  - Every chapter's level, goal and lock shows at a glance, which is the D29 choice.
  - It scales downward and matches research-tree option B, so it's one design, not two.
- **Cons:**
  - One more tap for another chapter.
  - The accordion needs a small height animation.
- **Inside the open book:** A's row rules (price with a minus over the time, one result line).

### C. Book covers → chapter page (bold, medium-big)
```
┌───────┐ ┌───────┐
│🐝 Bees│ │🌱 Soil│        tap →   ‹ Almanac
│ Lv 0  │ │ Lv 1  │                [🐝] Bees · Lv 0  ○○○○○
│Can study│ │Need 5 📖│              Busy wings · Lv 0  [−10 🍯 / 15m]
└───────┘ └───────┘                Rich comb · Lv 0   [−10 🍯 / 15m]
┌───────┐ ┌ ─ ─ ─ ┐
│💧 Water│ │🌿 Herbs│
└───────┘ └ 🔒 Soil 2┘
```
- **Layout:** a 2-column grid of book covers, each with a tinted spine and a state chip (`Can study`, `Need 5 📖`,
  `📖 9m`, `🔒 Soil 2`). A tap goes to the chapter page, with back `‹ Almanac` and the beads.
- **Taps:** study = 3, always.
- **Pros:**
  - The calmest first screen, and a real "bookshelf" identity (ours, not an OGame tech table).
  - Room for chapter art later.
- **Cons:**
  - Always one more tap.
  - Comparing knobs across chapters means going back and forth.
  - Needs a back pattern we don't have yet: a new navigation layer. On phones that also means handling the back
    gesture.

**Recommendation: B**, with A's row rules inside the open book.
- **If B waits on the research-tree decision,** ship **A** now as the stopgap. It's small, and its rows are exactly
  what B's open book holds, so nothing is thrown away.
- **Mark unsure:** whether KC wants the Almanac to look like research-tree B. That proposal is still Pending, so
  please decide the two together.

**Style guide rule (§4, "Almanac"):** *Every Almanac line has the same anatomy: disc · name + `Lv` · one result line ·
the study button. The study button is shaped like the 👷 build button: the price with a minus, over the time, or over
`Need N more` while you're short. One chapter is open at a time.*

---

## Tap counts after the recommendations
- **Check-in:** harvest = 1 tap per ready plot (unchanged); replant = 1 (unchanged; the plot keeps its ghost sprite);
  collect a gift = 2 (unchanged).
- **A blocked tap:** still 1 tap, and now it always answers.
- **Almanac study:** 2 in the open chapter, 3 in another (today: 2).
- **Hidden to get there:**
  - the `Plant`, `Soil 2` and `After 🎃` words (one tap explains them)
  - the closed chapters' knobs
  - `Need N 🪙` on the Seeds rail (said on the plot tap and on the seed card)

## Accessibility notes
- Item 1 B makes disabled reasons focusable and reachable for screen readers (`aria-disabled`); today, native
  `disabled` hides them from keyboard users.
- Item 2 B never relies on colour: gain and cost differ in fill *and* sign (`+` vs `−`); short adds a dashed edge.
- Reduced motion: the nudge drops the shake and keeps the ring (as today), and the accordion opens instantly.

## Files
- Mockups:
  - [consistency-pills.html](mockups/consistency-pills.html) ([phone](mockups/consistency-pills-phone.png),
    [desktop](mockups/consistency-pills-desktop.png))
  - [consistency-links.html](mockups/consistency-links.html) ([phone](mockups/consistency-links-phone.png))
  - [consistency-almanac.html](mockups/consistency-almanac.html) ([board](mockups/consistency-almanac-board.png),
    [A](mockups/consistency-almanac-a-phone.png), [B](mockups/consistency-almanac-b-phone.png),
    [C](mockups/consistency-almanac-c-phone.png))
- Render: `node design/ui/mockups/consistency-render.cjs` (Playwright on `NODE_PATH`).
- Once KC decides: the style guide (§3, §4, §4a) and `src/theme.css` get the five rules. The only new tokens are
  `--tag-pad-tight` (6px) and, for 1 B, nothing new (`--nudge-ring` and `--dur-nudge` already exist).

## Discussion
_(none yet)_

## Decision
- **4b, `Need N 🪙` on the Seeds rail entry: drop it (KC, 2026-12-10), see D143 in
  [open-questions](../open-questions.md).** KC confirmed the Seeds rail entry is the button meant. Amends D84 and D91.
  `Well too small` and `Need a 🪴 pot` stay for now; whether they go too is part of 4a.
- **Items 1, 2, 3, 4a, 5 and 6: as recommended (KC, 2026-12-10: "yea go with the recommendations"), see D144.**
  Blocked taps B, tile pills B, the rocky tag `−25 🪙`, never wrap with fixes W1–W8, underline the words only, the
  Almanac shelf B with A's row rules. On the rail (4a / W1): one line, the pick; `Well too small` goes too, and
  `Need a 🪴 pot` goes only if a tap already says it (PM call, KC can override). Item 6 is the layout D132 already
  picked for the research tree, so that question stays settled.
- **Build order (D145, KC direction):** items 1–5 and 4b now, before D29 slice 1; item 6 after slice 1.
- **Artist calls on the build (artist, 2026-12-10; the look is the artist's, KC or the PM can override).** Raised by
  the developer while building D139–D141, D143, D144 items 1–5 and D146; measured in the real build at 360, 390, 1280
  and 1440 (own server, dev presets).
  1. **Long plant names on the Seeds rail: accept the ellipsis, keep the emoji, and win 6px.** The entry's inline
     padding and icon gap go from 10px to `--space-4` (desktop only), so the status slot is 102px, not 96. That fits
     `🍓 Strawberry` (100), `🍒 Cherry tree` (100), `🍋 Lemon tree` (99), `🥒 Cucumber` and `Need a 🪴 pot` (97). Four
     late plants still cut off: `🌼 Night jasm…` (115), `🍠 Sweet pota…` (113), `🎃 Giant pump…` (121), `🫐 Blueberry…`
     (126). The emoji stays first: it's the part that matches the ghost sprite on the bed, so a cut name still reads.
     A seedling pick becomes `🌱 Pip × Moss` (was `Pip and Moss's 🌱`, 123px: the cut ate the 🌱, the only part that
     said what it was). Rejected: a wider rail (every plot on the 1280 bed shrinks for four late names); shorter display
     names (names come last, and they're placeholders); dropping the emoji (loses the match with the bed).
  2. **Chives' `−4 💧` on an empty plot: confirmed as a cost pill.** It holds a number, it's what this tap takes, and
     it's the price that differs from the seed card's (`−8 💧`): the only place the player sees chives' saving as a
     number (herbs already feel weak early, #26). Ordinary empty plots stay pill-free. Fix: on phones the 🌾 mark sat on
     the pill's end at 360; it now sits above it. Rejected: dropping it (the herb's effect would show only as a badge).
  3. **The held plot's 🪧: full glyph size**, like the fenced land's 🔒 (the tile-pills rule: a lock is a sign on the
     land). With the tag gone the tile had room, and the two "not yet" signs now match. Style guide fixed.
  4. **`Need a 🪴 pot` stays as the Seeds rail's second line, the one exception.** It can't fold into one line: `🌿
     Basil · Need a 🪴` is about 150px in a 102px slot. It now fits whole (before the 6px it showed `Need a 🪴 p…`). It
     goes back to the PM per D144 4a: if the herb's plot-tap callout said `Need an empty 🪴 pot` (the seed card's
     words) instead of `Herbs grow in pots on the corners`, the line could go and the rail would be one line always.
