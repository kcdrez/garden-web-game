# The intended path: when each player type should reach each unlock (2026-12-10)

**By:** game designer · **For:** KC (decides), PM (scope, records), simulator (targets) · **Status:** proposal, nothing decided
**Brief:** none written for this one. KC's playtest notes stand in for it:
[playtest 2026-12-10, Pacing](../playtest-2026-12-10.md). If the PM wants a brief, the intent is one line: "every
unlock has an intended day per player type and a reason, so the sim has targets, not guesses."
**Builds on:** [target audit](../progression/target-audit.md) (my 2026-12-09 audit, and KC's answers at its end),
[tech tree §0](../progression/tech-tree.md), D18, D19, D53, D62, D80, D99, D131, `src/game/content.ts` (what's built).
**Sim data:** **[well and unlock timing](../sim/2026-12-10-well-and-unlock-timing.md)** (the built game, 5 profiles,
45 days; the main source for the "today" columns), [plot ladder](../sim/2026-12-10-plot-ladder.md),
[mid-game coins](../sim/2026-12-09-midgame-coins.md), [endless garden](../sim/2026-12-10-endless-garden.md).
**Revised 2026-12-10** after the well-and-unlock-timing sim landed: I changed my Well recommendation from B to C′
(§4 says why). The first draft's B is kept below as the fallback.

## The question
KC (playtest, 2026-12-10): "Well getting bigger is only 2m. Seems short as this upgrade will likely come after a few
days. Need some sim data and design to verify this is a needed/intentional short." And: "document an intended path
for various user types and how long it takes to get there and how long we want it to get there. For example, 'well
first upgrade intended to be around day 3-5 because of reasons' and then sim has better targets."

## Naming: which well is "Well 2"
The game screen doesn't number Well levels. It shows sizes (`Size: 160 💧 → 200 💧 · 2m`, "Make bigger"). This file
uses the simulator's numbers: **Well 1 is the well you start with (160 💧); Well 2 is the first upgrade (200 💧)**, up
to Well 13 (2,325 💧). `WELL_LEVELS[n]` in `content.ts` is Well n + 1. Sizes are given next to the numbers, because
sizes are what the player sees. If the UI ever shows a level number, it should follow this convention.

## In 4 lines
- **The 2-minute Well 2 isn't a choice anyone made for today's game.** It's left over from D8, when the Well upgrade
  was a session-1 tutorial step. D18 made Well levels "a between-sessions goal", but the times stayed.
- **KC is right for regular and casual players** (sim): regular players start Well 2 at the end of day 1 (after a 16 h
  wait), casual players on day 2 (2 check-ins a day) or day 4 (1 a day). Frequent players buy it in hour 2.
- **The real mismatch is need against buy.** The starting 160 💧 is exactly one night of refill. Frequent players
  never find the well full, yet they buy Wells 2–6 on day 1 as plain coin sinks. Casual players find it full at every
  check-in and get Well 2 last, because plots 3–4 and the Hive come first. The cause is the order of buys, not the price.
- **Recommendation (revised, C′, numbers only):** start the well bigger (a casual player's night), drop the minute-long
  early Wells, and make the first upgrade an hours-long build around days 3–5. That's KC's example, and the sim's data
  is the reason for it.

## 1. Player types
These are the well-timing sim's profiles. Day 1 is the day you start (a calendar day; the sim uses this too).

| type | check-ins | gaps | plays like | in the sim |
|---|---|---|---|---|
| **Racer** | every ~5 min while playing; several sittings | minutes; ~8 h night | buys whatever is cheapest the moment it can | racer (5 min) |
| **Active** | about hourly, 07–23 | 1 h; ~8 h night | keeps both slots busy | active (hourly) |
| **Regular** | about 4 a day | 4–6 h; ~8 h night | the player the game is tuned around | regular (4/day) |
| **Casual** | twice a day (morning, evening) | ~12 h | one good visit at each end of the day | casual 2/day |
| *Once a day* | one visit | 24 h | the lightest player | casual 1/day |

**The spread (KC, target audit Q1, 2026-12-09: "seems right, but negotiable"; the sim's band for now):** active is
1.3–1.5× as fast as regular, casual about 0.6×. **My proposals, not decided:** a racer may reach up to ~2× regular
(racing costs coins and honey, so it's a real choice). The once-a-day player isn't in D19's band; my target is that
they meet every *kind* of play by about day 30 (from the audit), not a fixed multiple.

**Two tracks are deliberately off the spread (my proposal, for KC):**
- **The Well.** Its size only matters when you're away long enough to fill it, so it's the infrequent player's track.
  They should reach the levels they feel no later than regular players. That's "playing less is never slower" where
  it's cheapest to give.
- **Friends (the Meadow).** Stages run on real days. A friend grows at the same pace whether you visit or not.

## 2. Status of the earlier targets (what's since been decided)
| target (audit) | status | source |
|---|---|---|
| Session 1 ~5–7 min | **decided:** the tutorial, radish → carrot → pumpkin, ends ~minute 7 | KC, D62 |
| First return: hive, Almanac, first Relative | **decided, changed:** the hive opens at the gift sunflower's bloom; going to seed opens at the first honey; 📖 notes and Let it stay open with the first Soil or Water level (1 h) | KC D62, D32; PM D131 |
| The D19 spread, all game | **decided as the sim's band**, negotiable | KC, audit Q1 |
| Coins stay a choice | **decided:** to about day 30–35 with numbers (D53); late study costs 28,000 🪙 each on Soil 5 / Water 5 / Herbs 3 (D80, not built yet) | KC D53, D80 |
| All three currencies matter all game | **decided** as a goal; end-game sinks not designed | KC, audit Q3 |
| One-deep "up next" queue | **open:** "on the table, but very precise and intentional" | KC, audit Q2 |
| Plot ladder | **decided and built:** 10s / 1m / 3m / 10m / 30m / 1h … 16h | KC, D99 |
| Trees ~day 14 | **superseded:** D80's coin cost puts Soil 5 around day 22–24 for every profile; KC accepted it | KC, D80 |
| Milestones every 2–3 days, a mix of level lengths, visits taper, the morning visit | **still my proposals**. Carried into the table below | designer |
| Seed track done ~day 55–65 (regular) | **decided** (KC); only 2 Relatives are built so far | KC |

## 3. The milestone table (built unlocks only)
"s1" = session 1, "r1" = the first return. **K** = KC decided (or the PM, KC can override), **D** = my proposal,
**K→D** = KC set the anchor and I spread it across the player types. **Today** = the well-timing sim's start day
(racer / active / regular / casual 2/day / once a day), "cheapest next buy" policy. ✗ = more than a day off target.

### Early game: days 1 to 2 ("every visit, something new")
| unlock (built gate) | racer | active | regular | casual | src | today: r / a / reg / c2 / c1 | because |
|---|---|---|---|---|---|---|---|
| Tutorial ends, gift 🌻 | s1 ~7 min | s1 | s1 | s1 | K | s1 for all | one sitting teaches grow & sell, wait, walk away (D62) |
| Plot 2 (10s) · plot 3 (1m) | s1 | s1 | s1 | s1 | K | d1 07:01 · 07:07, all | you watch the builder finish (D64, D99) |
| Hive (opens at the 🌻's bloom; 90 🪙, 10m) | s1 | s1 | s1 or r1 | s1 or r1 | K | d1 07:08, all | the tutorial's "here's the next thing" (D20, D62) |
| Plot 4 (3m) | s1 | s1 or r1 | r1 | r1–day 2 | K | 07:20 / 08:08 / d1 17:34 / d2 / d3 | "start it before you leave" (D99, sim label) |
| Almanac + 🐝 Bees L1 | r1 | r1 | day 1 | day 1 eve | K→D | not reported | opens with the hive (D26) |
| Going to seed → 🪻 lavender / 🍀 clover | r1 | r1 | day 1 | day 1 eve–day 2 | K→D | not reported | opens at first honey (D131) |
| 🌱 Soil 1 / 💧 Water 1 (1 h) → 📖, 💛 Let it stay | hour 1–2 | hour 1–3 | day 1, 2nd–3rd visit | day 1 eve–day 2 | K→D | not reported | a check-in *after* the hive (D32) |
| First friend asked to stay | day 1 | day 1 | day 1 | day 2 | D | not reported | the heart of the game shouldn't wait past day 2 |
| Plot 5 (10m, 70 🪙) | hour 2–3 | r1–r2 | day 1 pm | day 2–3 | K | d1 12:07 / 10:14 / **d2 12:29 ✗** / d3 / d5 | D99 accepted "lands on the first return" |
| Plot 6 (30m, 110 🪙) | day 1 | day 1 | day 1–2 | day 3 | D | d1 / d1 / d2 23:04 / d4 / d7 | closes the first fence |
| 📦 Boxes 2 (60 🪙, 10m) | day 2 | day 2 | day 2–3 | day 1–2 | D | not bought by the bot | wanted the first time you arrive to a full hive (D20: room is for absent players) |
| 🌱 Soil 2 (plots 7–12) | day 1 | day 1–2 | day 2 | day 3–4 | D | d1 21:10 / d1 20:13 / **d4 ✗** / **d7 ✗** / d13 | the fence opens on day 2, so day 2 has its own "new" |
| Plot 7 (1h) | day 1–2 | day 2 | day 2–3 | day 4 | D | d1 / d1 / **d5 ✗** / **d8 ✗** / d14 | the first plot past the fence |

### Week 1: days 2 to 8 ("a new kind of play every 2–3 days")
| unlock | racer | active | regular | casual | src | today: r / a / reg / c2 / c1 | because |
|---|---|---|---|---|---|---|---|
| Wells: see §4 | | | | | D | Well 2: hour 2 / hour 2 / d1 22:54 / d2 / d4 | |
| Plots 8–12 (2h … 16h) | days 2–4 | days 2–5 | days 3–7 | days 5–12 | K→D | plot 12: d6 / d5 / d7 / d11 / d19 | D99's rows (afternoon, evening, overnight, "days 3–7") |
| 🌱 Soil 3 → 🫐 blueberry (2h) | day 2 | day 2–3 | day 3–4 | day 5–6 | D | not reported | the first plant that stays |
| 💧 Water 2 → 🪷 water lily (30m) | day 3 | day 3–4 | day 5 | day 8 | D | d2 / d1 / d4 / d8 / d14 | spaced about 2 days after bushes |
| 💧 Water 3 (+30 every 1h) | day 4 | day 5 | day 6–7 | day 10–11 | D | not reported | D27's slowing: long crops start to win |
| 🌿 Herbs 1 → free pot + 🌿 basil (needs Soil 2) | days 4–5 | days 5–6 | days 7–8 | days 12–13 | D | **d3 / d3 / d10 / d19 / d35 ✗** | content.ts says "end of week 1"; herbs are a new kind of play (placing) |
| Pot 2 | with Herbs 2 | | | | D | d3 / d4 / d11 / d19 / d36 | a second pot is wanted when there's a second herb |

### Mid game: weeks 2 to 5 ("coins and the builder take turns", D19 amended, D53)
| unlock | racer | active | regular | casual | src | today | because |
|---|---|---|---|---|---|---|---|
| 🌱 Soil 4 → 🍇 grapes | day 6 | day 7 | day 9–10 | day 15–16 | D | — | 2–3 days after herbs |
| 🌿 Herbs 2 → 🌾 chives | day 7 | day 8 | day 10–12 | day 17–19 | D | — | |
| 💧 Water 4 → 🍋 lemon | day 10 | day 11 | day 14–16 | day 24–26 | D | — | a new plant every few days through week 3 |
| 🌱 Soil 5 → 🍒 🍎 (28,000 🪙) | day 22–24, all | ← | ← | ← | **K** | 22–24 (midgame sim, D80 prices) | D80's coin cost; KC accepted the same day for everyone |
| 💧 Water 5 / 🌿 Herbs 3 (28,000 🪙) | days 29–32 / 33–36, all | ← | ← | ← | K | same | D80 |
| Pots 3–6 | days 8–20 | days 9–22 | days 12–26 | days 18–35 | D | pots 3–4: d3–d7 (racer, active), d11 (regular) | one per new herb or tree corner |
| 📦 Boxes 3–16, 🐝 Bees knobs to the top | to ~day 20–30 | to ~22–30 | to ~28–35 | to ~35–45 | D | — | honey must outlast the coin horizon (KC: honey matters all game) |
| Coins are a choice | to ~day 26 | to ~28 | to ~28–30 | to ~29–33 | K | 29–33 with D80 | D53's horizon |

### Friends (off the spread, real days for everyone)
| moment | all types | src | because |
|---|---|---|---|
| Radish friend Grown / ready to move | ~day 3 / ~day 8 | K (plan §4 placeholders) | a friend grows on its own clock |
| Pumpkin friend ready to move | ~day 22 | K (placeholder) | the long friendship |
| First pairing → seedling | ~day 9 | K (D129) | needs two friends at the Meadow |
| Seed track done | regular 55–65; active ≥ ~40; casual ~90–100 | K (regular), D (others) | KC's "a couple of months" |

### Gaps the sim shows (biggest first)
0. **A regular player's first days run 1–3 days behind, and the spread is far wider than D19's.** Plot 6, Soil 2 and
   plot 7 land on days 2, 4 and 5 for a regular player, against days 1 / 1 / 1 for an active one. That's about 3–5×,
   not 1.3–1.5×. The sim's own note: plots 4–6 (3m–30m) "assume a player at the screen". Frequent players chain them,
   and everyone else gets one per visit, behind the Hive. **I don't have the breakdown of coins against builder
   against honey/📖 (for Soil 2) per visit. That's the next sim ask (§5, 1),** and only numbers get tried first.
1. **Herbs 1's spread is very wide:** day 3 for frequent players, 10 for regular, 19 and 35 for casual. It inherits
   Soil 2's lateness. Fix gap 0 first, then tune Herbs 1's own cost and time.
2. **Wells 11–13 and plots 10–12 are builder-bound** (they start within minutes of the previous level finishing).
   That's D19 amended working as intended (the builder binds after week 1). It's not a problem, but anything that adds
   builder hours there pushes plots later (§4).
3. **Every Well level is done by about days 11–24** (regular) and later for casual players. The late Wells are D135's
   question (Wells past 13), not this file's.

## 4. The Well: when, and how long the build should take

### Why it's 2 minutes (the decision trail)
- **D8 / D11 (2026-12-08):** the Well upgrade was step 3 of the session-1 path and the first build. Early Well levels
  built in 5s / 20s / 45s and arrived full: secretly the tutorial's water supply.
- **D18 (KC, 2026-12-08):** "Plot unlocks are the quick early builds … well upgrades are a between-sessions goal."
  Wells stopped arriving full. The times were stretched (to 2m / 10m / 30m) and matched to the plot ladder of the time.
- **D62 / D99 (KC, 2026-12-10):** the tutorial no longer has a Well step, and plots got their own ladder. The Well was
  left as it was.

So the 2 minutes is a leftover from D8. It teaches nothing (plot 2 is the "watch the builder" moment) and goes
against D18. *I traced this through the decision log, not `git log` (no shell in this run).
`git log -S "capacity: 200" -- src/game/content.ts` will find the commit if it matters.*

### What the sim found
- **When it's bought:** Well 2 starts in hour 2 for racer and active players, at d1 22:54 for regular players, on
  d2 for casual players and d4 for once-a-day players. For anyone who isn't checking in hourly, the build is a tiny
  fraction of the wait (KC's instinct, confirmed).
- **When it's needed:** the starting 160 💧 is 8 h of refill. **No racer or active check-in in 45 days finds the well
  full**, yet they buy Wells 2–6 on day 1 as coin sinks. Regular players first find it full at d1 17:49 (8 of 15
  check-ins before Well 2). Casual players find it full at every check-in before Well 2. **The players who lose water
  get the upgrade last.**
- **Why it's late:** the order of buys, not the price. Plots 3–4 and the Hive come first. With Well 2 at ±20% price,
  its start moves by at most one check-in.
- **"Well first" doesn't fix it:** with one builder, the well keeps it busy, and plots 3–5 slip to day 3 (regular),
  day 9 (casual) and day 12 (once a day).
- **Short builds help infrequent players in one way only:** they chain inside one visit (casual: Well 2 then Well 3
  in the same evening). For them a 2m build and a 1h build are both done by the next visit.

### What that does to my first-draft recommendation (B, hours-long early Wells)
**B doesn't hold up as the recommendation.**
- It doesn't touch the real mismatch. Casual players would still find the well full for days and get Well 2 just as
  late, because the order, not the time, decides that.
- It costs frequent players builder time on day 1 for wells they never need. They buy Wells 2–6 on day 1 anyway, so
  1–6 h jobs would sit in front of their plots 5–7. That makes the bad spread in gap 0 a little smaller, but by
  slowing active players with a pointless build, which isn't the way to do it.
- It takes away the one thing short Wells do for casual players (chaining two in one visit).

It also flips the con I gave C in the first draft. I said C "removes the first-night want". The sim shows that want
was never answerable: frequent players never feel it, and infrequent ones feel it for days before they can act on it.

### Option A: keep it, and call it intentional (numbers stay) — the control
- **Identity:** a cheap quick build in day 1's mix.
- **What the player feels:** frequent players, a small yes for nothing they need. Casual players, a full well for days,
  then a 2-minute fix.
- **Pros:** no change. **Cons:** the sim confirms both of KC's worries. Nobody chose it. **Size:** none.
- **Resembles:** any timer game's cheap first upgrade.

### Option B: hours, not minutes (numbers only) — now the fallback
- **How it plays:** Wells 2–7 build in 1h / 2h / 3h / 4h / 5h / 6h (were 2m / 10m / 30m / 1h / 2h / 4h). Wells 8–13
  are unchanged, and so are prices and sizes. `[PLACEHOLDER]`
- **What the player feels:** "start the well before bed." It matches the build to the gap, which answers KC's "seems
  short".
- **Pros:** six numbers. It does what D18 says.
- **Cons (from the sim):** see above. It doesn't fix need against buy, it costs frequent players day-1 builder time on
  wells they don't need, and it stops casual players chaining.
- **Size:** small. **Resembles:** OGame's storage buildings. Ours is sized to time away, and a full well just stops
  filling.
- **Keep it if:** the sim shows C′ breaks session 1 or day 1's coin choice.

### Option C′ (bold, revised): start the well at a casual player's night; the first upgrade is a days-3–5 project *(recommended)*
- **Breaks the assumption** A and B share: that the Well's ladder starts on day 1.
- **Identity:** your well starts with "enough for a night, even a long one". Growing it is the first big build you
  plan for, and it's sized for a day or a weekend away.
- **How it plays (numbers only, `[PLACEHOLDER]` all):**

  | Well | 1 (start) | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
  |---|---|---|---|---|---|---|---|---|---|---|
  | today's size | 160 | 200 | 250 | 310 | 390 | 490 | 610 | 760 | 950 | 1,190 … |
  | **C′ size** | **310** | 390 | 490 | 610 | 760 | 950 | 1,190 | 1,490 | 1,860 | 2,325 |
  | **C′ 🪙 · build** | — | 160 · **4h** | 260 · 6h | 420 · 8h | 670 · 8h | 1,070 · 12h | 1,710 · 16h | 2,740 · 24h | 4,380 · 36h | 7,010 · 48h |

  Today's 200 / 250 / 310 rows (Wells 2–4: 220 🪙 and 42 minutes of builder time) go away. Every later row moves up
  three places. The first three of those keep their size and price but build longer
  (390: 1h → 4h, 490: 2h → 6h, 610: 4h → 8h), so no Well builds in under 4 hours. From 760 on, times are unchanged. The game still starts with 24 💧 in the well, so D18's tank and D9's dry
  end of session 1 don't change. D135 (Wells past the top) can add rows back at the top, where the builder needs long
  jobs anyway.
- **Why these numbers:**
  - **310 💧 at the start** is about 13 h at 24 💧/h (after 💧 Water 1): a casual player's night, and more than any
    regular night. Frequent players lose nothing (they never fill 160). Regular players stop finding it full on
    ordinary days. Casual players stop finding it full at most visits. The once-a-day player (24 h gaps) still fills
    it, so their track is Wells 2–4.
  - **Well 2 at 160 🪙 · 4h** (today's 390 row) lands on days 3–5 for regular and casual players through the order
    of buys that already exists (after plots 4–6 and the Hive). It's wanted then by a once-a-day player and by anyone
    on a lie-in or a long day out. The 4-hour build is a real "start it before you go" job, which answers KC's "seems
    short".
- **Intended path under C′:**

  | Well (size) | racer | active | regular | casual | once a day | because |
  |---|---|---|---|---|---|---|
  | 2 (390) | day 2–3 | day 2–3 | days 3–5 | days 3–5 | days 3–5 | KC's "day 3–5" project; first felt by long gaps |
  | 3 (490, about a day at 20/h) | day 3–4 | day 3–4 | days 5–7 | days 5–7 | days 5–8 | the first day you skip, you come back to more |
  | 4–6 (610–950) | days 4–8 | days 4–8 | days 7–12 | days 8–14 | days 9–16 | a day away at Water 3–5 |
  | 7–10 (1,190–2,325) | weeks 2–4 | ← | ← | ← | ← | long builder jobs for a weekend away; D135 / candidate R tune them |

  The once-a-day player gets the levels they feel no later than regular players (§1, off the spread on purpose).
- **What the player feels:** in week 1, no "the well's full again" that you can't do anything about. Then a planned
  moment around day 3–5: "I saved for this, I started it before work, it's bigger tonight." Pride, not a small yes.
- **Phase:** early-mid (days 3–5) into mid. Replayability: low on its own. It's pacing.
- **Pros:**
  - Numbers only (a starting size and a shifted table).
  - It fixes the sim's main finding, need against buy, by moving the need instead of fighting the order of buys.
  - It frees frequent players' day-1 coins and builder for plots and the Hive (it helps gap 0 a little for the right
    reason).
  - It matches KC's example and fits D18. Fewer, weightier Well builds.
- **Cons:**
  - Day 1's coin choice loses the Well (plot 5 against the Hive, not three ways). Racers may pile up a few hundred
    🪙 on day 1.
  - Three fewer Well levels until D135 adds rows at the top. That's a little less early "number goes up", but those
    levels weren't felt.
  - The once-a-day player still finds the well full until about day 3–5. That's better than today's day 4 plus the
    chain, but not solved. Starting at 390–490 would solve it and make the regular's first upgrade even less felt
    (the sim should test 250 / 310 / 390).
  - It changes D18's starting size. That's a number D18 didn't fix (P2 is a placeholder), but KC should see it.
  - The 4-hour Well 2 lands on days 3–5, when regular players are waiting on plots 7–9 and Soil 2. It may push one
    plot back a visit (sim check).
- **Size:** small (`WELL_LEVELS` and the start). The sim must rerun session 1 and days 1–7.
- **Resembles:** builders where starter storage is generous and upgrades come later. **Different:** each size is
  named by how long you can be away (a night, a day, a weekend), and a full well just stops filling. The artist could
  show "fills in ~13 h" so the player compares it with their own night: a simple comparison, no math. That's the
  artist's and PM's call, not part of this option.

**Considered and not offered:** (1) The next Well opens only after the well has been full at a visit. It's a new rule
(KISS), it closes the Well as a coin sink for frequent players (D53), and "Full" as a gate leans toward loss
aversion. (2) Cheaper or dearer Well 2 to fix the order: the sim tested ±20% and it moves one check-in at most.
(3) A nudge toward "Well first": the sim shows it costs casual players their plots for days.

### Recommendation
**C′, pending one sim run.** The sim showed that the problem isn't the 2-minute build but a well that's too small for
the players who fill it and irrelevant to those who don't. Starting at a casual night's size moves the need to where
the purchase already happens (days 3–5), and an hours-long first upgrade then fits it. That's KC's example, now with a
reason behind it. **I was wrong in the first draft** to push back on "day 3–5" for the first upgrade. That pushback
assumed the first-night want could be answered, and the sim shows it can't. If C′ breaks session 1 or day 1's coin
choice, fall back to B. A is the control.

## 5. What the simulator should check
Rerun `tools/progression/unlock-timing.ts` with this file's tables as pass/fail (as the sim suggests): five profiles,
calendar days, medians.
1. **Gap 0 first (today's build, no changes):** for a regular and a casual player, days 1–5, what each visit was short
   of when an unlock was open but not started: coins, the builder, or 🍯 / 📖 (Soil 2). Then number levers only
   (post-tutorial coins, prices of plots 4–6, Soil 2's 🍯 / 📖 cost) against the regular player's day 1–2 targets
   for plots 5–7 and Soil 2.
2. **Well options:** A (today), B, and C′ at a starting size of 250 / 310 / 390. Per profile:
   - the share of check-ins that find the well full before Well 2;
   - the day Well 2 starts and finishes;
   - plots 4–7 and the Hive within ±1 check-in of today;
   - D9 holds (session 1 ends dry with a timer running);
   - day-1 🪙 held by racers.
   **Pass:** no profile finds the well full on more than ~25% of its check-ins in week 1, and Well 2 starts on days
   3–5 for regular and casual players.
3. **Well felt per level** (the midgame-coins "Well felt" row) under C′, with an "away" variant (a day off a week).
4. **Milestone days against §3:** within ±1 day in week 1 and ±20% after; flag every ✗ with the number driving it.
5. **Spread:** on Soil 2, Soil 3, Water 2, Herbs 1 and Soil 4: active ÷ regular 1.3–1.5, casual ÷ regular about 0.6,
   racer ÷ regular ≤ 2. Report the Well and friends separately.
6. **Herbs 1** (after 1): its study time 2h → 4h / 6h and 🍯 40 → 60 / 90, against regular days 7–8 and active days 5–6.
7. **Add 📦 Boxes to the bot** (U3): it competes for the builder from day 1–2 and may move every row above.
8. **"No cliff"** (≥ 90% of visits through day 35 have something to start), **the morning visit**, and **the coin
   horizon** (last coin-choice day ≥ 28 for casual and regular), as before.

## Pushback on the question
- **One intended day per unlock isn't enough.** It needs one per player type. And two tracks (the Well, friends)
  shouldn't follow the spread at all. KC should confirm that stance: the Well is where playing less is never slower.
- **The bigger pacing problem is gap 0, not the Well.** A regular player's first fence and Soil 2 run 1–3 days behind,
  and the early spread is about 3–5× instead of D19's 1.3–1.5×. I'd want the sim's breakdown (§5, 1) before any Well
  change ships, because both touch days 1–5.
- **The late Well isn't settled here.** D135 asks me to pick Wells past the top, and #38's candidate R proposed longer
  late builds. **PM: is R's ×3 on the late Wells decided?** D80 records only its prices, and it isn't built.
- 💰 Nothing new for the monetization list (well-time skips are already listed as "hours of well" packs and speed-ups).

## Discussion
_(KC's pushback and replies go here.)_

## Decision
**The Well (§4): held (KC, 2026-12-10: "hold for now"), open question #82 in [open-questions](../open-questions.md).**
C′ stays the recommendation and isn't run or built yet. It depends on D138 (the spread target, option C): the
simulator first tunes the kind gates against this file's tables with the Well unchanged, so the two aren't tuned
against each other; C′ gets its own run after that.
**The milestone tables (§3)** become D138's kinds calendar as they stand, as placeholders the sim checks against.
**Still open:** the Well and friends off the spread (§1), with #82.
