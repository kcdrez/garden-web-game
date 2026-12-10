# Sim: is going to seed ever the wrong choice, and is it a decision?
**Date:** 2026-12-10 · **By:** simulator · **For:** KC, game designer, PM · **Source:** D29 slice 1, D76; [tech tree](../progression/tech-tree.md) §3
**Model:** the **built** game (`src/game/` and `content.ts` at fc278e9 plus the working tree), 14 days, 12 seeds (medians), paired runs (every bot gets the same check-in times). Only the player is scripted.
**Reproduce:** `npm install`, then `npx tsx tools/progression/seeding-choice.ts` (~2 min; `STAY=2` or `STAY=10` changes the visit length; `QUICK=1` prints only the first table)

## Answer
- **It isn't a real decision.** All three bots finish day 14 within about 3% of each other, and no bot wins for every profile. A seeding costs about one crop, and what it unlocks is worth about one crop either way. **Clover never pays:** using it lost coins and research for every profile, visit length and bot. **Lavender** is a honey-for-coins lever (+12–18% 🍯 and +1 Almanac level by day 14 for casual and regular players, paid with 5–7% of their 🪙).
- **"Seed at once" doesn't dominate.** For casual and regular players it's the most expensive bot unless they then use lavender. **"Seed when spare"** costs almost nothing but often never gets lavender. A player who only grows what the hive takes rarely has a spare sunflower: only 1 of 12 regular runs and 8 of 12 casual runs ever had one.
- **Bug found (built rules):** the stuck guard counts a seed head as a crop. If you seed your last crops with 0 🪙, the garden can never plant again (Surprise 1).

## 1. What a seeding costs and what it pays back (5-minute visits)
| | casual (2/day) | regular (4/day) | active (hourly) |
|---|---|---|---|
| seeding opens (first honey) | d0 19:59 | d0 12:17 | d0 08:03 |
| harvest given up 🌻 / 🫛 | 2 🍯 / 28 🪙 | same | same |
| plot out of use when seeded at once (head 4 m / 2 m) | **11.7 h** / 11.4 h | **5.4 h** / 5.4 h | 52 m / 52 m |
| total cost by d14: both seeded at once, children never planted (all as 🪙) | −470 (−1%) | −3.0k (−3%) | +20 (noise) |
| using 🪻 in the hive slots that run after you leave: 🍯 / 🪙 / Almanac levels by d14 | +109 / −1.9k / +1 | +502 / −4.8k / +1 | +7 / −3.8k / 0 |
| when 🪻 has paid back (at 12 🪙 = 1 🍯 / at 5) | not by d14 / never | d12 / never | never / never |
| using 🍀 while you wait at the hive: all as 🪙 by d14 | −5.2k | −13.5k | −25.4k |
- **Why the plot sits empty:** the head finishes in minutes, but by then the visit's water is already planted out, so the plot waits for your next visit. With 10-minute visits it's replanted in the same visit (4 m / 2 m).
- **Clover:** 1 🍯 per 💧, against sunflower's 2. It wins only on honey per hive-minute, and from day 1 every profile runs short of water.

## 2. Three bots (each with its best way of using the flowers; d14, all as 🪙 vs never)
| bot | casual | regular | active |
|---|---|---|---|
| first chance, children not planted | −470 | −3.0k | +20 |
| first chance, 🪻 used | −491 | **+707** | −3.5k |
| when spare (full hive / dry well), not planted | **−54** | **−28** | −190 |
| when spare, 🪻 used | −54 | −28 | −4.2k |
| 🪻 learned: first / spare (runs that got it) | d1 08:00 / d3 19:47 (8 of 12) | d0 17:33 / 1 of 12 runs | d0 08:57 / d0 10:04 |
| 🍀 learned: first / spare | d0 20:15 / d3 07:56 | d0 17:33 / d1 23:08 | d0 09:08 / d0 08:57 |
- **Visit length.** At 10 minutes, seeding at once costs 0.5k / 2.8k / 0.2k, and lavender adds only +24 / +151 / +5 🍯. At 2 minutes lavender lost for everyone, because my bot can't grow it inside a visit. Also at 2 minutes, the regular bot's totals swing ±20% from any small change, so I don't compare bots at that visit length.
- **Rates:** at D27's 5 🪙 = 1 🍯, lavender is a loss for every profile.

