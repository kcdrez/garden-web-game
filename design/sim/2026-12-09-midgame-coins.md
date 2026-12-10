# Sim: do coins stay a choice past two weeks? Options A / B / C (#38, D53)
**Date:** 2026-12-09 · **By:** simulator · **For:** KC, game designer, PM · **Source:** [midgame-coins proposal](../proposals/2026-12-09-midgame-coins.md), "For the simulator" 1–8, plus KC's limit goal (2026-12-09, below)
**Model:** the **built** game through `src/game/` (onion 14 💧, lettuce 7, carrot 20, friend drink 2 💧, **S1 fruit drinks and the 90 🪙 hive, built in d0dd4bc mid-run**), days 0–45, casual / regular / active, 12 seeds. D52 pots and C's coin costs are modelled in the tool.
**Reproduce:** `npm install`, then `npx tsx tools/progression/midgame-coins.ts` (~4 min); `MC_SET=extra` (C on the last levels, ~2.5 min); `MC_SET=time` (build-time probe, ~1.5 min).

## Answer
**No numbers-only option gives KC what he now asks for.** Raising prices turns "nothing to want" into "short of coins"; it never makes the **builder** a limit after week 1, so there's no ebb and flow. The builder becomes a limit only if mid-game **build times** go up too (a probe, below).
**On the proposal's own measure, B alone isn't enough:** a regular player's choices end around day 17–22 at any scale, because plots, pots and trees run out and only the Well is left. **B k1 plus C's coin cost on just Soil 5 / Water 5 / Herbs 3 (18,000 🪙 each)** keeps coins a choice on 82–92% of check-ins on days 14–28, for every profile.

## Coins are a choice: ≥ 2 buys open and not all affordable, days 14–28 (cheapest-first)
| option | casual | regular | active | last day ≥ 50% (c / r / a) |
|---|---|---|---|---|
| today | 0% | 0% | 0% | — / — / 7 |
| A k1 · k1.5 · k2 | 38 · 82 · 88% | 40 · 71 · 94% | 19 · 42 · 61% | k2: 34 / 29 / 28 |
| B k1 · k1.5 · k2 | 11 · 48 · 93% | 27 · 59 · 42% | 9 · 29 · 51% | k2: 30 / **19** / 17 |
| C k1 · k1.5 · k2 | 55 · 96 · 100% | 52 · 92 · 100% | 68 · 99 · 100% | k1.5: 27 / 26 / 29 |
| C on the last 3 levels only, k1 · k1.5 | 5 · 44% | 28 · 54% | 30 · 61% | k1.5: 22 / 21 / 22 |
| **B k1 + last-3 C k1** | **92%** | **82%** | **92%** | **26 / 24 / 26** |
| B k1.5 + last-3 C k1 | 98% | 97% | 98% | 30 / 29 / 31 |
| seeds 35% (control) · on B k1 | 0 · 26% | 0 · 37% | 0 · 6% | — |
k0.5 does nothing for anyone (≤ 19%). Targets were casual ~28–35, regular ~26–28, active ~20–22.

## KC's limit goal: which limit, days 7–35 (a coins · b builder · c both · d neither)
| option | casual | regular | active | a↔b switches (c / r / a) |
|---|---|---|---|---|
| today | 0 · 13 · 0 · **87%** | 0 · 8 · 0 · **92%** | 0 · 15 · 0 · **85%** | 0 / 0 / 0 |
| A k2 | 66 · 4 · 0 · 30 | 65 · 0 · 0 · 35 | 61 · 1 · 0 · 39 | 1 / 0 / 0.6 |
| B k2 | 38 · 2 · 0 · 60 | 43 · 1 · 0 · 56 | 48 · 1 · 0 · 51 | 1 / 1.2 / 1.2 |
| C k1.5 | 40 · 2 · 10 · 48 | 53 · 1 · 3 · 42 | 72 · 0 · 0 · 28 | 0.9 / 0.3 / 0 |
| B k1 + last-3 C k1 | 5 · 10 · 0 · 85 | 42 · 0 · 0 · 58 | 60 · 0 · 1 · 39 | 1.5 / 0 / 0 |
| *probe:* same, builds ×3 | 3 · **47** · 0 · 50 | 15 · **28** · 5 · 52 | 26 · **26** · 9 · 39 | 0.3 / **3.7** / **3.3** |
*Probe* = build times ×3 on plots 10–12 and Well 8–12 (Well 12 becomes 6 days). Day by day, the regular goes `bbbbbbbbbaaabaad…`: about two weeks of builder, then coins, back and forth, then nothing from ~day 25. Casual is mostly builder-limited, active a 50/50 mix. That's the only run where the limit differs by play style. With today's prices, the same ×3 builds are builder-only (b 44–50%, a 0%).

