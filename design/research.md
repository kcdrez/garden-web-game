# Research: knowledge branches (draft, 2026-12-08)

Status: **on hold (KC, 2026-12-08)** until the plant list and baseline stats are sketched.
Draft for KC to edit. All names and numbers are `[PLACEHOLDER]` until KC decides.
Replaces the straight-line research path (D22) once built. Decision log: D26 in
`open-questions.md`.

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
