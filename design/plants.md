# Plants: roles, list and baseline stats (sketch, 2026-12-08)

Status: **built 2026-12-08 for veggies, flowers, fruits and herbs** (basil, chives, mint). Plants whose
unlock is an Almanac level show as "coming with the Almanac" until research is rebuilt; clover
comes with Lavender research, corn with Corn research. First session: peas replace strawberry
(session now ends ~6:44 instead of ~5:00, pumpkin at ~2:55; not retuned). Still a sketch for KC
to edit. Identity first, numbers second, names last. Every number here is
`[PLACEHOLDER]`; the point is the shape. Nothing here is built yet. Current plants are marked
**(now)** with today's numbers where they differ.

## 1. Roles (what a plant is *for*)
A plant's identity is mostly its role. Each role should have more than one plant, so there's a
choice inside it.

| Role | What it's for | Who likes it |
|---|---|---|
| **Quick filler** | seconds; something to do right now | first session, anyone waiting |
| **Active crop** | minutes; best coins per minute if you're watching | players who stay |
| **Check-in crop** | 15m–1h; ready by the next check-in | players who check in hourly |
| **Overnight crop** | 4h–24h; best coins per water, ready when you're back | players who leave |
| **Light** (variant) | less water, less money | water is your limit |
| **Thirsty** (variant) | more water, more money (and research) | plots are your limit |
| **Quick flower** | little honey, fast through the hive | players who keep the hive fed |
| **Rich flower** | lots of honey per hive slot, slow | players who leave the hive full |
| **Prestige** | rare, slow, showy; a goal | long-term players, later neighbors |
| **Perennial** (fruits) | plant once, harvest again and again | later: a different rhythm |

## 2. Baseline stats: one pattern, not hand-picked numbers
Each plant gets a **grow time** and a **variant**; the rest follows from the pattern below.
Nothing here is player math: players see the plant's stats, never the formula.

**Normal crop by grow time** (the backbone):

| Grow | Water | Sells for | Seed | Coins per water* | Coins per plot-minute* |
|---|---|---|---|---|---|
| 10s | 1 | 4 | 1 | 3 | 18 |
| 20s | 1 | 6 | 2 | 4 | 12 |
| 45s | 3 | 18 | 5 | 4.3 | 17 |
| 1m | 4 | 26 | 6 | 5 | 20 |
| 2m | 5 | 40 | 10 | 6 | 15 |
| 5m | 8 | 95 | 25 | 8.75 | 14 |
| 15m | 12 | 135 | 35 | 8.3 | 6.7 |
| 30m | 16 | 190 | 45 | 9 | 4.8 |
| 1h | 20 | 240 | 60 | 9 | 3 |
| 2h | 30 | 380 | 95 | 9.5 | 2.4 |
| 4h | 45 | 600 | 150 | 10 | 1.9 |
| 8h | 80 | 1070 | 270 | 10 | 1.7 |
| 12h | 110 | 1600 | 400 | 11 | 1.7 |
| 24h | 160 | 2550 | 640 | 12 | 1.3 |

\* profit (sells for − seed), for comparing; not shown to players.

- **Longer crops earn more per water, less per minute.** That's the active vs. away split: fast
  crops for players who stay, long ones for players who leave.
- **Seed ≈ a quarter of what it sells for.** Short crops are cheap to try; long ones are a
  commitment (still risk-free: crops never fail).
- **Variants:** *light* = half the water, ~70% of the money; *thirsty* = 1.5× the water, ~130%
  of the money. Same grow time, so the choice is purely water vs. plots.
- **Research value (veggies → the Almanac):** proposal: **a crop is worth as much as the water
  it drank.** Simple, visible ("3 💧 → 3 🥕"), and it makes thirsty crops the research crops and
  light ones the coin crops. Alternative: a value per grow time.
- **One number per harvest:** drop "yield" (carrot ×3) and show one value per harvest; the
  carrot can still *look* like a bunch.

**Flowers** follow the same grow times but trade coins for honey, and each has its own time in
the hive (D25): quick flowers make more honey per minute, rich ones more per slot.

## 3. The list

### 🌸 Flowers (sell, or honey)
| Flower | Grow | Water | Sells | Honey | Hive time | Role | Unlock |
|---|---|---|---|---|---|---|---|
| 🍀 Clover | 10s | 1 | 3 | 1 | 45s | quick flower, poor seller | 🐝 1 |
| 🌻 Sunflower **(now)** | 20s | 1 | 6 | 1 | 1m | quick flower, sells well | start |
| 🪻 Lavender **(now)** | 2m | 2 | 8 | 3 | 4m | rich flower | 🐝 1 |
| 🌼 Marigold | 5m | 4 | 30 | 4 | 5m | middle | 🐝 2 |
| 🌷 Tulip | 30m | 8 | 90 | 6 | 8m | check-in flower | ☀️ 1 |
| 🌹 Rose | 1h | 10 | 150 | 8 | 12m | prestige-ish, sells high | 🐝 3 |
| 🪷 Water lily | 2h | 30 | 200 | 12 | 20m | thirsty, rich | 💧 2 |
| 🌙 Night jasmine | 8h | 30 | 400 | 25 | 1h | overnight honey | 🐝 4 |