## The rest of the proposal's list
- **Solved order:** no. Income by day 28 differs by ≤ 7% between cheapest-first, Well-first and plants-first in every option. **Well-first is the slight loser** for regular players (−4 to −7% under A and B): see the Well row.
- **First week (idle hours of 168, builder · research):** today 144·161 / 84·146 / 112·85. Casual doesn't move. Regular is within +10% up to k1 (B k1.5 +14%, B k2 +29%). **Active:** B k1 builder +12% (k2 +21%); A ≤ +2%; C research **+41% (last-3) to +62% (full C k1)**, and Soil 5 moves from day 5 to day 17. Herbs 1 doesn't move (about day 8.5 / 4.4 / 1.5).
- **Well felt:** the well is never full when a visit starts at level 5 and up, for any profile. Levels 6–12 never held water a smaller well would have spilled (casual: 29% at level 6, 2% at 7, 0% from 8). Nobody here takes a weekend away, and that's the only case where they'd count.
- **Trees, days to repay the seed from picks (today → B k1):** casual 1.5–4 → 7–12; regular 0.7–2.2 → 3–7; active 0.2–2.2 → 1–6. **Net of the S1 drink water** (valued at a crop's 9.5 🪙/💧), only active blueberry and grapes ever repay. Trees planted by day 28: 2.1 / 3.2 / 4.4 of 5.
- **Harvests on days 14–28 (🪙 / 🍯 / 📖):** today 47/48/5 · 85/12/3 · 100/0/0. Prices barely move this. The active player's Almanac is done by day 7, so every harvest goes to coins. Under last-3 C: 44/49/7 · 77/17/6 · 93/1/6.
- **🪙 held on day 28, today:** 121k / 150k / 154k. That's about 6k / 9k / 9k a day in weeks 3–4. Regular and active earn alike, and casual earns less.

## Surprises
1. **The builder runs out, not the coins.** After day 7 the builder holds the player back on only 8–15% of visits, and it never comes back. Builds are done by days 12–17, so prices can only add coin waits.
2. **B's tail is the Well alone.** From day ~19 the regular has one open buy (the next Well level), so it's saving, not choosing, which was A's flaw.
3. **S1 halved the active player's hoard** (293k → 154k by day 28 on the pre-S1 run), because trees no longer fruit for free.
4. **Under S1, a tree is a friend, not an investment.** A pick earns 8.4–9.4 🪙/💧 against a crop's 9–10, so B's tree prices buy a plant you keep and never pay back in coins. Price trees for want, not return (the fruit-rule dependency).

## Assumptions
M1 k: price = max(today, k × the option's price), rounded to 10. M2 Policies: buys ≤ 1,000 🪙 go cheapest-first; dearer ones follow the policy; the player saves for the first open buy they can't take. M3 One of each tree (blueberry to lemon), no strawberry, and a plot kept free for a tree being saved for. M4 Pots are wanted only where they cover 2+ new plots (~4 pots), so B's pot 5+ prices are barely tested. M5 "For sale" = the next item on each ladder, even if its slot is busy; the purse = coins plus ready harvests. M6 Coins short = an open buy with a free slot costs more than the purse; builder short = an affordable job waits on a busy slot. M7 Routing: honey and notes while the next study needs them, else sell (not price-aware). M8 One pumpkin friend, drink every gift; no mothers. M9 Each waiting fruit gets its drink first. M10 C's coin cost is paid when the study starts. No long absences.

## Options for the designer and KC (you decide)
1. **Recommended, price-only:** B at k1, plus a coin cost on Soil 5 / Water 5 / Herbs 3 `[PLACEHOLDER: 18,000 🪙 each]`. 82–92% coin choice on days 14–28. **Last day with a real coin choice: casual ~26, regular ~24, active ~26.** That's short of casual's 28–35 target; at B k1.5 it's 30 / 29 / 31. It **reopens D26** (KC) and moves the active player's Soil 5 from day 5 to day 17.
2. **For KC's ebb and flow:** add longer build times to option 1, e.g. `[×3]` on plots 10–12 and Well 8–12. This is a probe; the designer picks the numbers. It's the only run where both limits show up and switch 3–4 times for regular and active. Casual players stay mostly builder-limited, and 39–52% of visits still have nothing left to want.
3. **B alone (keeps D26):** k1.5 gives a 22 / 22 / 20 last day, k2 gives 30 / 19 / 17. It can't hold a regular player past ~day 22.
4. **Not A:** one open buy, and it's the Well, which no profile feels from level 6 up. **Not the seed share:** it does nothing alone.
5. **Every option ends by about day 30–35** (the proposal's ceiling holds). Month 2 needs a lasting want: a mechanic, KC's call.

**Limits:** bots don't feel waiting or saving. The ×3 probe is one setting, untuned, and the combo was run only at k1 and k1.5.

---
## Follow-up: candidate R, runs R1–R4 (2026-12-09)
**Source:** the proposal's "Recommendation after the sim" section 5, with KC's change (casual players running out of coins isn't needed; for casual, the builder binding is the target).
**Reproduce:** `MC_SET=r npx tsx tools/progression/midgame-coins.ts` (~3 min); the k2 fallback: add `MC_RK2=1` (~30 s). 12 seeds, days 0–45, cheapest-first and Well-first.

**Answer: R1 fails narrowly. With the designer's k2 fallback on the builder-free sinks (trees 2,400 / 6,000 / 10,000 / 12,000, study 24,000) it passes every criterion but one:** the active player's research idle time in week 1 is **+42%**, because Soil 5 waits on coins. **D26 has to reopen:** without study costs (R2), coins bind on 0–5% of days and choices end by day 13–18.

### Pass check, days 7–35 (cheapest · Well-first). Days where coins / the builder bind on ≥ ½ the visits, and switches
| run | regular: coins · builder · switches | active: coins · builder · switches | casual builder | last choice day c / r | nothing to buy before d30 | week 1 |
|---|---|---|---|---|---|---|
| today | 0 · 9–15% · 0 | 0 · 17–19% · 0 | 21–24% | — | 2–62% | — |
| R1 | **7**/44% · 40/54% · 2.5/4 | 31/43% · 36/56% · 2/4 | 58–70% | **27 / 25** | 0–11% | active research **+42%** |
| R2 (D26 kept) | **0/5%** · 44/57% · **0/0.8** | **4%** · 50/59% · **0.4/0.6** | 60–71% | **0 / 18** | **2–30%** | ok |
| R3 (times ×2) | 32/45% · 18/34% · 3.4/2.5 | 51/50% · 20/33% · **1.8**/2.1 | 44–49% | **27 / 25** | 0–2% | active research **+42%** |
| R4 (away, new Well) | 45/61% · 41/57% · 3.5/5.3 | 51/67% · 38/54% · 2/3.3 | 74–83% | **25** / 25–28 | 0–8% | active research **+42%** |
| **R1 at k2** | 22/58% · 46/54% · 3/5.5 | 39/56% · 45/56% · 3/4 | 62–71% | **29–31 / 29–30** | 0% | active research **+42%** |
| R3 at k2 | 40/49% · 21/35% · 2.7/3 | 56/65% · **11**/33% · **1.3/0** | 46–52% | 30–31 / 29–30 | 0% | active research **+42%** |
Bold = misses its criterion. Builder idle in week 1 goes **down** 9–27% in every R run, because the long jobs keep the builder busy. Casual and regular research is unchanged. Casual coins (no longer judged) bind on 0–11% of days with cheapest-first and 22–38% with Well-first.

### What else the runs show
- **Visit split (a / b / c / d), R1 at k2, cheapest:** casual 8/47/0/44, regular 7/30/13/50, active 20/22/21/37. The mix differs by play style, as intended: casual waits on the builder, active is about 50/50, regular sits in between.
- **Active Soil 5:** day 5 today → day 18 (R1, R3, R4) → day 20–23 (k2). That's the cost of reopening D26, together with the week-1 research idle time.
- **R2 (D26 kept) is builder-only:** a casual player at 0% coins is fine (KC), but regular and active get 0–5% too, so builder jobs are their only limit. "Nothing to buy" on days 25–35 runs 60–100% for active and regular with Well-first.
- **Away players and the new Well (R4):** Well 8–12 is felt now. Once owned, regular-away arrivals hold more water than the level below could on 61–93% of visits, casual-away on 43–67%, active-away only 0–22%. Full on arrival is still rare (0–23%). Without R, away players have nothing to buy on 43–78% of visits before day 30; R4 brings that to 0–8%.
- **R3 (times ×2)** tips active players to coins: the builder binds on only 11–20% of days with cheapest-first, so ×3 (R) is the better stretch for alternating limits.
- **Solved order:** Well-first has more coin days and more switches than cheapest-first in every R run. That's a policy difference, not an income one (see section 3 above for income).

### Assumptions (added)
M11 "Away" profiles: from day 7, no visits for 24 h from 07:00 on day 2 of each week, and for 48 h from 07:00 on days 5–6. The actual gaps are those plus the normal overnight gap. M12 "Binds on a day" = that limit (or both) on at least half the day's visits. Switches count changes in the day's dominant limit. M13 The new Well capacities are used only in R4 (and the R2-away check), as the run list says.

### Options (designer and KC decide)
1. **Recommended: R with the builder-free sinks at k2** `[PLACEHOLDER: grapes 2,400, cherry 6,000, apple 10,000, lemon 12,000; Soil 5 / Water 5 / Herbs 3 at 24,000 🪙]`, builds as in R (×3), plus the new Well capacities (R4 shows they're felt by away players). **This needs D26 reopened.**
2. **The week-1 miss is the active player only** (research waits on coins from day ~5). It's the same mechanism as the goal, just early. Options: accept it (it's active players, after Herbs 1), or put the coin cost on Herbs 3 / Water 5 only and leave Soil 5 free, so trees aren't delayed. Untested; one run.
3. **Don't take R2 or R3:** R2 fails every coin criterion, and R3 loses the builder limit for active players.

**Limits:** the k2 run is one step past the designer's table and isn't tuned. Passes at the 15% and 2-switch lines are comfortable for regular and active (22–58% of days, 3–5.5 switches), so ±20% on prices shouldn't flip them. The last choice day (29–31) is 1–3 days above the line.
