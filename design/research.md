# Research: the Almanac

> **Superseded direction (2026-12-09):** see D29 in `open-questions.md` and Follow-up 3 in
> `proposals/2026-12-09-tech-tree-research.md` (seed track + building knobs + research with %
> boosts). v2 below is still what's built; v3 is not going ahead as written.

## v3: levels are knowledge, upgrades are built (draft for KC, 2026-12-08)

**Status: paused, not built (KC, 2026-12-08).** KC worried the design is turning into an OGame
reskin ("an inspiration, not a definition"). See `open-questions.md` #24 for the discussion and
the *field journal* idea to sketch next session. v2 (below) is what's built and playable.

KC's direction (2026-12-08): the Almanac is research levels; **levels unlock the actual upgrades**,
which are a separate action with their own cost and time (OGame: research is a requirement, the
ship or building is built separately). Answers so far:
- **Seeds need no second step:** they appear in the shop once you have the levels.
- **Upgrades use the shared builder slot** (with the well, plots, hive).
- **Times and costs: iterate later.** Early upgrades build fast so day 1 doesn't drag.
- **Levels:** mostly pure knowledge. A level may also scale one thing OGame-style (Energy tech →
  fusion output), but only as a visible number on that thing, never a hidden %. One candidate below.

### How it reads in the game
- **📖 Almanac tab:** each chapter shows its level, the next level's cost and time, and **what it
  opens** ("Bees 2 opens: 🏠 Roomy hive (with 💧 Water 1)").
- **Each upgrade lives where it applies** and says what it needs until you have it:
  `🏠 Roomy hive · needs 🐝 Bees 2 + 💧 Water 1` → then `🏠 Roomy hive · 80 🪙 · 30m [Build]`.