### 🥕 Veggies (sell, or research)
| Veggie | Grow | Variant | Role | Unlock | Notes |
|---|---|---|---|---|---|
| 🌱 Radish **(now)** | 10s | normal | quick filler, the 1-coin seed | start | |
| 🥬 Lettuce | 20s | light | quick filler, water-light | start | |
| 🥕 Carrot **(now)** | 45s | normal | active | start | now: 6 × 3 |
| 🫛 Peas | 1m | light | active, water-light | 🌱 1 | the Soil 1 unlock |
| 🫘 Beans | 2m | thirsty | active, research | 🌱 1 | |
| 🎃 Pumpkin **(now)** | 5m | normal | active; first-session goal; unlocks the hive | start | |
| 🥒 Cucumber | 15m | thirsty | check-in | 💧 1 | |
| 🍅 Tomato | 15m | normal | check-in | ☀️ 1 | sunlight crop |
| 🫑 Pepper | 30m | light | check-in, water-light | ☀️ 1 | |
| 🧅 Onion | 1h | light | check-in, water-light | start | |
| 🍈 Melon **(now)** | 1h | normal | check-in | start | now: 20 💧, 160 🪙 |
| 🌽 Corn **(now)** | 2h | normal | long | 🌱 2 | now weak: 120 🪙 for 2h; would be 380 |
| 🥦 Broccoli | 4h | normal | long | 🌱 3 | |
| 🍆 Eggplant | 4h | thirsty | long, research | ☀️ 2 | |
| 🥔 Potato **(now)** | 8h | normal | overnight | start | now: 80 💧, 620 🪙 |
| 🧄 Garlic | 12h | light | overnight, water-light | 🌱 4 | |
| 🍠 Sweet potato | 12h | thirsty | overnight, research | 💧 3 | |
| 🎃✨ Giant pumpkin | 24h | thirsty | prestige | 🌱 5 | a show-off for neighbors later |

### 🍓 Fruits (perennials) — built 2026-12-08
Identity: **plant once, harvest again and again.** A bush or tree takes a long time to start,
then fruits on a timer until you remove it. A different rhythm from replanting, and a choice:
a plot given to a tree is a plot you can't use for anything else.

How it works (built): water is paid once at planting. Each pick pays the sell price and the plant
stays (🌳 while it regrows). Fruit doesn't pile up: an unpicked plant just waits. A ✕ on the plot
digs it up (with a confirm); refused if it would leave you stuck. Seed price ≈ half the first
harvest; each pick ≈ 0.35× a crop of the regrow length (cheap per pick, pays over time).
`[PLACEHOLDER]` numbers. The sim (`tools/sim.ts`) doesn't plant fruits yet.

| Fruit | Kind | First fruit | Then every | Unlock (built) | Unlock (sketch) |
|---|---|---|---|---|---|
| 🍓 Strawberry | low plant | 15m | 5m | start | 🌱 2 + ☀️ 1 |
| 🫐 Blueberry | bush | 2h | 30m | 🔬 Fruit bushes (20 🍯, 30m) | 🌱 3 + 🐝 2 |
| 🍇 Grapes | vine | 4h | 1h | Almanac | ☀️ 3 |
| 🍒 Cherry | tree | 12h | 2h | Almanac | 🌱 4 + ☀️ 2 |
| 🍎 Apple | tree | 24h | 4h | Almanac | 🌱 5 |
| 🍋 Lemon | tree | 24h | 8h; thirsty | Almanac | 💧 4 + ☀️ 3 |

## 4b. 🌿 Herbs: companion plants (KC, 2026-12-08)
Identity: **an herb helps the plots next to it** (up, down, left, right) while it grows. Where
you plant becomes a choice. The effect shows on the neighboring plots (e.g., a small 🌿 and the
shorter time), so there's no math.

Herbs are crops too: harvest one to sell it or put it toward research, and its help stops. So
there's a choice: harvest the herb now, or keep it growing for its neighbors.

| Herb | Helps its neighbors by | Pairs with |
|---|---|---|
| 🌿 Basil | growing faster | veggies (tomato, pepper) |
| 🌱 Mint | making more honey | flowers |
| 🧅 Chives | needing less water | thirsty crops |
| 🍃 Thyme | giving more research | veggies headed for research |
| 🌾 Dill | the bees working their flowers faster | flowers, the hive |

All placeholders; numbers later.

**What herbs need from plots:**
- **Unlock any plot, anywhere:** click any locked tile to unlock it. The price depends on how
  many plots you've unlocked, not which one. Research still gates plots beyond 6.
  **Built 2026-12-08.** The garden is a fixed 4×3 grid; your first plot starts in the second row,
  second column `[PLACEHOLDER]`. Every locked tile shows the next plot's price.
