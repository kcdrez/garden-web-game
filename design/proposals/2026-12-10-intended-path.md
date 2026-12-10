# The intended path: when each player type should reach each unlock (2026-12-10)

**By:** game designer · **For:** KC (decides), PM (scope, records), simulator (targets) · **Status:** proposal, nothing decided
**Brief:** none written for this one. KC's playtest notes stand in for it:
[playtest 2026-12-10, Pacing](../playtest-2026-12-10.md). If the PM wants a brief, the intent is one line: "every
unlock has an intended day per player type and a reason, so the sim has targets, not guesses."
**Builds on:** [target audit](../progression/target-audit.md) (my 2026-12-09 audit, and KC's answers at its end),
[tech tree §0](../progression/tech-tree.md), D18, D19, D53, D62, D80, D99, D131, `src/game/content.ts` (what's built).
**Sim data used:** [plot ladder](../sim/2026-12-10-plot-ladder.md) (days 0–7, built game),
[mid-game coins](../sim/2026-12-09-midgame-coins.md) (days 0–45), [endless garden](../sim/2026-12-10-endless-garden.md).
**The simulator's well-upgrade report** (when each player type reaches Well 1 in today's build):
`[PLACEHOLDER: not in design/sim/ when this was written; link it here and check §3's "today" column against it]`.

## The question
KC (playtest, 2026-12-10): "Well getting bigger is only 2m. Seems short as this upgrade will likely come after a few
days. Need some sim data and design to verify this is a needed/intentional short." And: "document an intended path
for various user types and how long it takes to get there and how long we want it to get there. For example, 'well
first upgrade intended to be around day 3-5 because of reasons' and then sim has better targets."

## In 3 lines
- **The 2-minute Well 1 isn't a choice anyone made for today's game.** It's left over from D8, when the Well upgrade
  was a session-1 tutorial step. D18 made Well levels "a between-sessions goal" and D62 removed it from the tutorial,
  but the times stayed. Nothing teaches with it now.
- **The Well comes sooner than KC thinks, and it's felt later than it's bought.** In the built game, players who check
  in often buy Well 1 about 2 hours in, and players who check in twice a day buy it on the morning of day 2. But a
  bigger well only matters when you're away long enough to fill it: about 8 hours at today's flow, so the first night.
- **My recommendation:** Well levels become the builds you start before you leave, timed in hours, never minutes
  (numbers only). Well 1 is meant for the **first evening or second morning, for every player type**, not days 3–5,
  because that's the first time anyone sees the well full.

## 1. Player types
These are the simulator's profiles, renamed so one name means one thing. Day 1 is the day you start (a calendar day).
Some sims count elapsed days from 0, so "day 4.4" there is during day 5 here. **Simulator: please report in calendar
days from now on.**

| type | check-ins | gaps | plays like | sim names |
|---|---|---|---|---|
| **Racer** | about hourly, 07–23 | 1 h; a night of ~8 h | buys whatever is cheapest the moment it can, chases unlocks | active 12–16/day, racer, 5-min checker |
| **Active** | 5 a day | ~3 h; ~8 h night | keeps both slots busy, starts long jobs before leaving | 5/day |
| **Regular** | 3–4 a day | 4–6 h; ~8–9 h night | the player the game is tuned around | regular, planner, hourly-ish |
| **Casual** | 1–2 a day (08:00 and 20:00) | ~12 h day, ~12 h night | one good visit, morning and/or evening | casual, daily |

**The spread (KC, target audit Q1, 2026-12-09: "seems right, but negotiable"; the sim's band for now):** active is
1.3–1.5× as fast as regular, casual about 0.6× (so a regular's day 6 is a casual's day 10). **Racer is my proposal,
not decided:** up to ~2× regular is fine, because racing costs them coins and honey, so it's a real choice (the audit
measured 1.7×).

**Two tracks are deliberately off the spread (my proposal, for KC):**
- **The Well.** Its size only matters when you're away long enough to fill it. A casual player fills it every gap, and
  a racer almost never does. The Well is the casual player's track, so casual players can reach Well levels as early as
  regular players, or earlier. That's "playing less is never slower" where it's cheapest to give.
- **Friends (the Meadow).** Stages run on real days (radish Grown ~day 3, ready to move ~day 8). A friend grows at the
  same pace whether you visit or not. That's intentional and should stay so.

## 2. Status of the earlier targets (what's since been decided)
I'm not re-deriving these. This is where each of the audit's targets stands today.

| target (audit) | status | source |
|---|---|---|
| Session 1 ~5–7 min | **decided:** the tutorial, radish → carrot → pumpkin, ends ~minute 7 | KC, D62 |
| First return: hive, Almanac, first Relative | **decided, changed:** the hive opens at the gift sunflower's bloom (session 1 if you stay); going to seed opens at the first honey; 📖 notes and Let it stay open with the first Soil or Water level (1 h) | KC D62, D32; PM D131 |
| The D19 spread, all game | **decided as the sim's band**, negotiable | KC, audit Q1 |
| Coins stay a choice | **decided:** to about day 30–35 with numbers (D53); late study costs coins, 28,000 🪙 each on Soil 5 / Water 5 / Herbs 3 (D80, not built yet) | KC D53, D80 |
| All three currencies matter all game | **decided** as a goal; end-game sinks not designed | KC, audit Q3 |
| One-deep "up next" queue | **open:** "on the table, but very precise and intentional" | KC, audit Q2 |
| Plot ladder | **decided and built:** 10s / 1m / 3m / 10m / 30m / 1h … 16h | KC, D99 |
| Trees ~day 14 | **superseded:** D80's coin cost puts Soil 5 at ~day 22–24 for every profile; KC accepted it | KC, D80 |
| Milestones every 2–3 days, a mix of level lengths, visits taper, the morning visit | **still my proposals**, not decided. Carried into the table below | designer |
| Seed track done ~day 55–65 (regular) | **decided** (KC); only 2 Relatives are built so far | KC |

## 3. The milestone table (built unlocks only)
Days are calendar days. "s1" = session 1, "r1" = the first return. **K** = KC decided (or the PM, KC can override),
**D** = my proposal, **K→D** = KC set the anchor and I spread it across the player types. "Today" = what a sim
measured on the built game, where one exists (the profiles don't match one-to-one, so treat it as a rough check).

### Early game: day 1 to 2 ("every visit, something new")
| unlock (built gate) | racer | active | regular | casual | src | today (sim) | because |
|---|---|---|---|---|---|---|---|
| Tutorial ends, gift 🌻 (first pumpkin) | s1 ~7 min | s1 | s1 | s1 | K | ~7 min | one sitting teaches grow & sell, wait for more, walk away (D62) |
| Plot 2 (10s, 10 🪙) | s1 ~1 min | s1 | s1 | s1 | K | 1:13 | you watch the builder finish once (D64) |
| Hive (opens at the 🌻's bloom; 90 🪙, 10m) | s1 | s1 | s1 or r1 | s1 or r1 | K | 0:18 (hive-first) | the tutorial's "here's the next thing", and it builds while you're away (D20, D62) |
| Plot 3 (1m) | s1 | s1 | s1 | s1 | K | 7:14 | planted while it builds (D99) |
| Plot 4 (3m) | s1 | s1 or r1 | r1 | r1–day 2 | K | s1 to day 2 | "start it before you leave" (D99, sim label) |
| Almanac + 🐝 Bees L1 (Busy wings / Rich comb) | r1 | r1 | day 1 | day 1 eve | K→D | — | opens with the hive (D26); the first honey's first job |
| Going to seed → 🪻 lavender / 🍀 clover | r1 | r1 | day 1 | day 1 eve–day 2 | K→D | — | opens at first honey (D131); the first "a plant taught me a plant" |
| 🌱 Soil 1 / 💧 Water 1 (1 h) → 📖 notes, 💛 Let it stay | hour 1–2 | hour 1–3 | day 1, 2nd–3rd visit | day 1 eve–day 2 | K→D | — | a check-in *after* the hive, so the "oh!" lands on a return (D32) |
| First friend asked to stay | day 1 | day 1 | day 1 | day 2 | D | — | the heart of the game shouldn't wait past the first evening |
| Plot 5 (10m, 70 🪙) | hour 2–3 | r1–r2 | r1–day 1 pm | day 2–3 | K | 5h / 3h / day 3 | lands on the first return (D99, accepted) |
| Plot 6 (30m, 110 🪙) | day 1 | day 1 | day 1 pm | day 3 | D | day 1 / day 4 | closes the first fence on day 1 for a regular; casual's day 4 is a day late |
| **Well 1** | day 1 | day 1 eve | day 1 eve–day 2 am | day 1 eve–day 2 am | **D** | ~2 h / day 2 07:12 | **the first time the well is full is the first long gap. See §4** |
| 📦 Boxes 1 (60 🪙, 10m) | day 2 | day 2 | day 2–3 | day 1–2 | D | — | wanted the first time you arrive to a full hive; casual players fill it every visit (D20: "more room" is for absent players) |
| 🌱 Soil 2 (plots 7–12) | day 1 | day 1–2 | day 2 | day 3–4 | D | day 1 eve / day 4 | the fence opens on day 2, so day 2 has its own "new" |
| Plot 7 (1h) | day 1–2 | day 2 | day 2 | day 4 | D | day 1–2 / day 5 | first plot past the fence; the first "hours" build |

### Week 1: days 2 to 8 ("a new kind of play every 2–3 days")
| unlock | racer | active | regular | casual | src | today (sim) | because |
|---|---|---|---|---|---|---|---|
| Plots 8–10 (2h / 4h / 8h) | days 2–3 | days 2–4 | days 2–5 | days 4–8 | K→D | days 1–5 / 6–8 | an afternoon, an evening, overnight (D99 rows) |
| Plots 11–12 (12h / 16h) | days 3–4 | days 4–5 | days 5–7 | days 8–12 | K→D | day 6–8 / not by 8 | D99's "days 3–7" row, read as a regular's |
| 🌱 Soil 3 → 🫐 blueberry (2h) | day 2 | day 2–3 | day 3 | day 5 | D | — | the first plant that stays: day 3 is the first "new kind" after the fence |
| 💧 Water 2 → 🪷 water lily (30m) | day 3 | day 3–4 | day 5 | day 8 | D | — | spaced 2 days after bushes, not on top of them |
| 💧 Water 3 (bigger batches: +30 every 1h) | day 4 | day 5 | day 6–7 | day 10–11 | D | — | D27's slowing: long crops start to win as week 1 ends |
| 🌿 Herbs 1 → free pot + 🌿 basil (needs Soil 2) | days 4–5 | days 5–6 | day 7–8 | days 12–13 | D | **day 2.5 / 5.4 / 9.5** (active / regular / casual) | content.ts already says "end of week 1"; herbs are a new *kind* of play (placing), and they need a full garden to touch. **Today it lands 3–4 days early for active and regular players** |

### Mid game: weeks 2 to 5 ("coins and the builder take turns", D19 amended, D53)
| unlock | racer | active | regular | casual | src | today (sim) | because |
|---|---|---|---|---|---|---|---|
| 🌱 Soil 4 → 🍇 grapes (needs Water 2) | day 6 | day 7 | day 9–10 | day 15–16 | D | — | 2–3 days after herbs |
| 🌿 Herbs 2 → 🌾 chives; pot 2 | day 7 | day 8 | day 10–12 | day 17–19 | D | — | a second herb is when a second pot is wanted (D52) |
| 💧 Water 4 → 🍋 lemon (needs Soil 4) | day 10 | day 11 | day 14–16 | day 24–26 | D | — | the audit's "a new plant every few days" through week 3 |
| 🌱 Soil 5 → 🍒 cherry, 🍎 apple (28,000 🪙) | day 22–24 | day 22–24 | day 22–24 | day 22–24 | **K** | 22–24 (with D80 prices) | D80's coin cost lands it the same day for everyone; KC accepted it |
| 💧 Water 5 (28,000 🪙) | day 29–32 | ← | ← | ← | K | 29–32 | as above (D80) |
| 🌿 Herbs 3 → 🍃 mint (28,000 🪙) | day 33–36 | ← | ← | ← | K | 33–36 | as above (D80) |
| Pots 3–6 | days 8–20 | days 9–22 | days 12–26 | days 18–35 | D | — | one per new herb or tree corner; a coin choice beside plots and the Well |
| 📦 Boxes 2–15 | to ~day 20 | to ~day 22 | to ~day 28 | to ~day 35 | D | — | a steady builder job for honey players; never the only open job |
| 🐝 Bees knobs to L15 / L14 | to ~day 25 | to ~day 30 | to ~day 35 | to ~day 45 | D | — | the honey track must outlast the coin horizon (KC: honey matters all game) |
| Well 2–12 | see §4 | | | | D | all done by day 11–26 | |
| Coins are a choice (≥ 2 buys open, not all affordable) | to day ~26 | to ~28 | to ~28–30 | to ~29–33 | K | 29–33 with D80 | D53's horizon; past it needs new content (D135, cosmetics) |

### Friends (off the spread, real days for everyone)
| moment | all types | src | because |
|---|---|---|---|
| Radish friend Grown / ready to move | ~day 3 / ~day 8 | K (plan §4 placeholders) | a friend grows on its own clock, so missing a visit never costs a stage |
| Pumpkin friend ready to move | ~day 22 | K (placeholder) | the long friendship; lands near Soil 5 |
| First pairing → seedling | ~day 9 (two rooted plants + 12 h) | K (D129) | needs two friends at the Meadow, so it can't come sooner |
| Seed track done | regular 55–65; active ≥ ~40; casual ~90–100 | K (regular), D (others) | KC's "a couple of months"; only 2 Relatives are built |

**Gaps the table shows:**
1. **Herbs 1 lands 3–4 days early** for active and regular players (sim: 2.5 / 5.4 against 5–6 / 7–8). Numbers to try
   first: Herbs 1's study time (2h) and its 🍯 / 📖 cost. Its Soil 2 prerequisite already holds casual players back.
2. **Casual players reach plots 5–7 a day or two later than 0.6×** (plot 6 on day 4, target 3). That's coins and one
   builder job per visit. It's small. I'd accept it unless KC disagrees, because every fix speeds up racers too.
3. **Every Well level is done by days 11–26,** before the coin horizon. §4 fixes the early levels. The late levels are
   D135's question (Well past 12), so I leave them alone here.

## 4. The Well: when, and how long the build should take

### Why it's 2 minutes (the decision trail)
- **D8 / D11 (2026-12-08):** the Well upgrade was step 3 of the session-1 path and the first build. Early Well levels
  built in 5s / 20s / 45s and arrived full: secretly the tutorial's water supply.
- **D18 (KC, 2026-12-08):** "Plot unlocks are the quick early builds … well upgrades are a between-sessions goal."
  Wells stopped arriving full. The times were stretched (to 2m / 10m / 30m) and matched to the plot ladder of the time.
- **D62 (KC, 2026-12-10):** the tutorial is radish → carrot → pumpkin. The Well isn't in it.
- **D99 (KC, 2026-12-10):** plots got their own ladder. The Well was left as it was ("only plots change"; I flagged
  Well 1 and Well 2 both costing 60 🪙).
- **Plot-ladder sim:** "Well 1 is never a session-1 build" (D18 holds).

So the 2 minutes is a leftover from D8. It doesn't teach anything (plot 2 is the "watch the builder" lesson), and it
contradicts D18: a 2-minute build finishes inside the session it's bought in. *I traced this through the decision log
and the sims, not through `git log`. I had no shell in this run. If the exact commit matters,
`git log -S "capacity: 200" -- src/game/content.ts` will find it.*

### When it's wanted (the numbers)
The well fills 5 💧 every 15 min (20 💧/h; 24/h after 💧 Water 1, 30/h after Water 3, 40/h after Water 5). A bigger
well only helps when you're away longer than it takes to fill:

| Well level | holds | fills in (24/h, after Water 1) | fills in (30/h, Water 3) | felt by |
|---|---|---|---|---|
| 0 | 160 | 6.7 h | 5.3 h | everyone, every night |
| 1 | 200 | 8.3 h | 6.7 h | a regular's night |
| 2 | 250 | 10.4 h | 8.3 h | a long night, a lie-in |
| 3 | 310 | 12.9 h | 10.3 h | a casual player's night |
| 4 | 390 | 16 h | 13 h | evening to lunch |
| 5–7 | 490–760 | 20–32 h | 16–25 h | a day away |
| 8–12 | 950–2,325 | — | 32–78 h (24–58 h at 40/h) | a day to a weekend away |

So **the first time anyone sees a full well is their first long gap: the first night, or a casual player's first
12-hour day.** That's the moment Well 1 should be wanted, bought and started: day 1 evening or day 2 morning, for every
player type. A racer buys it sooner because it's cheap (sim: ~2 h in), but they won't feel it until that night either.

**On KC's "day 3–5":** I'd push back on that for Well 1. If it isn't reachable until day 3–5, the first two to four
mornings show a full well with nothing to do about it. For a casual player, the person the Well helps most, that's four
to eight visits in a row. A full well doesn't take anything away (nothing decays), but it's an itch the game won't let
you scratch. A "few days in, the Well is a real project" moment is worth having, though. Under option B it's Well 3–4
(a casual player's night, a regular's lie-in), around days 3–5.

### Option A: keep it, and call it intentional (numbers stay)
- **Identity:** Well 1 is a cheap quick build among the first return's choices.
- **How it plays:** as today. 60 🪙, 2m. After the tutorial it sits beside plot 5 and the Hive as "more garden, honey, or water".
- **What the player feels:** a small yes. But the bigger well changes nothing they can see until the night, so the
  2-minute finish is a "…did anything happen?"
- **Phase:** early (day 1). Replayability: none. It's pacing.
- **Pros:** no change; already sim-tested inside D99.
- **Cons:** KC already feels it's off. It breaks D18's "between-sessions goal". The payoff is invisible when the build
  finishes. Nobody chose the 2 minutes.
- **Size:** none. **Resembles:** any timer game's cheap first upgrade. Nothing about it is ours.

### Option B: the Well is the "start it before you leave" track (numbers only) *(recommended)*
- **Identity:** plots are the builds you watch; Well levels are the builds you start on your way out, and you come back
  to more water.
- **How it plays:** only build times change. Prices and sizes stay (early coins are zero-sum, and the plot-ladder sim
  showed a price shift moves the Hive). No Well level builds in minutes:

  | Well level | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
  |---|---|---|---|---|---|---|---|---|---|---|---|---|
  | today | 2m | 10m | 30m | 1h | 2h | 4h | 8h | 12h | 16h | 24h | 36h | 48h |
  | **B** `[PLACEHOLDER]` | **1h** | **2h** | **3h** | **4h** | **5h** | **6h** | 8h | 12h | 16h | 24h | 36h | 48h |

  Levels 7–12 don't change (D135 and #38's candidate R own them). Total Well build time goes from ~152 h to ~165 h, so
  the builder runs out about half a day later.
- **Intended path under B:**

  | Well level | racer | active | regular | casual | because |
  |---|---|---|---|---|---|
  | 1 (a night) | day 1 | day 1 eve | day 1 eve–day 2 am | day 1 eve–day 2 am | the first long gap shows it full |
  | 2 (a long night) | day 2 | day 2 | day 2–3 | day 2 | the second morning |
  | 3 (a casual night) | day 2–3 | day 3 | day 3–4 | day 2–3 | casual players feel it every night; regular players on a lie-in |
  | 4 (evening to lunch) | day 3 | day 3–4 | day 4–5 | day 3–4 | **KC's "day 3–5" project: a half-day build** |
  | 5–7 (a day away) | days 4–6 | days 5–7 | days 6–10 | days 5–10 | the first time you skip a day, you come back to more |
  | 8–12 | weeks 2–4 | ← | ← | ← | long builder jobs; D135 / candidate R decide their numbers |

  Casual players are level with regular players or ahead on L1–L4 on purpose (§1).
- **What the player feels:** anticipation. "Start the well before bed; tomorrow it holds more." The bigger well shows
  up as more water on the next long gap, right when the build is done. The time the build takes matches the time until
  you'd notice the difference.
- **Phase:** early (L1–L4, days 1–5) into mid (L5–7). Replayability: low. It's pacing, but it gives the casual
  player a track that's theirs.
- **Pros:** numbers only (six values). It does what D18 already says. The session-1 choice stays three-way (plot 5,
  Hive, Well 1). It answers KC's "day 3–5" with Well 4, and a 4-hour build is the right size for a project. It adds a
  little builder time, which fits D19 amended (KC wants the builder to bind after week 1).
- **Cons:** a racer still buys Well 1 at hour ~2 because it's cheap (they just wait an hour now). An active player
  loses some fast builder chaining on day 1. The plot ladder still has 10m and 30m jobs for that, but the sim must
  check idle time. Two 60 🪙 levels in a row is still a flat step (left alone so day 1's coins don't move).
- **Size:** small (`WELL_LEVELS` build times).
- **Resembles:** OGame's storage buildings (a cap on what production can pile up). **Different:** ours is sized to the
  time you're away (a night, a day, a weekend), not to production, and a full well just stops filling: nothing lost,
  no raid. The artist could show it as "fills in ~8 h" on the Well, a number you can compare against your own night.
  That's the artist's and PM's call, not part of this option.

### Option C (bold): start the well big, and make the first level a day-3–5 project (numbers only)
- **Breaks the assumption** A and B share: that the Well's ladder starts on day 1.
- **Identity:** your well starts with "enough for a night". Growing it is the first big build you plan for.
- **How it plays:** the starting size goes 160 → 310 (today's L3, about a casual player's night at Water 1). Today's
  L1–L3 rows go away. Well 1 becomes today's L4 (390) at a project price and time, e.g. 400 🪙 · 8h `[PLACEHOLDER]`,
  so it lands on days 3–5. The rest of the ladder moves up a row. The session still starts with 24 💧 (D18's tank,
  D9's dry finish unchanged).
- **What the player feels:** no "the well's full again" in week 1. Then a bigger moment: "I saved for this, it built
  overnight." Pride, not a small yes.
- **Phase:** early-mid (days 3–5). Replayability: none on its own.
- **Pros:** it matches KC's example exactly. Fewer, weightier Well builds. Day 1's coins all go to plots and the Hive,
  which simplifies the early choice. Still numbers only.
- **Cons:** the first-night want is gone, and nothing replaces it. A regular player now rarely fills a 310 well (6+
  hours at Water 3), so the next level's want comes only from the price ladder, not from need: a "bar to fill" (the
  midgame-coins lesson). It takes three cheap sinks (220 🪙) out of the early game, so day 1's three-way choice
  becomes two-way. It changes D18's starting number (only the number; D18's shape stays).
- **Size:** small (`WELL_LEVELS` rows and the starting size). The sim must rerun the first session.
- **Resembles:** many builders' "starter storage is generous, upgrades come later". **Different:** honestly, not much
  on its own. It's a pacing choice, not a feature.

**Considered and not offered:** the Well's next level opens only after the well has been full at a visit (it grows
when you've felt it's too small). It's a strong identity, but it's a new rule, and KISS says numbers first. Racers and
active players never fill the well past L5 (midgame-coins sim), so it would close the Well as a coin sink for them,
against D53. Showing "Full" as a gate also leans toward loss aversion. If B's sim shows nobody feels L1–L4, I'd bring
it back as the fallback.