- Cross-chapter needs move from levels to upgrades (that's where "which chapter next" bites).
  Levels inside a chapter just need the previous one (Herbs 1 still needs 🌱 Soil 2).

### Upgrades (built with the builder) [PLACEHOLDER: needs, costs, times]

| Upgrade | Where | Needs | Build |
|---|---|---|---|
| 🏠 Roomy hive (5 → 10 flowers) | 🐝 Bees tab | 🐝 2 + 💧 1 | 80 🪙 · 30m |
| 🐝 Busy bees (a third faster) | 🐝 Bees tab | 🐝 3 + 🌱 1 | 150 🪙 · 1h |
| 💧 Bigger batches I (+12 / 30m) | 🪣 Well tab | 💧 1 | 100 🪙 · 30m |
| 💧 Bigger batches II (+30 / 1h) | 🪣 Well tab | 💧 3 + 🌱 2 | 400 🪙 · 2h |
| 💧 Bigger batches III (+80 / 2h) | 🪣 Well tab | 💧 5 + 🌱 4 | 1500 🪙 · 8h |
| 🌱 Clear the field (opens plots 7–12; each plot still bought) | Garden, on the fence | 🌱 2 | 120 🪙 · 30m |
| 🪴 Herb pots | Garden corners | 🌿 1 | 50 🪙 per pot (as now) |

Bigger batches become your choice of when to switch (KC wanted that).

### Seeds (no build step)
🪻 Lavender, 🍀 clover: 🐝 1 · 🌹 rose, 🌷 tulip: 🐝 4 · 🌽 corn: 🌱 1 · 🫐 blueberry: 🌱 3 ·
🍇 grapevine: 🌱 4 + 💧 2 · 🍒 cherry, 🍎 apple: 🌱 5 · 🪷 water lily: 💧 2 · 🍋 lemon: 💧 4 + 🌱 4 ·
🌿 basil: 🌿 1 · 🌾 chives: 🌿 2 · 🍃 mint: 🌿 3.

### Scaling by level (OGame-style) — candidate, KC to keep or drop
- **🐝 Bees: the hive holds +1 flower per Bees level** (KC's parked idea), shown on the hive as
  its slot count. Replaces today's Bees 5 "+1 room". Roomy hive stays the big jump.
- Not proposed yet: Herbs levels making herbs stronger (parked per-herb research idea).

### Questions for KC
1. Keep the Bees scaling (+1 hive slot per level), or levels do nothing by themselves?
2. Is "Clear the field" right for plots 7–12 (a build, then each plot as now), or should Soil 2
   just open the fence like today?
3. Some levels now open only an upgrade with another chapter (e.g., 💧 1 alone opens Bigger
   batches I; with 🐝 2, Roomy hive). OK for a level to open nothing on its own sometimes, as in OGame?

---
## v2 (built 2026-12-08)

Honey and 📖 notes show from the start (KC). The tab is **📖 Almanac** and opens when the beehive
is built (KC). Harvests can go to 📖 only from then.

### v2 in one screen
- **Four chapters** (branches): 🐝 Bees, 🌱 Soil, 💧 Water, 🌿 Herbs. Each has levels.
- **Every level unlocks something concrete** (a seed, a building upgrade, plots), shown as the
  goal before you start it. Some unlocks need levels in two chapters.
- **The choice is which chapter to raise next.** One research at a time (the slot stays).
- **Costs: honey + 📖 notes.** Honey from the bees (as now). **📖 Notes come from harvests:** a
  ready plot gets a third button next to 🪙 and 🍯: **📖 +N**, where N = the water the plant
  drank (KC's rule). So every harvest is a choice: coins now, or knowledge. Fruit and herb picks
  count too (N = their planting water ÷ 3 `[PLACEHOLDER]`, since one planting gives many picks).
- Coins stay for physical things (seeds, plots, pots, the well, the hive). The well's size
  upgrade stays a building (coins).

### 📖 Notes on the plot (replaces the basket idea)
```
 ┌─────────┐
 │   🥕    │   +12 🪙   (sell)
 │ +12 🪙  │   +3 🍯    (flowers, to the bees)
 │ +6 📖   │   +6 📖    (to the Almanac)
 └─────────┘
```
📖 is a counter like honey (a pill at the top from the start, like honey: KC). Nothing waits in a basket.

### Chapters and levels [PLACEHOLDER: costs double per level, times grow]

| Lv | 🐝 Bees (🍯 only) | 🌱 Soil (🍯 + 📖) | 💧 Water (🍯 + 📖) | 🌿 Herbs (🍯 + 📖) |
|---|---|---|---|---|
| 1 | 🪻 Lavender + 🍀 clover | 🌽 Corn | Bigger batches I | (needs 🌱 2) pots + 🌿 basil |
| 2 | 🏠 Roomy hive | 🌱 Bigger garden (plots 7–12) | 🪷 Water lily (thirsty flower) | 🌾 Chives |
| 3 | 🐝 Busy bees | 🫐 Fruit bushes | Bigger batches II | 🍃 Mint |
| 4 | 🌹 Rose, 🌷 tulip | 🍇 Grapevine (+ 💧 2) | 🍋 Lemon tree (+ 🌱 4) | thyme (once notes exist: more 📖) |
| 5 | +1 hive room per level from here (parked idea) | 🍒 Cherry, 🍎 apple | Bigger batches III | dill (bees work faster) |

Rough cost per level: 5, 15, 40, 90, 200 🍯 (Bees: double that), plus 0, 20, 60, 150, 400 📖;
time 5m, 30m, 2h, 6h, 12h. Herbs 1 is meant to land around the end of the first week.

**Bigger batches** (D27's main lever): the well fills in bigger, less frequent batches, a bit
more water per hour each time, so long crops become the best use of water and checking in less
often isn't a loss. Example: +5/15m → +12/30m → +30/1h → +80/2h. You choose when to take it
(it's a level you start), so it never feels taken away.

### Research tab (book)
```
📖 The Almanac                                    🍯 42 · 📖 18
🐝 Bees    Lv 2  → 3: 🐝 Busy bees        40 🍯 · 2h        [Study]
🌱 Soil    Lv 1  → 2: 🌱 Bigger garden    15 🍯 20 📖 · 30m [Study]
💧 Water   Lv 0  → 1: 💧 Bigger batches   5 🍯 · 5m         [Study]
🌿 Herbs   🔒 needs 🌱 Soil 2
Studying: 🌱 Soil 2 · 12m left
```
Elsewhere, locked things say where they come from, as now ("🔒 🌱 Soil 2").

### What moves where (today → v2)
Lavender → Bees 1; Roomy hive → Bees 2; Busy bees → Bees 3 (the either/or fork is gone: "which
chapter next" is the choice); Corn → Soil 1 (potato stays free); Bigger garden → Soil 2; Fruit
bushes → Soil 3; Herb lore 1–3 → Herbs 1–3. Almanac-locked plants get real levels (table).

### Questions for KC
1. **📖 notes from every harvest** as the second research cost (with a third button), or only
   from some (e.g., veggies)? And is "water drank" still the right worth?
2. **Bigger batches as Water lore's job**, chosen by the player? Or should it happen on its own
   as you level something else?
3. **Bees chapter costs honey only** (as drafted) or honey + 📖 like the others?
4. Is the Roomy hive / Busy bees either/or worth keeping as a choice inside a chapter?
5. Do a 5th chapter later for ☀️ Sunlight, or fold it into the others?
6. Names: Almanac / chapters / notes / "Study" (names last; fine as placeholders?).

---
*First draft (2026-12-08), kept for history. Superseded where v2 differs.*

## The idea (KC, 2026-12-08)
- **Both:** a few knowledge branches with levels, OGame-style. Levels don't give % bonuses;
  reaching a level **unlocks something concrete**, sometimes needing levels in two branches.
- **The choice is which branch to raise next**, depending on what you want first. Always show
  the next unlock as a goal ("Corn at Soil 2"), so there's no math.
- **Honey is the research currency.** Every level costs honey, plus the branch's own resource.
- Endless: higher levels keep costing more, and new content plugs in as "needs X level N".
- One research at a time (the research slot stays).

## Branches

| Branch | Costs | Theme |
|---|---|---|
| 🐝 Bee lore | honey only (more of it) | the hive, flowers |
| 🌱 Soil lore | honey + coins | plots, crops |
| 💧 Water lore | honey + water (taken from the well) | the well |

Water lore paying in water is a choice between planting now and investing. Higher levels cost
more water than a small well holds, so they also need a bigger well, which ties the branch to the
well's Size upgrades without a separate rule.

### Levels [PLACEHOLDER: numbers]

| Level | 🐝 Bee lore | 🌱 Soil lore | 💧 Water lore | Time |
|---|---|---|---|---|
| 1 | 5 🍯 | 5 🍯 + 50 🪙 | 5 🍯 + 40 💧 | 5–10m |
| 2 | 15 🍯 | 15 🍯 + 200 🪙 | 15 🍯 + 80 💧 | 20–30m |
| 3 | 35 🍯 | 40 🍯 + 600 🪙 | 40 🍯 + 150 💧 | 1–2h |
| 4 | 80 🍯 | 90 🍯 + 1500 🪙 | 90 🍯 + 300 💧 | 3–6h |
| 5 | 180 🍯 | 200 🍯 + 4000 🪙 | 200 🍯 + 600 💧 | 8–12h |

Each level costs roughly twice the last, as OGame's do; the exact curve gets tuned in play.

## Unlocks [PLACEHOLDER]

Rule: **every level unlocks something**, so no level is a pure cost.

| Unlock | Needs | Today |
|---|---|---|
| 🪻 Lavender seeds | 🐝 1 | research item |
| 🏠 Roomy hive (holds 10) | 🐝 2 | research item |
| 🐝 Busy bees (a third faster) | 🐝 3 | research item |
| 🥔 Potato seeds | 🌱 1 | free from the start |
| 🌽 Corn seeds | 🌱 2 | research item |
| 🌱 Plots 7–12 | 🌱 2 + 💧 1 | research item (Bigger garden) |
| 🫐 Fruit bushes | 🌱 3 + 🐝 2 | "coming later" |
| Well refill levels 1–2 | 💧 1 | free (honey + coins) |
| Well refill levels 3–4 | 💧 2 | free |
| Well refill levels 5–6 | 💧 3 | free |
| Well refill levels 7–8 | 💧 4 | free |
| (open) | 🐝 4–5, 🌱 4–5, 💧 5 | room for new content |

## Research tab (sketch)

```
🐝 Bee lore      Lv 1   → Lv 2: 15 🍯 · 20m   [Start]
   next: 🏠 Roomy hive
🌱 Soil lore     Lv 0   → Lv 1: 5 🍯 50 🪙 · 10m   [Start]
   next: 🥔 Potato
💧 Water lore    Lv 0   → Lv 1: 5 🍯 40 💧 · 10m   [Start]
   next: well refill 1–2 · with 🌱 2: plots 7–12

Unlocked: 🪻 Lavender
Coming:   🏠 Roomy hive (🐝 2) · 🌽 Corn (🌱 2) · 🌱 Plots 7–12 (🌱 2 + 💧 1) · …
```

Things that need research show it where they live, as now (the Shop, plots, the Well tab):
"🔒 Soil lore 2".

## KC's answers (2026-12-08)
- **Costs: coins are for physical things** (seeds, plots, buildings); coins are the backbone
  currency. **Research costs honey plus harvest.** Like flowers and honey, every harvest is a
  choice: sell it, or put it in the research store. For now every non-flower counts as the same
  "veggie" currency. (Replaces "Soil lore costs coins" and "Water lore costs water" above; the cost
  table needs redoing.) Open: how many veggies each crop is worth (by yield would make carrots
  best; probably a per-crop value, set with the plant list).
- **Water lore replaces the well's refill building path:** refill levels become research.
- **Soil 1 needs a different unlock** (keep potato free).
- **Names:** working name **the Almanac** (the Research tab is a book; branches are chapters).
  Still open: "lessons from the master gardener" (research as the mascot teaching you). KC leans
  Almanac.
- **Roomy hive / Busy bees:** fine as two Bee lore levels (Roomy helps players who leave, Busy
  helps players who are around).
- **Parked, no changes yet:** hive capacity grows **+1 flower per level** instead of 5 → 10, and
  bee speed grows **~10% per level**, so both become ongoing Bee lore steps.
- **Idea: a ☀️ Sunlight branch** (alongside Bee, Soil, Water).
- **Parked idea (KC, 2026-12-08): one research per herb.** Herb lore levels unlock herbs; then
  each herb has its own research line (Basil 1, 2, 3…) that makes that herb stronger. Revisit
  when research is defined further.

## Open questions
1. ~~Roomy hive vs. Busy bees~~ answered in chat: Roomy hive banks more for players who leave
   (pairs with lavender); Busy bees makes more honey per minute for players who are around (pairs
   with sunflowers). Originally: **Roomy hive vs. Busy bees:** today they're an either/or on the way to Bigger garden. In this
   draft they're Bee lore 2 and 3, so the choice is gone. Keep it as a choice some other way, or
   is "which branch next" enough choice?
2. ~~Gating potato~~ → keep potato free; Soil 1 needs another unlock. Originally: **Gating potato at Soil 1:** potato is the 8-hour crop for players who leave. Gating it slows
   them on day 1. Maybe put another unlock at Soil 1 and keep potato free.
3. ~~Paying in veggies~~ → yes, see KC's answers. Originally: **Paying in veggies or flowers:** costs that use harvests would give harvests a second use
   (#17), but veggies sell on harvest, so they'd need somewhere to wait (basket-like). Left out of
   this draft; coins stand in for them.
4. ~~Refill path~~ → Water lore replaces it. Originally: **Does the well's refill path stay a building** (coins + honey, built by the builder) with
   Water lore only unlocking its levels, as drafted, or does Water lore replace it?
5. **Names:** working name the Almanac; master gardener lessons still an option (KC: names last).
