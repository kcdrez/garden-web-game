# Sim: when does each player reach each Well level and unlock, and how long is the build?
**Date:** 2026-12-10 · **By:** simulator · **For:** KC, game designer, PM · **Source:** [playtest 2026-12-10](../playtest-2026-12-10.md), pacing ("Well getting bigger is only 2m … will likely come after a few days")
**Model:** the **built** game through `src/game/` (`content.ts` as is), with the [midgame-coins](2026-12-09-midgame-coins.md) bot (assumptions M1–M14 there) and the [plot-ladder](2026-12-10-plot-ladder.md) profiles. 5 seeds, medians, 45 days.
**Reproduce:** `npm install`, then `npx tsx tools/progression/unlock-timing.ts` (~40 s).

**Question:** in today's build, when does each profile start each Well level and the other major unlocks, and is the build time tiny next to the wait to get there?

## Answer
**KC is right for regular and casual players, not for frequent ones.** Well 2 (2 min) starts in hour 2 for racer and active players. Regular players start it at the end of day 1, after a 16 h wait. Casual players start it on day 2 (2 check-ins a day) or day 4 (1 a day). The same pattern holds for Wells 2–5, plots 4–7, Soil 2, Water 2 and pots. For anyone who isn't checking hourly, those builds take minutes after a wait of 10 h to 7 days.
**Well 2 isn't late because of its price.** At 60 🪙 it's affordable in session 1. With "Well first", every profile buys it at 07:07 on day 1. It's late because plots 3–4 and the hive come first.

## Start time per profile (policy "cheapest next buy"). `!` = build < 5% of the wait since the previous step (wait > 4 h)
| unlock | build | racer (5 min) | active (hourly) | regular (4/day) | casual 2/day | casual 1/day |
|---|---|---|---|---|---|---|
| Hive | 10m | d1 07:08 | d1 07:08 | d1 07:08 | d1 07:08 | d1 07:08 |
| **Well 2** | **2m** | d1 09:00 | d1 08:52 | **d1 22:54 !** (16 h) | **d2 19:54 !** (37 h) | **d4 07:09 !** (3 d) |
| Well 3 | 10m | d1 11:07 | d1 08:54 | d2 07:04 ! | d2 20:03 (same visit) | d4 07:11 (same visit) |
| Well 4 | 30m | d1 13:07 | d1 12:11 | d2 17:33 ! | d3 20:17 ! | d6 ! |
| Well 5 | 1h | d1 17:10 | d1 15:18 | d3 07:02 | d4 20:15 ! | d8 ! |
| Well 6 · 7 · 8 | 2·4·8h | d1 · d2 · d3 | d1 · d2 · d2 | d3 · d3 · d3 | d5 · d5 · d6 | d9 · d10 · d11 |
| Well 9 · 10 | 12·16h | d4 · d5 | d3 · d4 | d4 · d6 | d6 · d7 | d12 · d13 |
| Well 11 · 12 · 13 | 24·36·48h | d8 · d9 · d11 | d6 · d7 · d9 | d8 · d9 · d11 | d12 · d13 · d15 | d20 · d22 · d24 |
| Plot 2 · 3 | 10s·1m | d1 07:01 · 07:07 | same | same | same | same |
| Plot 4 | 3m | d1 07:20 | d1 08:08 | d1 17:34 ! | d2 07:07 ! | d3 ! |
| Plot 5 | 10m | d1 12:07 ! | d1 10:14 | d2 12:29 ! | d3 07:12 ! | d5 ! |
| Plot 6 | 30m | d1 14:07 | d1 13:49 | d2 23:04 ! | d4 07:18 ! | d7 ! |
| Soil 2 (land, research) | 30m | d1 21:10 | d1 20:13 | **d4 12:23** | **d7 20:04** | **d13** |
| Plot 7 | 1h | d1 22:10 | d1 22:10 | d5 ! (2.3 d) | d8 ! (4 d) | d14 ! (7 d) |
| Plot 12 | 16h | d6 | d5 | d7 | d11 | d19 |
| Water 2 (research) | 30m | d2 07:05 | d1 22:44 | d4 | d8 | d14 |
| Herbs 1 (free pot) | 2h | d3 | d3 | d10 | d19 | d35 |
| Pot 2 · 3 · 4 | 5·15·30m | d3 · d3 · d7 ! | d4 ! · d4 · d6 ! | d11 ! · d11 ! · d11 | d19 ! · d19 ! · d20 ! | d36 ! · d37 ! · d38 ! |
Day 1 starts 07:00 at the first check-in. Seed spread for Wells 2–5 and plots 4–6 is within one check-in, except casual Well 6 (d5 07:00–20:00).