### Recommendation
**B.** The want for a bigger well arrives with the first long gap, which is the same night for everyone. Builds in
hours, started before you leave, put the payoff on that gap. It's six numbers, it does what D18 already says, and
KC's "a few days in" moment becomes Well 3–4 instead of a wait on Well 1. A is what we have and nobody chose. C gives
KC's example literally but removes the moment the Well is first wanted.

## 5. What the simulator should check (targets)
Built game; racer / active / regular / casual as in §1; days in calendar days; medians of several seeds.
1. **Well want vs buy:** per profile, the first visit that starts with the well full, and the visit Well 1 is bought
   and finished. Target (B): bought within one visit of the first full-well visit, and finished before the next long
   gap, for active, regular and casual players. Run today, B and C.
2. **Well felt, L1–L7:** the share of visits starting with more water than the level below could hold, per profile
   (midgame-coins' "Well felt" row). Target: L1–L2 felt by every profile, L3–L4 by casual players (and by regular
   players on a lie-in), L5–L7 on away days.
3. **B's side effects:** week-1 builder idle time within +10% of today for every profile; the Hive and plots 5–6
   within ±15 min of today; D9 still holds (session 1 ends dry with a timer running); all builds done no more than
   ~1 day later.
4. **Milestone days vs §3:** within ±1 day in week 1 and ±20% after, per profile. Flag every row off target, with
   the number that's driving it.