- **Fenced areas (KC, 2026-12-08, option A):** the grid is two 2×3 areas. The left one is open
  from the start (unlock its tiles in any order); the right one shows 🔬 Bigger garden behind a
  fence line until researched. So you can always see which plots you can get. Rejected: a hidden
  count limit (you'd save for plot 7 and find it gated); buying whole rows/columns (price jumps, no
  tile choice); a counter only (tiles still look the same). Grow-outward could layer on later.
  **Long term (tabled):** how big gardens get (more areas? endless with rising costs?).
- **A fixed garden grid:** neighbors must never change, so the garden is always 4 columns wide
  and the tiles shrink on small screens (about 85px on a phone). The rest of the page can stay
  responsive (tabs move under the garden).

### Herb pots (KC, 2026-12-08; basil built 2026-12-08)
Herbs in plots didn't pay off (a 2×3 area has no tile with 4 neighbors, so a buff rarely beats
the plot it costs). Instead **herbs grow in pots on plot corners**, so they never take a plot:
1. A pot can go on **any corner** (12 per 2×3 area, 20 in the 4×3 garden): a middle corner
   touches 4 plots, an edge 2, an outer corner 1. A pot helps every plot it touches (that you own).
2. **Herb lore** research opens pots; then each pot costs coins to place (`POT.cost`, 50
   `[PLACEHOLDER]`). A pot stays; any herb can grow in it.
3. An herb **helps only while fully grown.** Picking it sells cheap and cuts it back: it stops
   helping until it regrows. (Rules out "plant next to it, then sell the herb".) Dig up: the pot
   stays; seed back if it hasn't given anything yet (same as plots).
4. Different herbs stack on a plot; two of the same herb don't.
5. When help counts: **basil** (faster) is live: plots it touches grow 1.5× as fast
   `[PLACEHOLDER]` while it's full, and help already given is kept when you pick it. **Chives** 🌾
   (half water) when you plant next to them; **mint** 🍃 (1.5× honey) when you give the flower to
   the bees. All built 2026-12-08; emoji and numbers `[PLACEHOLDER]`.
6. Each Herb lore level unlocks one herb: 1 basil (40 🍯, 2h), 2 chives (60 🍯, 4h), 3 mint
   (80 🍯, 8h). Meant to land around the end of the
   first week `[PLACEHOLDER: today it's right after Bigger garden]`.

UI: corners show a ＋ only on the 🌿 Herbs sub-tab. Tap an empty pot to plant the selected herb;
tap an herb pot to select it: its plots light up and Pick / Dig up show above the garden.
A plot being helped shows the helping herb's emoji in its corner (an empty plot next to chives
also shows its lower water cost; a flower's honey button includes mint). Rejected: herbs in plots with strong effects (only middle
tiles worth it, solved); herbs sharing a plot with a crop (no placement choice, passive).
Parked: one research line per herb (research.md).

## 4. What changes for the current 9
- **Strawberry** is a fruit. It's in the first session as a 1-minute crop today. Either keep it as
  a crop for now and move it to fruits later, or swap in 🫛 Peas (1m) for the first session.
- **Corn** is weak for a research unlock (120 🪙 for 2h vs. melon's 160 for 1h). The pattern
  would make it 380.
- **Melon** and **potato** are close to the pattern; potato's seed (20) is far below it (270).
- **Carrot** keeps its look as a bunch but shows one value per harvest.
- The first 5 minutes (radish → sunflower → carrot → strawberry → pumpkin) stays as is until we
  revisit onboarding.

## KC's answers (2026-12-08)
- **Strawberry → fruits; 🫛 Peas takes its place in the first session** (not built yet).
- **Sunlight:** not a plot property. Undecided what it is; the ☀️ unlocks above are placeholders.
- **Organizing ~30 plants:** probably sub-tabs per type (flowers / veggies / fruits, later herbs)
  in the shop and seed bar. UI undecided.
- **Herbs are next after fruits** (definitely wanted): companion plants, see section 4b.
- **Research value = the water a crop drank**, as a starting point; iterate if it causes trouble.
- **One number per harvest** (no yield). Later idea: unique per-plant abilities, or research
  like "5% chance of an extra harvest".

## 5. Open questions
1. **Research value:** "worth its water" (proposed), or a value per grow time?
2. **Drop yield** in favor of one value per harvest?
3. **Strawberry:** keep as a crop for now, or swap to peas in the first session?
4. **☀️ Sunlight** appears here as an unlock branch (tomato, pepper, tulip, fruits). Is that the
   identity you want for it, or should sunlight be something else (e.g., a plot property)?
5. **How many at once:** ~25 plants is a lot of shop. Unlocks spread them out; also consider the
   seed bar only showing what you've used recently.
6. **Herbs** (mint, basil) as a later category? Possible identity: they spread to a neighboring
   empty plot.