## Second and third policy
- **"Well when dear" (well first among buys over 1,000 🪙):** the same as cheapest through Well 9. Wells 10–13 come 1–2 days sooner, and plot 12 5–6 days later.
- **"Well first" (the next Well whenever affordable, never saving for it):** every profile starts Well 2 at **d1 07:07** and Well 3 on day 1–4. Wells 6–13 land 1–8 days sooner for regular and casual players. The cost: the single builder is always busy with the well, so plots 3–5 slip to **day 3 (regular), day 9 (casual 2/day) and day 12 (casual 1/day)**. Racer and active players lose under a day.

## Surprises
1. **The well's size never limits frequent players.** It starts at 160, which is 8 h of refill at 20 an hour. In 45 days, no racer or active check-in finds the well full, yet they buy Wells 2–6 on day 1 as plain coin sinks. Regular players first find it full at d1 17:49 (8 of 15 check-ins before Well 2). Casual players find it full at every check-in before Well 2. So the players who lose water get Well 2 last.
2. **For casual players, a 2 m build and a 1 h build feel the same:** both are done by the next visit. The one thing short builds do for them is chain inside one visit: Well 2 then Well 3 (casual), plots 2–3 (everyone).
3. **The top of the ladders is limited by time, not coins.** Wells 11–13 and plots 10–12 (12–48 h) start within minutes of the previous level finishing, for racer, active and regular players.
4. **Herbs 1 ("end of week 1" placeholder)** lands on day 3 for frequent players, day 10 for regular, and days 19 and 35 for casual.

## Sensitivity
Well 2 at 48 or 72 🪙 (±20%) moves its start by at most one check-in. At 72 it slips behind plot 5: regular d2 07:00, casual 2/day d3, casual 1/day d5. **The finding comes from the purchase order and the check-in gaps, not from Well 2's price.**

## Assumptions (U1–U6)
- **U1** "Reached" = when the bot buys it. The bot buys the moment the price, the single builder and its policy allow. A real player may sit on coins or pick differently.
- **U2** The first visit lasts until the tutorial's gift sunflower is planted (up to 2 h), so everyone finishes the tutorial and opens the hive on day 1.
- **U3** Pots are the bot's model of D52. Its prices and times match `content.ts` POT, but it doesn't call the built `potBuilds.ts`. 📦 Boxes is **not bought**, because the bot predates it. Boxes would compete for the builder and push the other builds slightly later.
- **U4** Casual 1/day checks in at 07:00. A later first visit would start with a well already filled since t = 0, which is a sim artefact.
- **U5** Sleep runs 23:00–07:00, with ±20 min jitter on check-ins (none for racers). Research picks cheapest first (honey + notes). One pumpkin friend (M8).
- **U6** The model can't say whether a 2 m build "feels" wrong. It can only show that build time is a tiny fraction of the wait.

## Numbers that look off (for the designer; not a proposal)
- **Wells 2–5 (2m–1h) and plots 4–6 (3m–30m):** these build times assume a player at the screen. Regular and casual players reach them 10 h to 3 days in.
- **Well 2 at 60 🪙, behind plots 3–4 and the hive in a cheapest-first order:** the players whose well spills buy it last. The 160 start size is exactly one night's refill.
- **Soil 2 and Water 2 (30 m research):** 30 minutes, reached on day 4 (regular) to day 13 (casual 1/day).
- **Pots 2–4 (5/15/30 m):** reached in week 2 (regular) to week 5–6 (casual 1/day).
- The designer's intended-path targets (design/proposals/2026-12-10-intended-path.md) didn't exist when this ran. With them, this table becomes a pass/fail check: rerun the command above.
