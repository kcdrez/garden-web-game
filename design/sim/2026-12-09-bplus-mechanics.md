# Sim: B+ plant friends, pre-build mechanics (questions 1–6, 8)

**Date:** 2026-12-09 · **By:** simulator · **Design:** `design/proposals/2026-12-09-plant-friends-bplus.md` (all `[PLACEHOLDER]`) · **Model:** paper economy model. B+ layered on the D29 model (`tools/progression/`, planner policy, pacing-rerun "best" settings + placeholder pulls). Nothing here comes from the built game.
**Reproduce:** `npm install && npx tsx tools/progression/bplus.ts` (~6 s) · **Profiles:** casual 1–2/day, regular 4/day, active 16/day (hourly while awake), all with 8 h of sleep · Q1 uses the median of 3 seeds; the rest use seed 1.
**Befriend policies:** *each kind* (each kind once, fastest first, 2 friends at a time) · *2 plots* (always 2 friends, fastest kind) · *quarter* (a quarter of plots, fastest kind) · *to water* (only while a new mother could drink).

## Answers
1. **Timelines:** first mother on **day 7** for every profile (radish). Regular: **5th on day 22–29, 10th on day 39–67**, and 8–19 mothers by day 60. **But only 0–2 of them drink:** casuals have **none drinking until ~day 90**.
2. **No runaway:** crops stay the bigger share (gifts 7–33%), because water caps drinking mothers at 1–2. Gifts would take over (**60–64% by day 120**) only if water stopped limiting. If portions stay fixed, gifts fade to 1–4% by month 2 for regular and active players, but casuals reach 40–69% at day 60 (their crop income is tiny).
3. **Capacity:** at 30/hr the guard allows **0–2 drinking mothers**; without it, 1–4. For casual and regular, the D29 well **spills 41–98% of its flow**, so the guard never starves planting. For active players it does on 90% of days: mothers always take the full half, whatever the upkeep.
4. **Befriend vs crop:** neither always right nor always wrong for regulars (total income 0.99–1.03× never-befriend). **It's always a bit wrong for casuals (0.89–0.94) and for actives (0.78–0.83).** Petals tip it: with 2+ petals a friend matches or beats a crop (f = 1.0–1.2).
5. **Layout:** the best layout beats a random one by only **+1–4%**, and beats all-crops by **+7–13%** (with a +20–25% bonus). Never mandatory, but it **misses the 10–20% target** if "better" means better than a random layout.
6. **Gift odds:** at equal petals no combo dominates (equal portion value). Every currency stays at **23–40% of gift portions**. Single-plant droughts are long: the lowest odds are **7%**, and a 10-gift gap happens 95% of the time. **A floor of 10 changes nothing**; a floor of 20–25 helps only partly.
8. **Seed flow:** free seeds are **1–6% of plantings**, so shop purchases don't collapse from them. **Heirloom already makes seeds free** (seed spend ~0 by day 24/61/49). Pouches fill only on lines you stop planting (10 days at low controls, 1–2 at full).

## Baseline the B+ layer sits on (D29 model; day 30 / 60 / 120)
| profile | plots | well /hr | spilled share of flow | water used per plot-hour d60 |
|---|---|---|---|---|
| casual | 4 / 6 / 18 | 49 / 55 / 106 | 98% / 88% / 69% | ~1 |
| regular | 11 / 18 / 18 | 70 / 103 / 130 | 73% / 41% / 64% | ~3.4 |
| active | 15 / 18 / 18 | 79 / 115 / 130 | 53% / 15% / 27% | ~5.4 |

## Q1. Mother timelines: 1st / 5th / 10th mother (day) · mothers at d30·d60·d120 (drinking)
| policy | casual | regular | active |
|---|---|---|---|
| each kind | 7/22/72 · 6·8·14 (0·0·1) | 7/22/67 · 6·8·14 (1·1·2) | 7/21/64 · 6·8·14 (1·1·2) |
| 2 plots | 7/22/44 · 7·15·31 (0·0·1) | 7/22/39 · 7·16·33 (1·1·2) | 7/21/36 · 8·16·33 (1·1·2) |
| quarter | 7/37/72 · 4·8·30 (0·0·1) | 7/29/43 · 5·19·53 (1·1·2) | 7/27/36 · 7·22·57 (1·1·2) |
| to water | 73/—/— · 0·0·1 | 29/—/— · 1·1·2 | 20/—/— · 1·1·2 |
- Mother counts are about plots, not visits: casual and regular get similar counts. *Each kind* stalls after the fast kinds (2 at a time, 21- and 60-day kinds).