5. **Spread:** on Soil 2, Soil 3, Water 2, Herbs 1 and Soil 4, active ÷ regular between 1.3 and 1.5, casual ÷
   regular about 0.6, racer ÷ regular no more than 2. Report the Well and friends separately (off the spread on purpose).
6. **Herbs 1 early:** try numbers only (Herbs 1's study time 2h → 4h / 6h; 🍯 40 → 60 / 90) against the regular
   day 7–8, active day 5–6 target. Report what each does to casual players (target day 12–13).
7. **"No cliff":** the share of visits through day 35 where both slots are busy or something is affordable to start.
   Target: ≥ 90% for every profile.
8. **The morning visit** (audit, still a proposal): after the night, the share of mornings with every crop ready and
   at least one thing finished (a build or a study). Target: most mornings, every profile.
9. **Coins horizon:** the last day with a coin choice stays ≥ 28 for casual and regular players under B (D53 / D80's
   pass line).

## Pushback on the question
- **"Will likely come after a few days" doesn't match the build.** Players buy Well 1 on day 1 or the morning of day 2.
  What KC may be feeling is that it's *felt* later than it's bought. That's the real problem, and B fixes it with
  build time, not a later unlock.
- **One intended day per unlock isn't enough.** It needs one per player type. And two tracks (the Well, friends)
  shouldn't follow the spread at all. I'd ask KC to confirm that's the intent, because it's a design stance: the Well
  is where playing less is never slower.
- **The late Well (L8–12) isn't settled here.** D135 asks me to pick Well levels past 12, and #38's candidate R
  proposed longer late builds. Candidate R was the base for D80's runs, but D80 records only its prices. **PM: is
  R's ×3 on Well 8–12 decided or not?** It's not built. I'd answer both together in the D135 proposal.
- 💰 Nothing new for the monetization list. Well-time skips would be "hours of well" packs and speed-ups, which are
  already listed with their risks.

## Discussion
_(KC's pushback and replies go here.)_

## Decision
Pending.