## 3. Would a longer head or a price make it felt? (seed at once, children not planted; all as 🪙 vs never, d14)
| variant | casual | regular | active |
|---|---|---|---|
| as built (4 m / 2 m) | −470 | −3.0k | +20 |
| heads 1 h / 4 h / 12 h | −470 / −470 / −499 | −3.0k / −3.0k / −3.8k | +20 / −232 / −4 |
| 10 🍯 to seed | −251 | −3.3k | −947 |
| 40 🍯 to seed | −487 (🪻 d10 07:50) | −4.9k (🪻 d5 17:24) | +787 (🪻 d0 22:00) |
- **Head time barely matters:** water is the limit, not plots. Casual and regular players already lose the plot for a whole gap between visits, and active players have plots to spare.
- **10 🍯 doesn't register. At 40 🍯 seeding competes with the Almanac:** a bot that buys research first doesn't save 40 🍯 until day 10 (casual) or day 5 (regular). That's a felt trade, but it's a bigger version of D76's rejected S2.

## Surprises
1. **Stuck after seeding (bug, built rules).** Repro: 0 🪙, no seeds, a ready 🌻 and a ready 🫛, honey made. Seed both: each is allowed because the other head counts as a crop. When the heads finish, `isStuck` is true for good. The same thing happens if you spend your last coins while a head grows. 4 of 12 active runs ended stuck under the build's guard; no casual or regular run did. Every table here uses a guard that ignores heads (A9). Fix to consider: `isStuck` skips plots that are `seeding`.
2. **Peas → clover is the one seeding that's always (slightly) wrong,** but it only costs a 28 🪙 harvest, so nobody will notice.
3. Players who check in 2 or 4 times a day lose that plot until their next visit when they seed on arrival. "Seed as you leave" is a tip, not a mechanic, if the PM wants one.

## Assumptions
A1 Profiles: casual 08:00 + 20:00; regular 07:00 / 12:20 / 17:40 / 23:00; active hourly 07–23; ±20 min jitter; 8 h asleep. · A2 Each visit lasts 5 min (the first lasts 20 min); a tap takes 2 s. · A3 "First" plants a 🌻 and a 🫛 just to seed them once seeding opens. "Spare" seeds a 🌻 only if the bees can't take it, and a 🫛 only if the well can't replant its plot. · A4 Honey is wanted for the two cheapest open levels; research goes cheapest first; builds go plot, Boxes, then well. · A5 A seeded flower's harvest would have gone to the bees if they had room, otherwise it would have been sold. · A6 1 🍯 = 1 📖 = 12 🪙 (the build's gift parity), with D27's 5 🪙 as a check. · A7 No friends, pots or herbs. · A8 Flower use: *sun* = sunflowers only; *lav* = lavender for hive slots that finish after you leave; *mix* = lav, plus clover for slots that finish while you're there. · A9 The stuck guard ignores seed heads, as a fix would; Surprise 1 uses the build's guard.

**What this can't tell you:** whether learning a new plant *feels* good. A bot gets nothing out of a new packet; a player might. At 5-minute visits the paired runs are stable: spare-vs-never differs by exactly one 28 🪙 harvest. Differences under about 1% of coins (±500) are noise.

## Options for the designer and PM (proposals only)
1. **Call slice 1's seeding a collection beat rather than a choice,** and keep it cheap, as built. The real choice it opens is 🪻 vs 🌻 (honey vs coins) for casual and regular players. I lean this way.
2. **If it should be a felt trade, change the cost, not the head:** about **30–40 🍯** (1–2 days of a casual player's early honey) makes it compete with the Almanac. 10 🍯 doesn't register, and neither do heads of 1–12 h.
3. **Give 🍀 a reason to be planted, so seeding for it is worth something.** In numbers: 🍯 1 → 2 with hive time 20 s → 40 s ties 🌻 on honey per 💧 and per slot, and keeps 🍀 ahead only while you watch (3 vs 2 🍯/min). Check it against D33 first: it could leave 🌻 the loser.
4. **Fix the stuck guard** (Surprise 1) before KC plays seeding on a small garden.