## Q2. Gift share of income (30-day window, after upkeep) d30/d60/d120 · total income vs never befriending
| profile · policy | portions scale | portions fixed | income ×never (scale / fixed) | upkeep cost d60 |
|---|---|---|---|---|
| casual · 2 plots | 32/25/7% | 46/69/1% | 0.94 / 0.90 | 0% |
| casual · quarter | 12/9/13% | 21/40/3% | 0.89 / 0.81 | 0% |
| regular · 2 plots | 25/11/13% | 22/2/1% | 1.01 / 0.90 | 0% |
| regular · quarter | 17/19/22% | 14/4/2% | 0.99 / 0.80 | 0% |
| active · quarter | 24/28/32% | 8/3/3% | 0.78 / 0.56 | 26% |
- Mothers give only **13–18% of gift value**; friends in plots give the rest.
- **No water limit** (quarter policy, portions scale): 22–35% casual, 24/36/**60%** regular, 29/44/**64%** active, income 1.2–1.8×. That's the runaway the water cap prevents.

## Q3. Capacity: guard vs no guard
| profile | drinking allowed d30·d60·d120, guard / none | spare water d60 | short days d30–120, guard / none |
|---|---|---|---|
| casual | 0·0·1 / 1·1·3 | 48/hr | 0% / 47% |
| regular | 1·1·2 / 2·3·4 | 43/hr | 0% / 94% |
| active | 1·1·2 / 2·3·4 | 17/hr | 90% / 100% |
- **Upkeep sweep** (regular, quarter; drinking d60/d120 · gift share d120): 30/hr 1/2 · 22% · 15/hr 3/4 · 25% · 10/hr 5/6 · 28% · **8/hr 6/8 · 31%** · 5/hr 10/13 · 37%. **The active player's crop loss stays 32–39% at every upkeep:** under the guard, mothers always fill the half.
- **A drinking mother at 30/hr drinks the water of 5–9 crop plots** and gives 0.6 of one plot's value. For a water-limited player she breaks even at ~2–3/hr.

## Q4. Befriend vs crop: a friend earns f of a crop plot (f = 0.6 × (3+petals)/3); payback as a drinking mother
| petals | f | fast 7 d: plot-days lost / days to pay back | medium 21 d | slow 60 d |
|---|---|---|---|---|
| 0 | 0.6 | 2.8 / 4.7 | 8.4 / 14 | 24 / 40 |
| 1 | 0.8 | 1.4 / 2.3 | 4.2 / 7 | 12 / 20 |
| 2–3 | 1.0–1.2 | 0 (friend ≥ crop) | 0 | 0 |
- **Measured f (one gift held, 6 h gifts):** casual 0.44, regular 0.77, active 0.88. With **12 h gifts** (same value per hour): 0.89 / 0.86 / 1.10, a much flatter spread.
- **Payback only happens while she drinks.** Past the 1–2 drinking slots, a new mother never pays back her plot-days (she gives no gifts and drops no seeds). Line seeds add little value (Q8).

## Q5. Layout payoff (4-wide grid, Grown friends; company petal if friends touch)
| plots · friends | +20% bonus: best vs random / best vs all crops | +25% bonus |
|---|---|---|
| 8 · 2 | +4% / +10% | +4% / +13% |
| 8 · 3 | +3% / +10% | +3% / +13% |
| 18 · 2 | +3% / +7% | +3% / +9% |
| 18 · 3 | +3% / +9% | +4% / +11% |
- With 1 friend: +1% vs random. In a 4-wide grid almost any spot touches 2–4 crops, so placement barely matters. Grown lasts only the last 2/3 of a friend's stay.

## Q6. Gift odds (per plant; lowest-odds currency over all petal combos)
| personality | lowest odds (combo) | P(10+ gifts without it, in 30) |
|---|---|---|
| Eager / Thrifty | 7% 📖 (drink + soil) | 95% |
| Curious | 8% 🪙 / 🍯 | 92% |
| Sweet | 11% | 85% |
| Generous / Sunny | 24–25% | 32–36% |
- **Petals deepen droughts:** a petal adds weight to one currency, so it dilutes the other two (Eager 10% → 7%). A base floor of 10 is a no-op (no base weight is under 10). A floor of 20 gives a lowest of 13% (79%); 25 gives 15% (71%).
- **Garden-wide** (quarter policy), longest gap without a currency, 🪙/🍯/📖: casual 8 / 5 / **18 days**, regular 6/2/4, active 1–2. Crops cover the need.
- Gift portions: casual 40/37/23%, regular 31/38/31%, active 35/33/33%. All inside an assumed 10–60% band.

## Q8. Seed flow (quarter policy; low = 1/8, rack 1 · full = 1/4, rack 3)
| profile | free seeds/day low / full | plantings/day | share of plantings | coins saved vs seed spend |
|---|---|---|---|---|
| casual | 0.9 / 2.0 | 34 | 3% / 6% | 1–3% |
| regular | 3.1 / 7.4 | 210 | 1% / 3% | 1% |
| active | 3.6 / 15.2 | 974 | 0–2% | 0–1% |
- Pouches are full 0–10% of the time; up to 36% of casual drops are blocked at full controls. "Tune rate before amount" barely matters: neither moves the economy, so line seeds' real value is personality and colour.

## Sensitivity (±20%, regular, quarter policy)
Upkeep 24/36 → 2/1 drinking. Gift interval 4.8/7.2 h → gift share 24%/19%. Ratio 0.48/0.72 → 15%/22%, income 0.94/1.03. Timelines ×0.8/×1.2 → 23/15 mothers by d60. Guard 0.4/0.6 → 2/1 drinking. Seed base ±20% → no change. **No conclusion flips:** drinking stays 1–2 and crops stay the bigger share.

## Surprises
1. **Water isn't the limit in D29; plots are.** The well spills 41–98% of its flow for casual and regular players, so upkeep is free for them. But the guard's arithmetic (half of 50–130/hr ÷ 30) still caps drinking mothers at 0–2, and "mothers 8 of 10 drinking" needs ~5–8/hr.
2. **The guard can't protect active players:** they use most of their water, and mothers always take the full half (a 26–39% crop loss).
3. **Petals make friends beat crops** (3 petals = 1.2×), so for anyone who fills petals, "let it stay" outearns harvesting.
4. **Casuals collect less than half of what friends make** (0.44): one gift held and a 6 h gift timer.

## Assumptions (not in the proposal)
A1 A gift ripens every 6 h of plot time (friend) or drinking time (mother), and only one is held. A2 Portion value tracks the player's own crop value per plot-hour, so a no-petal friend = 0.6× a crop plot. The variant fixes it at the regular player's day 7–21 value. A3 Timelines use the midpoints (7/21/60 days). Unlisted kinds go by grow time (≤1 min fast, ≤4 h medium); herbs and trees are slow. A4 D27 equal value: 4🪙 = 1📖 = 0.8🍯 = one water's harvest (data.ts). A5 Petals: 💧 is always filled, 🌱 if a compost heap exists, 😊 with 2+ friends or a Sunny one. Petal costs are not charged. A6 Mothers give friend-sized gifts with no petals; the oldest drink, the newest nap; no policy rests a mother because she loses money. A7 *Seed saving* takes 1/8 to 1/4 in 3 steps; "full" controls are on from day 0. A8 Line seeds are drawn evenly over min(6, open kinds). A9 Upkeep cost = water drunk beyond the daily spill × average crop value per water (daily totals). A10 Personalities are uniform random. A11 Layout: any crop touching a Grown friend gets the bonus.

## Options for the designer (KC decides)
- **Upkeep:** (a) ~8/hr, so ~5–8 mothers drink on a 100–130/hr well (gifts 31% by d120); (b) ~4–5/hr for ~10 drinking (37%); (c) keep 30/hr and accept 1–2 drinking mothers. In every case, consider letting mothers drink only **overflow** (water that would spill). That is a rule change, not a number. It is free for most players and limits itself for active ones.
- **Gift interval ~12 h:** brings casual/regular/active to 0.89/0.86/1.10 of a crop plot.
- **Petals vs 0.6×:** apply 0.6× at 2 petals, with portions 2 + 1 per petal (f 0.4–1.0), or +½ portion per petal.
- **Portions scale or fixed:** fixed portions fade to ~2% by month 2 (except casuals: 40–69%); scaling keeps gifts at 10–30%.
- **Drought:** a floor of ≥20 on base weights, or a floor on final odds. A floor of 10 does nothing.
- **Layout target:** measure it against all crops (+7–13% is reachable), or give influence a 2-plot reach.

**Limits:** scripted players don't enjoy, name, or pick favourites. Attachment, and whether a napping mother feels sad, are untested. The Q2 and Q3 water figures rest on A9 and D29's spill, and both move once the D29 well is tuned.
