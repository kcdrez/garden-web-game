# Sim: Option C's checks on today's build, and two number levers
**Date:** 2026-12-10 · **By:** simulator · **For:** game designer, KC, PM · **Asked by:** D138 ([player spread](../proposals/2026-12-10-player-spread.md) §4, "what I'd ask the simulator", item 2)
**Model:** the **built** game through `src/game/`; price changes are sim-only overrides (`content.ts` untouched). Today's Well table. 5 profiles, 5 seeds, medians, 45 days. Targets: [intended path](../proposals/2026-12-10-intended-path.md) §3.
**Reproduce:** `npm install`, then `npx tsx tools/progression/spread-c-levers.ts` (~3 min; `SC_ONLY=base`, `SC_L1=l1b`, `SC_BOXES=1`).

**Question:** does today's build pass C (kinds on the calendar, counts in the loose band, day 1 in visits)? Do Soil 2 below the bee levels (lever 1) and moving the later kinds' cost from 🍯 to 📖/🪙 (lever 2) make it pass?

## Answer
**Research order moves the kinds more than any price we tried.** If the bot studies the cheapest level first (bee levels before kinds), the kinds arrive **late** for regular, casual and once-a-day players. If it studies **kinds first**, they arrive **early** for everyone except once-a-day players. The calendar sits between the two. **Lever 1 fixes Soil 2 for every profile under both orders.** **Lever 2 closes the gap between active and regular players to 0–1 day** (C's neighbour goal), but at equal value it makes every kind earlier still. It would need about 3× the 📖 to get back near the calendar, and then coins stop piling up.

## Pass/fail summary (kinds: 8 kinds × 5 profiles + 16 "how far ahead" checks = 56)
| run | order | kinds | Soil 2 on target, all | once a day: all by d30 | active ≤ 2 d ahead (wk 1) | counts in band | day 1 |
|---|---|---|---|---|---|---|---|
| today | cheapest | 32 | ✗ reg d4, c2 d7 | ✗ (Soil 3 d31, Herbs 1 d35, rest > d45) | ✗ 3–7 d | 13/24 | ✓ |
| L1a Soil 2 = 5🍯+4📖 | cheapest | 36 | ✓ | ✗ | ✗ 3–6 d | 12/20 | ✓ |
| L1b Soil 2 = 8🍯+5📖 | cheapest | 38 | ✓ | ✗ | ✗ 6 d (Soil 3, Herbs 1) | 13/24 | ✓ |
| L1c Soil 2 = 10🍯+9📖 | cheapest | 39 | ✓ (c1 d8) | ✗ | ✗ 6 d | 13/24 | ✓ |
| L1a + M1 (📖-heavy) | cheapest | 36 | ✓ | ✗ | ✗ 3–6 d | 12/20 | ✓ |
| today | kinds first | 37 | ✓ | ✓ (Water 4 d27) | ✗ 3 d (Herbs 1) | 18/28 | ✓ |
| L1a / L1b / L1c | kinds first | 38 / 38 / 37 | ✓ | ✓ | ✓ / ✗ 3 d / ✓ | 16–12 of 24–28 | ✓ |
| L1a + M1 | kinds first | 37 | ✓ | ✓ (d12) | ✓ 0–1 d | 21/32 | ✓ |
| L1a + M2 (📖 + 🪙) | kinds first | 37 | ✓ | ✓ (d12) | ✓ 0–1 d | 15/28 | ✓ |
| probe: M1, 📖 ×3 | kinds first | **41** | ✓ | ✓ (d24) | ✓ 0–2 d | **39/48** | ✓ |
Day 1 passes everywhere: the Hive and plot 3 on visit 1, the first study on visit 2 (the racer's visit 7 is 35 minutes into the first sitting). No lever touched it.

## Kinds: calendar day by profile, active · regular · casual 2/day · once a day (target: a · r · c2)
| kind | target | today, cheapest | L1b, cheapest | today, kinds first | L1a+M1, kinds first | M1 📖×3, kinds first |
|---|---|---|---|---|---|---|
| Friend stays | 1 · 1 · 2 | 1·1·2·3 | 1·1·2·3 | 1·1·2·3 | 1·1·2·3 | 1·1·2·3 |
| Soil 2 | 1–2 · 2 · 3–4 | 1·**4**·**7**·13 | 1·2·3·6 | 1·1·2·4 | 1·1·2·4 | 1·1·2·4 |
| Soil 3 | 2–3 · 3–4 · 5–6 | 3·**9**·**16**·31 | 3·**9**·**16**·32 | 2·2·**3**·6 | 1·2·**3**·5 | 2·2·4·7 |
| Water 2 | 3–4 · 5 · 8 | **1**·4·8·14 | 2·4·7·13 | 2·**3**·**4**·9 | 2·**2**·**4**·7 | 2·**3**·**5**·9 |
| Herbs 1 | 5–6 · 7–8 · 12–13 | **3**·**10**·**19**·35 | **3**·9·**18**·35 | **2**·**5**·**6**·12 | **2**·**3**·**5**·9 | **3**·**5**·**7**·12 |
| Soil 4 | 7 · 9–10 · 15–16 | 6·**19**·**44**·— | 6·**18**·**43**·— | **3**·**6**·**10**·16 | **3**·**3**·**6**·10 | **5**·**6**·**9**·15 |
| Herbs 2 | 8 · 10–12 · 17–19 | 7·**20**·—·— | 7·**19**·—·— | **3**·8·**13**·22 | **3**·**4**·**6**·11 | **6**·**7**·**12**·21 |
| Water 4 | 11 · 14–16 · 24–26 | **7**·19·—·— | **7**·19·**44**·— | **4**·**9**·**15**·27 | **3**·**4**·**7**·12 | **7**·**9**·**13**·24 |
Bold = off target (±1 day in week 1, ±20% after). Once a day has no bold: it fails only after d30 or at "—" (not by d45). Racers track actives within a day in every run.

## Who is held by what (days 1–14) and what each profile earns
Per day, days 1–7 · 8–14, today's build, cheapest order (the bot routes flowers to the bees whenever it's short of 🍯):
| profile | 🍯 | 📖 | 🪙 | next kind held by (kinds first, today) | (L1a+M1) |
|---|---|---|---|---|---|
| racer | 319 · 328 | 154 · 21 | 2.9k · 4.6k | 📖 69% | 📖 97% |
| active | 279 · 331 | 125 · 46 | 4.3k · 5.9k | 📖 41%, 🍯 26%, both 32% | 📖 93% |
| regular | 57 · 111 | 21 · 39 | 6.1k · 7.3k | **🍯 96%** | 📖 85% |
| casual 2/day | 27 · 41 | 7 · 11 | 5.0k · 7.7k | **🍯 95%** | 📖 50%, 🍯 29% |
| once a day | 11 · 21 | 6 · 8 | 1.3k · 4.9k | **🍯 84%** | 📖 71% |
- **🍯 is the active player's currency:** active earns 4.9× regular in week 1 and 3.0× in week 2. Casual 2/day earns 0.4–0.5×, once a day 0.2×. When 📖 is the gate (📖 ×3), active earns 1.5× regular's 📖 in week 1, because 📖 comes from any harvest, not one hive.
- **Coins pile up for everyone from day 2** (regular holds ~21k at the end of day 7 and ~44k at day 14), so M2's coin share at equal value (60–420 🪙) never holds anything back.
- With the cheapest order, a quarter of regular visits end with **the next kind affordable but not taken**: the bot is saving for a bee level.

## Surprises
1. **The same prices give opposite fails.** Cheapest order: regular players reach Herbs 1 on d10 and Water 4 on d19 (late). Kinds first: d5 and d9 (early). Prices moved the kinds by 0–3 days. Order moved them by 5–10.
2. **With kinds first, today's prices beat the calendar** by about 1.5–2× for regular and casual players and about 3× for active ones (Water 4: active d4, target 11).
3. **Lever 2 helps spread and hurts pace.** 📖 is the currency that time away earns (it's harvest turned into notes, and harvests pile up while you're away), so equal-value 📖 costs bring every kind *earlier* and pull active and regular players together. At 📖 ×3 the bot turns most harvests into 📖, and coins stop piling: regular holds 11 🪙 at the end of day 7, once a day holds 14 🪙 at day 14.
4. **Counts drift below the band when the kinds come early.** With kinds first, active players' plot 12 and Well 12 fall to 0.9–1.0× regular (band 1.2–2.0), because early Herbs 1 opens pots that take the single builder. Bee levels run 2.1–2.7× regular, because regular players spend their 🍯 on kinds. Under the cheapest order, pots run 3.3× (they follow Herbs 1).
5. **M2 under the cheapest order is a bot artifact.** The bot buys a study that costs coins as a shop buy, which skips the bee queue. Every kind then lands early. I'm not counting that run.

## Assumptions (for the designer)
- **C1** Kinds (C's list): first friend, Soil 2, Soil 3, Water 2, Herbs 1, Soil 4, Herbs 2, Water 4. Water 3 and Soil 5 are reported, not gated (Soil 5's D80 coin price isn't built). The Hive is on visit 1 for everyone.
- **C2** "±1 day in week 1" applies when the target's first day is ≤ 8; after that, the day must be within the target's low end −20% to high end +20%. **Early fails too.** "No more than 2 days ahead" is checked on regular's week-1 kinds.
- **C3** Counts are gated when regular starts them on **day ≥ 7** (C says "from day 8" but treats plot 12, on d7, as gated). Racer band: ≤ 2.0×, no floor. Not reaching a count by day 45: once a day is reported, not failed.
- **C4** "Kinds first" (my sensible-player order): study the next kind in calendar order (Soil 1, 2, 3, Water 1, 2, 3, Herbs 1, Soil 4, Herbs 2, Water 4, …). While it can't start, spend only the honey beyond what that kind needs on the cheapest bee level. Real players are probably somewhere between this and "cheapest". **The model can't say where.**
- **C5** Lever 2 (Water 2, Soil 3, Water 3, Herbs 1, Soil 4, Herbs 2, Water 4): honey cut to a token (5 / 10 / 20, **my pick**). **M1** moves the removed 🍯 to 📖 one for one. **M2** moves half to 📖 and half to 🪙 at 12 🪙 per 🍯 (equal value at `GIFT_PER_WATER`). Pots already cost only coins, so there was nothing to move. Soil 5 / Water 5 / Herbs 3 are unchanged.
- **C6** Income counts every rise between observations, plus 🍯/📖 spent when a study starts. 🍯 and 📖 earned depend on the bot's harvest routing (it sends a harvest to 📖 whenever it's short and has ≥ ~100 🪙), so they show what was earned against need, not the most a player could earn.
- **C7** 📦 Boxes aren't bought (as in earlier runs). **Sensitivity:** with Boxes bought, regular 🍯 doubles in week 1 (108/day) and triples in week 2 (310/day). The cheapest order then passes 39 kinds checks (was 32); kinds first passes 38 (was 37).
- Lever 1 is robust: any Soil 2 total under ~20 (below the third bee level) passes. ±20% on L1b doesn't flip it.

## Options for the designer (proposals, not decisions)
1. **Lever 1, take it:** Soil 2 at **8 🍯 + 5 📖** (L1b: one bee level first, regular d2, casual d3) or **5 🍯 + 4 📖** (L1a: before every bee level). Both pass Soil 2 for every profile under both orders.
2. **Decide what the calendar should assume about research order** before tuning the later kinds. If players go for kinds first, today's prices are too *fast*. If they go cheapest, the bee levels are what's slow, and the fix is the bee prices or when they open, not the kinds. A week-1 playtest note ("what did I study first, and why") would settle more than another sim.
3. **If KC accepts the D19 B bend:** the M1 shape (🍯 cut to a token, 📖 up) is what pulls the kinds together (active ≤ 1 day ahead). To keep regular near the calendar it needs roughly **📖 ×3 on those levels** (Water 4 ≈ 660 📖), which makes coins scarce again. That's a side effect to want or avoid.
4. **Untested, one run if wanted:** longer study times on the kind levels (days rather than hours) as the calendar lever. Time holds every profile equally, which is what C wants for kinds, and it doesn't drain coins.

## What this can't tell you
Two scripted orders bracket real players but don't predict them. The model can't say whether early kinds for active players feel like "burning through", or whether cheap 🍯 costs make honey feel pointless. KC's playtests should answer that.
