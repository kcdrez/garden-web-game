# Progression tree: every unlock and cost (draft for the simulator)

**Date:** 2026-12-09 · **By:** game designer · **Brief:** [tech-tree-research](../briefs/tech-tree-research.md) · **Direction:** D29 (`design/open-questions.md`), Follow-up 3 in [the tech tree proposal](../proposals/2026-12-09-tech-tree-research.md) · **Status:** draft, KC decides

> **All numbers are best guesses** for a simulator to test pacing. Nothing is tuned and nothing is
> canon. Anything especially unsure is marked `[PLACEHOLDER]`. Plant stats for existing plants are
> copied from `src/game/content.ts` (2026-12-09); if they differ, content.ts wins. Names are
> placeholders (identity first, numbers second, names last).

## 0. Pacing intent (what the sim should test against)

> **Under audit (2026-12-09):** see [target-audit.md](target-audit.md). Most targets below are designer
> guesses, and "4–12h" is not from D27. Don't tune toward them until KC answers the audit's questions.

**Regular player:** 3–5 check-ins a day across ~16 waking hours, one ~8h night. One builder slot, one
research slot. Each check-in: harvest and route (🪙 / 🍯 / 📖 / 🌾 seed), replant, start a build if the
builder is free, start a research level if the slot is free.

| when | day | target |
|---|---|---|
| session 1 | 0 | unchanged: D8 straight path, ends with the pumpkin growing and the well dry (~5–7 min) |
| first return | 0 | hive built; Almanac opens; 🌾 go to seed opens; first Relative (lavender or clover) within minutes |
| end of day 1 | 1 | ~6 plots; builds and research levels reach 30–60 min; ~6 seed steps done |
| day 3–4 | 3 | 🌱 Bushes & vines milestone; builds ~2–4h |
| week 1 | 7 | D27: build and research levels take 4–12h; 💧 Water plants and 🌿 Herb pots open; 12 plots; ~25 seed steps |
| week 2 | 14 | 🌱 Trees milestone; ~45 seed steps |
| month 1 | 30 | all 37 plants unlocked; ~75 seed steps |
| month 2 | 55–65 | **seed track done** (all 101 steps) |
| a bit past | 70–85 | last building and research levels done; end game moves to other tracks (neighbors, not here) |

Target shape: day 1 fast (minutes), long timers by week 1, the seed track lasting ~2 months, and
buildings + research running ~2–4 weeks past it.

**Growth-rule format used in every table:** `cost(L) = round(l1_cost × cost_x^(L−1))`,
`time(L) = min(l1_time × time_x^(L−1), time_cap)`. L is the level being bought (1 = first).

## 1. Starting state and gates

| id | thing | at_start | opens_when |
|---|---|---|---|
| coins | coins | 0 | start |
| water | water in the well | 24 | start |
| well_capacity | well size | 160 | start |
| well_batch | water batch | 5 every 15 min | start |
| plots | plots owned | 1 | start |
| seeds | seeds in the bag | 1 radish | start |
| shop | plants for sale | the 10 with from = start (section 2) | start (shop reveal order in session 1 stays as built, D8) |
| wide_mouth | well knob | level 0 | start (the first build, D11) |
| field | garden knob | level 0 | start |
| first_pumpkin | gate | locked | first pumpkin harvested |
| hive | building | locked | first_pumpkin |
| other_knobs | deep_shaft, slow_spring, overflow_pond, compost_heap | locked | first_pumpkin |
| hive_knobs | boxes, frames, wildflower_verge | locked | hive built |
| almanac | research slot; 🐝 Bees and 🌱 Soil chapters | locked | hive built (D26) |
| go_to_seed | 🌾 seeding | locked | first honey made `[PLACEHOLDER: PM owns onboarding order]` |
| water_chapter | 💧 Water chapter | locked | almanac level 5 |
| market_chapter | 🧺 Market chapter | locked | almanac level 15 |
| herbs_chapter | 🌿 Herbs chapter | locked | almanac level 25 |
| pot_corners | garden knob | locked | herb_pots milestone |
| seed_tray | garden knob | locked | field level 11 |

*Almanac level* = total research levels finished, all chapters. *Chapter level* = total levels
finished in that chapter's knobs. Chapter gates are onboarding pacing `[PLACEHOLDER: PM's call]`.

## 2. Plants: income (37)

Times in seconds. `from` = start (in the shop from day 0) or the parent whose Relative step unlocks it.
`category` = which milestone must be open before that Relative step can be seeded.
`notes` = 📖 for one harvest = the water it drank; fruit and herb picks = round(water ÷ 3).
Flowers can be sold, given to the bees (honey, after hive_s in the hive) or put to notes.
Fruits and herbs stay planted and regrow (no seed or water per pick). Herbs grow in corner pots, not plots.
`helps` (herbs only, while fully grown, every plot the pot touches): faster = grow speed ×,
water = planting water ×, honey = honey ×, notes = notes ×, hive = hive time ×.

| id | name | kind | category | from | grow_s | regrow_s | water | seed_coins | sell_coins | honey | hive_s | notes | helps |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| radish | Radish | veggie | veg | start | 10 | - | 1 | 1 | 4 | - | - | 1 | - |
| lettuce | Lettuce | veggie | veg | start | 20 | - | 1 | 2 | 6 | - | - | 1 | - |
| sunflower | Sunflower | flower | flower | start | 20 | - | 1 | 2 | 6 | 1 | 60 | 1 | - |
| carrot | Carrot | veggie | veg | start | 45 | - | 3 | 5 | 18 | - | - | 3 | - |
| peas | Peas | veggie | veg | start | 60 | - | 2 | 5 | 18 | - | - | 2 | - |
| pumpkin | Pumpkin | veggie | veg | start | 300 | - | 8 | 24 | 95 | - | - | 8 | - |
| onion | Onion | veggie | veg | start | 3600 | - | 10 | 42 | 168 | - | - | 10 | - |
| melon | Melon | veggie | veg | start | 3600 | - | 20 | 60 | 240 | - | - | 20 | - |
| potato | Potato | veggie | veg | start | 28800 | - | 80 | 268 | 1070 | - | - | 80 | - |
| strawberry | Strawberry | fruit | low_fruit | start | 900 | 300 | 12 | 68 | 33 | - | - | 4 | - |
| clover | Clover | flower | flower | peas | 10 | - | 1 | 1 | 3 | 1 | 45 | 1 | - |
| lavender | Lavender | flower | flower | sunflower | 120 | - | 2 | 3 | 8 | 3 | 240 | 2 | - |
| beans | Beans | veggie | veg | carrot | 120 | - | 8 | 13 | 52 | - | - | 8 | - |
| marigold | Marigold | flower | flower | lettuce | 300 | - | 4 | 8 | 30 | 4 | 300 | 4 | - |
| tomato | Tomato | veggie | veg | potato | 900 | - | 12 | 34 | 135 | - | - | 12 | - |
| cucumber | Cucumber | veggie | veg | pumpkin | 900 | - | 18 | 44 | 176 | - | - | 18 | - |
| pepper | Pepper | veggie | veg | tomato | 1800 | - | 8 | 33 | 133 | - | - | 8 | - |
| tulip | Tulip | flower | flower | marigold | 1800 | - | 8 | 22 | 90 | 6 | 480 | 8 | - |
| rose | Rose | flower | flower | clover | 3600 | - | 10 | 38 | 150 | 8 | 720 | 10 | - |
| corn | Corn | veggie | veg | beans | 7200 | - | 30 | 95 | 380 | - | - | 30 | - |
| waterLily | Water lily | flower | water | cucumber | 7200 | - | 30 | 50 | 200 | 12 | 1200 | 30 | - |
| broccoli | Broccoli | veggie | veg | radish | 14400 | - | 45 | 150 | 600 | - | - | 45 | - |
| eggplant | Eggplant | veggie | veg | pepper | 14400 | - | 68 | 195 | 780 | - | - | 68 | - |
| nightJasmine | Night jasmine | flower | flower | tulip | 28800 | - | 30 | 100 | 400 | 25 | 3600 | 30 | - |
| garlic | Garlic | veggie | veg | onion | 43200 | - | 55 | 280 | 1120 | - | - | 55 | - |
| sweetPotato | Sweet potato | veggie | veg | broccoli | 43200 | - | 165 | 520 | 2080 | - | - | 165 | - |
| giantPumpkin | Giant pumpkin | veggie | veg | melon | 86400 | - | 240 | 829 | 3315 | - | - | 240 | - |
| blueberry | Blueberry bush | fruit | bush_vine | strawberry | 7200 | 1800 | 30 | 190 | 67 | - | - | 10 | - |
| grapes | Grapevine | fruit | bush_vine | blueberry | 14400 | 3600 | 45 | 300 | 84 | - | - | 15 | - |
| cherry | Cherry tree | fruit | tree | grapes | 43200 | 7200 | 110 | 800 | 133 | - | - | 37 | - |
| apple | Apple tree | fruit | tree | rose | 86400 | 14400 | 160 | 1275 | 210 | - | - | 53 | - |
| lemon | Lemon tree | fruit | tree | waterLily | 86400 | 28800 | 240 | 1275 | 375 | - | - | 80 | - |
| basil | Basil | herb | herb | eggplant | 3600 | 3600 | 10 | 40 | 6 | - | - | 3 | faster:1.5 |
| chives | Chives | herb | herb | garlic | 3600 | 3600 | 10 | 40 | 6 | - | - | 3 | water:0.5 |
| mint | Mint | herb | herb | lavender | 3600 | 3600 | 10 | 40 | 6 | - | - | 3 | honey:1.5 |
| thyme | Thyme | herb | herb | sweetPotato | 7200 | 7200 | 15 | 60 | 10 | - | - | 5 | notes:1.5 |
| dill | Dill | herb | herb | corn | 7200 | 7200 | 15 | 60 | 10 | - | - | 5 | hive:0.67 |

- Thyme and dill are new `[PLACEHOLDER: numbers]`; all herb numbers are placeholders.
- Changes from content.ts unlocks: every non-start plant now comes from its parent (v2's Bees 1,
  Bees 4, Soil 1/3/4/5, Water 2/4, Herbs 1–3 plant unlocks are retired). Stats are unchanged.
- The family lines (10, each ending in a herb, a tree, giant pumpkin or night jasmine):
  sunflower → lavender → mint · lettuce → marigold → tulip → night jasmine · peas → clover → rose →
  apple · strawberry → blueberry → grapes → cherry · pumpkin → cucumber → water lily → lemon ·
  melon → giant pumpkin · potato → tomato → pepper → eggplant → basil · onion → garlic → chives ·
  carrot → beans → corn → dill · radish → broccoli → sweet potato → thyme.

## 3. Seed track (101 steps)

**How seeding works**
- A ready plant (or a fruit/herb ready to pick) can **go to seed** instead of being harvested. It stays
  in its plot (or pot) while the seed head grows; when the head is done, the step is learned and the
  plot is free (a fruit or herb keeps growing as before).
- **Cost:** the plot's time and the harvest you give up. No honey, coins or water
  `[PLACEHOLDER: seeding cost; confirm by sim (D29)]`.
- Steps go in order: Relative → Trick → Heirloom. One seeding = one step. Plants with no child
  (the 10 line ends) have 2 steps.
- A Relative whose category is closed shows locked on the packet ("🔒 🌱 Trees"). That plant can't
  go to seed until the milestone; it can still be grown and harvested.
- **Relative:** the child plant joins the shop for good. **Trick:** a new planting option for this
  plant, picked when you plant it (table below). **Heirloom:** a ribbon and a showy look, and the
  plant's seed costs 0 coins from then on (seed saving) `[PLACEHOLDER: small power; pride first]`.

**Head-time rules** (minutes; all rows below follow them):
relative_head = clamp(2 × child grow, 2, 2880) · trick_head = clamp(6 × own grow, 60, 2880) ·
heirloom_head = clamp(12 × own grow, 720, 5760). For fruits, "grow" = time to first fruit.
Steps 102+ don't exist; the track is finite (D29: other tracks carry the end game).

| plant | relative_gives | relative_needs | relative_head_min | trick | trick_head_min | heirloom_head_min |
|---|---|---|---|---|---|---|
| radish | broccoli | - | 480 | self_sow | 60 | 720 |
| lettuce | marigold | - | 10 | cut_again | 60 | 720 |
| sunflower | lavender | - | 4 | for_bees | 60 | 720 |
| carrot | beans | - | 4 | baby | 60 | 720 |
| peas | clover | - | 2 | climber | 60 | 720 |
| pumpkin | cucumber | - | 30 | big | 60 | 720 |
| onion | garlic | - | 1440 | dry | 360 | 720 |
| melon | giantPumpkin | - | 2880 | big | 360 | 720 |
| potato | tomato | - | 30 | dry | 2880 | 5760 |
| strawberry | blueberry | bush_vine | 240 | big | 90 | 720 |
| clover | rose | - | 120 | self_sow | 60 | 720 |
| lavender | mint | herb | 120 | for_bees | 60 | 720 |
| beans | corn | - | 240 | climber | 60 | 720 |
| marigold | tulip | - | 60 | cut_again | 60 | 720 |
| tomato | pepper | - | 60 | cut_again | 90 | 720 |
| cucumber | waterLily | water | 240 | climber | 90 | 720 |
| pepper | eggplant | - | 480 | baby | 180 | 720 |
| tulip | nightJasmine | - | 960 | big | 180 | 720 |
| rose | apple | tree | 2880 | for_bees | 360 | 720 |
| corn | dill | herb | 240 | study | 720 | 1440 |
| waterLily | lemon | tree | 2880 | big | 720 | 1440 |
| broccoli | sweetPotato | - | 1440 | cut_again | 1440 | 2880 |
| eggplant | basil | herb | 120 | study | 1440 | 2880 |
| garlic | chives | herb | 120 | dry | 2880 | 5760 |
| sweetPotato | thyme | herb | 240 | big | 2880 | 5760 |
| blueberry | grapes | - | 480 | big | 720 | 1440 |
| grapes | cherry | tree | 1440 | climber | 1440 | 2880 |
| mint | - | - | - | strong | 360 | 720 |
| nightJasmine | - | - | - | for_bees | 2880 | 5760 |
| apple | - | - | - | big | 2880 | 5760 |
| cherry | - | - | - | big | 2880 | 5760 |
| lemon | - | - | - | dry | 2880 | 5760 |
| giantPumpkin | - | - | - | study | 2880 | 5760 |
| basil | - | - | - | strong | 360 | 720 |
| chives | - | - | - | strong | 360 | 720 |
| dill | - | - | - | strong | 720 | 1440 |
| thyme | - | - | - | strong | 720 | 1440 |

Total head time ≈ 287h (Relatives) + 572h (Tricks) + 1,284h (Heirlooms) ≈ 2,140 plot-hours.
With ~10 plots, that's ~15% of plot time over 60 days.

### Tricks (9 types, each a planting option, never passive)
Multipliers apply to that planting only. `-` = unchanged (×1). `0` = that route is not offered.
For fruits, grow_x applies to the regrow time and yields to each pick.

| trick | name | grow_x | water_x | coins_x | honey_x | notes_x | extra |
|---|---|---|---|---|---|---|---|
| baby | Pick it young | 0.5 | - | 0.4 | 0.4 | 0.4 | - |
| big | Grow it big | 2 | 2 | 2.4 | 2.4 | 2.4 | - |
| dry | Grow it dry | 1.5 | 0.5 | 0.85 | 0.85 | 0.5 | - |
| cut_again | Cut and come again | - | - | - | - | - | regrow_once |
| self_sow | Self-sowing | - | - | - | - | - | replant_free_seed |
| for_bees | For the bees | - | - | 0 | 1.5 | 0 | - |
| study | Study crop | - | - | 0 | - | 2 | - |
| climber | Climber | - | - | 0.8 | 0.8 | 0.8 | shares_plot |
| strong | Strong herb | - | - | 0 | - | 0 | help_x1.25 |

- regrow_once: after its harvest it regrows once in 0.5 × grow time for 0.5 × yields, no seed or water.
- replant_free_seed: after its harvest it replants itself with no seed cost (water is paid; skipped
  if the well is short).
- shares_plot: planted into a plot already growing a non-climber; both grow there.
- help_x1.25: its help is 1.25× as strong (e.g. basil faster 1.5 → 1.625); it can't be picked.

## 4. Buildings (builder slot, coins)

One builder slot. Time cap is 2160 min (36h) for every knob. `per_level` adds to `base` each level.

| building | knob | stat | base | per_level | max_level | max_value | l1_cost_coins | cost_x | l1_time_min | time_x | time_cap_min | opens_when |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| well | wide_mouth | well capacity (water) | 160 | 40 | 25 | 1160 | 60 | 1.28 | 2 | 1.4 | 2160 | start |
| well | deep_shaft | water per hour | 0 | 3 | 30 | 90 | 40 | 1.22 | 5 | 1.3 | 2160 | first_pumpkin |
| well | overflow_pond | pond capacity (water) | 0 | 20 | 10 | 200 | 400 | 1.4 | 60 | 1.4 | 2160 | first_pumpkin |
| garden | pot_corners | herb pots placed | 0 | 1 | 10 | 10 | 200 | 1.45 | 30 | 1.45 | 2160 | herb_pots |
| garden | compost_heap | scoops held | 0 | 1 | 15 | 15 | 100 | 1.35 | 20 | 1.35 | 2160 | first_pumpkin |
| garden | seed_tray | seedlings held | 0 | 1 | 10 | 10 | 2500 | 1.25 | 240 | 1.3 | 2160 | field level 11 |
| hive | boxes | flowers the hive holds | 5 | 1 | 15 | 20 | 60 | 1.35 | 10 | 1.4 | 2160 | hive built |
| hive | wildflower_verge | honey per hour (no flowers needed) | 0 | 1 | 10 | 10 | 300 | 1.45 | 60 | 1.45 | 2160 | hive built |

Knob rules:
- **Deep shaft:** adds to the spring's base rate (table below). Batch size = round((base rate + deep
  shaft) × interval ÷ 60).
- **Overflow pond:** a batch that doesn't fit in the well goes to the pond, up to its capacity; you draw
  from the pond when planting once the well is empty.
- **Compost heap:** refills 1 scoop every 120 min up to what it holds. Put a scoop on a plot when
  planting: that harvest gives 1.5× its coins, honey and notes `[PLACEHOLDER]`.
- **Seed tray:** set out seedlings (seed + water paid when each one goes in). When a plot is
  harvested, the next seedling plants itself there.
- **Wildflower verge:** the honey collects in a jar that holds 6 hours' worth (6 × rate).
- Sum of all build time ≈ 1,440h (~60 days of builder time); sum of costs ≈ 500k coins.

### Buildings: explicit levels (rows that don't follow a formula)

| building | knob | level | effect | cost_coins | time_min | opens_when |
|---|---|---|---|---|---|---|
| hive | hive | 1 | hive built (holds 5, works 1 flower at a time) | 100 | 10 | first_pumpkin |
| hive | frames | 1 | works 2 flowers at once | 1000 | 120 | hive built |
| hive | frames | 2 | works 3 flowers at once | 8000 | 720 | hive built |
| hive | frames | 3 | works 4 flowers at once | 30000 | 2160 | hive built |
| well | slow_spring | 0 | batch every 15 min, base 20 water per hour | 0 | 0 | start |
| well | slow_spring | 1 | batch every 30 min, base 24 water per hour | 300 | 60 | first_pumpkin |
| well | slow_spring | 2 | batch every 60 min, base 30 water per hour | 3000 | 360 | first_pumpkin |
| well | slow_spring | 3 | batch every 120 min, base 40 water per hour | 15000 | 1440 | first_pumpkin |
| garden | field | 1 | 2 plots | 10 | 0.08 | start |
| garden | field | 2 | 3 plots | 30 | 0.33 | start |
| garden | field | 3 | 4 plots | 60 | 0.75 | start |
| garden | field | 4 | 5 plots | 40 | 10 | start |
| garden | field | 5 | 6 plots | 80 | 30 | start |
| garden | field | 6 | 7 plots | 150 | 60 | start |
| garden | field | 7 | 8 plots | 300 | 120 | start |
| garden | field | 8 | 9 plots | 500 | 240 | start |
| garden | field | 9 | 10 plots | 800 | 480 | start |
| garden | field | 10 | 11 plots | 1200 | 720 | start |
| garden | field | 11 | 12 plots | 1800 | 960 | start |
| garden | field | 12 | 13 plots | 4000 | 1440 | start |
| garden | field | 13 | 14 plots | 5600 | 1656 | start |
| garden | field | 14 | 15 plots | 7840 | 1904 | start |
| garden | field | 15 | 16 plots | 10976 | 2160 | start |
| garden | field | 16 | 17 plots | 15366 | 2160 | start |
| garden | field | 17 | 18 plots | 21513 | 2160 | start |

- Field 1–11 = today's `PLOT_UNLOCKS`. Field 12–17 is new land `[PLACEHOLDER: only if #12 says the
  garden grows past 12; sim with and without]` (cost ×1.4, time ×1.15 per level).
- Plots 7–12 no longer need research (v2's Soil 2 "Bigger garden"): plots are a building now (D29's
  split). The fence just opens at Field 6.
- Slow spring = D27's lever (bigger, rarer batches, a bit more water per hour each), moved from
  Water lore to the well. Base rates match today's `WELL_BATCHES`.

## 5. Research (research slot, honey + 📖 notes)

One research slot. 🐝 Bees costs honey only (v2). Effects add within a stat (section 6) and show as the
resulting number on the thing. Time cap 2160 min (36h) for every knob.

| chapter | knob | stat | per_level_pct | limit_pct | max_level | l1_honey | l1_notes | cost_x | l1_time_min | time_x | time_cap_min | opens_when |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| soil | quick_roots | grow time | -3 | -45 | 15 | 5 | 5 | 1.4 | 15 | 1.45 | 2160 | almanac |
| soil | second_picking | chance a harvest comes double | 2 | 30 | 15 | 5 | 5 | 1.4 | 15 | 1.45 | 2160 | almanac |
| soil | keen_eye | notes per harvest | 5 | 75 | 15 | 5 | 5 | 1.4 | 15 | 1.45 | 2160 | almanac |
| water | thrift | planting water | -3 | -45 | 15 | 5 | 5 | 1.4 | 15 | 1.45 | 2160 | water_chapter |
| water | mulch | coins, honey, notes of plants with grow or regrow ≥ 120 min | 4 | 60 | 15 | 5 | 5 | 1.4 | 15 | 1.45 | 2160 | water_chapter |
| bees | busy_wings | hive time | -4 | -60 | 15 | 10 | 0 | 1.4 | 15 | 1.45 | 2160 | almanac |
| bees | rich_comb | honey per flower | 5 | 75 | 15 | 10 | 0 | 1.4 | 15 | 1.45 | 2160 | almanac |
| bees | pollinators | grow time of veggies next to a flower plot | -3 | -30 | 10 | 10 | 0 | 1.4 | 60 | 1.45 | 2160 | almanac |
| herbs | herb_pots | milestone level (section 5b) | 0 | 0 | 1 | 300 | 300 | 1 | 480 | 1 | 480 | herbs_chapter |
| herbs | strong_scent | herb help strength | 5 | 50 | 10 | 20 | 20 | 1.4 | 60 | 1.45 | 2160 | herb_pots |
| herbs | quick_regrow | herb regrow time | -5 | -50 | 10 | 20 | 20 | 1.4 | 60 | 1.45 | 2160 | herb_pots |
| market | fair_prices | sell price | 3 | 45 | 15 | 5 | 5 | 1.4 | 15 | 1.45 | 2160 | market_chapter |
| market | bargain_seeds | seed price | -4 | -40 | 10 | 5 | 5 | 1.4 | 60 | 1.45 | 2160 | market_chapter |

- 161 levels in all. Sum of research time ≈ 1,450h (~60 days of research slot); sum of costs ≈ 23k 🍯
  and 15k 📖.
- 💧 Good neighbor (helping costs less water) and 🧺 Market day are Stretch: listed in 5b, not simulated.
- 🧺 Market as the 5th chapter `[PLACEHOLDER: or KC's ☀️ Sunlight]`.
- "Next to a flower plot" = shares an edge with a plot growing or holding a ready flower.

### 5b. Milestones

| milestone | chapter | at_chapter_level | unlocks | target_day |
|---|---|---|---|---|
| bushes_vines | soil | 12 | category bush_vine (blueberry, grapes Relatives) | 3 |
| water_plants | water | 10 | category water (water lily Relative) | 6 |
| herb_pots | herbs | 1 | category herb (5 herb Relatives); pot_corners knob | 7 |
| trees | soil | 30 | category tree (cherry, apple, lemon Relatives) | 15 |
| wide_reach | herbs | 11 | each pot also helps plots sharing an edge with the plots it touches | 25 |
| market_day | market | 10 | trading stall (Stretch, not simulated) | - |
| good_neighbor | water | - | helping a neighbor costs less water (Stretch, not simulated) | - |

- `wide_reach` shape `[PLACEHOLDER]`. Milestones count chapter levels, so any mix of knobs gets
  there (no forced order inside a chapter).

## 6. How effects combine (for the sim)

Research % add within a stat; tricks, herbs and compost multiply after. Rounding last.
- grow time = base × trick.grow_x × max(0.40, 1 − quick_roots − pollinators) ÷ basil.faster
- planting water = max(1, round(base × trick.water_x × max(0.55, 1 − thrift) × chives.water))
- coins = round(sell × trick.coins_x × (1 + fair_prices + mulch) × compost); second_picking = chance of ×2
- honey = round(honey × trick.honey_x × (1 + rich_comb + mulch) × mint.honey × compost)
- notes = round(notes × trick.notes_x × (1 + keen_eye + mulch) × thyme.notes × compost)
- hive time = hive_s × max(0.40, 1 − busy_wings) × dill.hive
- herb help strength: effect = 1 ± (base gap) × (1 + strong_scent) × strong trick; e.g. basil faster =
  1 + 0.5 × (1 + strong_scent) × 1.25; multipliers below 1 (chives water, dill hive) floor at 0.25
- herb regrow = regrow_s × max(0.50, 1 − quick_regrow)
- seed price = max(1, round(seed × (1 − bargain_seeds))); heirloom plants 0
- hive: holds `boxes` flowers, works `frames + 1` at once.

## 7. Questions for the simulator (most wanted first)
1. **Does the seed track last ~2 months for a regular player,** or do plots left idle by the water
   limit let players race through it in 2–4 weeks? If it's too fast, which lever fixes it more
   cozily: longer heads, or a honey cost per seeding (D29's open placeholder)?
2. **Do the milestones and long timers land when intended** (Bushes ~day 3, Water plants ~day 6,
   Herb pots ~day 7, Trees ~day 15; 4–12h build and research levels by week 1) for 1, 3, 5 and
   12 check-ins a day?
3. **Buildings: coins or time?** Which binds in week 1 vs month 2 (D19 wants time), and how much does
   the single builder sit idle for a 3-check-ins player (#8, a second slot)?
4. **Honey and 📖: surplus or starvation** over the 80 days? Does the wildflower verge make flowers
   pointless late?
5. **Solved order and runaway:** does one knob order (e.g. Deep shaft always first) beat the rest
   across profiles, and do stacked boosts (quick roots + fair prices + mulch + compost) make income
   run away so the last levels feel trivial?
