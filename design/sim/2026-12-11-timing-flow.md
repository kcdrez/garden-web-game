# Timing and flow on the built Meadow (K22; first pass for Desmond)

**Date:** 2026-12-11 · **By:** Simon · **For:** Desmond (timing pass, backlog Now 3), Paige, KC
**Source:** the built Meadow rules on main (9061f91: bees B4-1, the stowaway D216), `src/game/` played directly, real
timers. Numbers from `MEADOW_START` and `FIRST_FRIEND` (#96 placeholders). The pod case is a sim-side sketch, not built.
**Run:** `npm install`, then `npx tsx tools/flow.ts` (~8 s). `POD=1` the pod case; `LEVERS=1` the timer table (~20 s);
`TWINS=1` near-twins and row size to day 7 (~1 min); `TRACE=returner:chase` one day's log; `RETURNER_MIN=10`.

## Answer
- **Eager and typical players get the first spotted friend fast** (paired at ~25–35 min) and stripes in the first
  hour (eager) or after their first break (typical, ~4 h on the clock, ~15 min of play).
- **The returner has to wait a whole day:** spotted at day 2, 07:30; stripes at day 3. Every generation costs one
  return. Timers under ~4 h barely matter to them. What matters is **the 2 beds** and whether a raise fits in one visit.
- **The 10-min flower is the dead wait** for anyone who sits with the game. No timer leaves an in-visit dead wait for the returner;
  for them, the beds sit full of flowered friends for hours.

## Profiles and policies (30 seeded runs each; first open 08:00, asleep 23:00–07:00)
- **Eager:** stays through waits ≤ 15 min for 2 h, returns right as things finish; then back every 1–2 h.
- **Typical:** stays through waits ≤ 3 min, steps away 5–20 min, 45-min sittings, then 2–4 h away.
- **Returner (G1):** a 5-min visit every 4–8 h; leaves at any wait ≥ 1 min.
- **Wander:** keeps every bee busy, random partners, plants oldest seed first. **Chase:** wants a new pattern: plants spotted
  seeds first, pairs only toward two spotted friends (one plan at a time).

## Milestones, today's rule (chase; clock time, median, p10–p90)
| Profile | Stowaway seen | Spotted friend can pair | Stripes seed opens | Play-min to stripes |
|---|---|---|---|---|
| Eager | 7 m | 24 m | 64 m (49–109 m) | 64 |
| Typical | 8 m | 36 m (30–47 m) | 4.1 h (3.5–6.6 h), d1 12:08 | 15 |
| Returner | 5.3 h, d1 13:19 | 23.4 h, d2 07:25 | 48 h (47–72 h), d3 08:00 | 12 |
**Wander** never gets stripes for most runs (24–28 of 30 miss by day 4): random partners spread the spots too thin.

## Pod sensitivity (Desmond's C + D1; spotted × spotted → 3 spotted + 1 stripes; plain hides)
Chase: eager 74 m (+10), typical 5.1 h (+1 h on the clock, +3 play-min), returner d3 19:23 (+11 h, one more return).
That's two pairings after the stowaway (via a carrier), not Desmond's estimated ~+20 min busy. A *wander* player who picks pod seeds at random never reaches stripes.

## Day 1 (08:00–23:00, medians)
| | Opens | Play min | Present, nothing to do | Longest wait | Friends raised | Waiting on return |
|---|---|---|---|---|---|---|
| Eager wander | 8 | 267 | 250 m (94%) | 8 m | 65 | – |
| Typical chase | 19 | 41 | 24 m (60%) | 3 m | 16 | a seed + an empty bed + a flower |
| Typical wander | 16 | 69 | 29 m (41%) | 3 m | 33 | the same |
| Returner chase | 3 | 8 | 3 m | 1 m | 3 | 2 flowers, an offer, 3 idle bees |
Eager idle by cause: flower 110 m, seed opening 93 m, leaves 37 m. Returner: beds wait on the player ~24 of 30 bed-hours.

## The timers that matter (chase; stripes clock time, eager / typical / returner)
| Lever | Eager | Typical | Returner | Notes |
|---|---|---|---|---|
| As built | 64 m | 4.1 h | 48 h | spotted can pair: 24 m / 36 m / 23 h |
| **Later flower 10 → 5 min** | 49 m | 3.1 h | 48 h | spotted 14 / 15 m; typical sits idle more (57 m) |
| Later flower 10 → 3 min | 43 m | 2.8 h | **24 h** | the raise fits inside a visit: returner's spotted 12 h |
| Later flower 10 → 20 / 60 min | 91 m / 6.4 h | 5.4 / 10.2 h | 48 h | eager stops sitting, steps away |
| **Beds 2 → 3** | 57 m | 4.0 h | **32 h** | returner's spotted friend 23 h → 12 h (same day) |
| Ladder ×0.5 / ×2 | 49 / 97 m | 4.3 / 5.4 h | 48 / 54 h | ×2 halves eager's idle (132 m) |
| Ladder top 15 → 60 min | 112 m | 4.9 h | 48 h | eager idle 270 → 106 m |
| Leaves 2 → 5 min | 64 m | 4.6 h | 48 h | barely matters; typical steps away instead of sitting |
| G1 return 4 h → 2 h | 64 m | 3.9 h | 48 h | no pattern effect; typical raises 16 → 22 on day 1 |
| First friend 3 → 5 min | 66 m | 4.8 h | 48 h | negligible |

## Asked mid-run: near-twins (#102) and the nursery row (Arthur), today's rule (`TWINS=1`)
Near-twin = shares colour name and shown pattern with another friend. Kept = rooted + on beds (2 beds raise what they can).
"All seeds" = as if every pairing's seed were raised (Desmond's assumption). Medians at 23:00:
| | d1 kept (twins) / all seeds (twins) | d3 | d7 | Row, d2–7: median / peak |
|---|---|---|---|---|
| Eager wander | 67 (65) / 107 (105) | 175 (171) / 251 (248) | 391 (386) / 539 (534) | 98 / 156 |
| Eager chase | 24 (21) / 25 (23) | 65 (61) / 66 (62) | 135 (131) / 136 (132) | 1 / 8 |
| Typical wander | 35 (33) / 70 (68) | 103 (99) / 192 (188) | 245 (241) / 434 (429) | 120 / 225 |
| Typical chase | 17 (14) / 18 (15) | 53 (47) / 54 (48) | 112 (106) / 113 (107) | 2 / 7 |
| Returner wander | 5 (2) / 15 (12) | 17 (13) / 42 (39) | 41 (39) / 90 (88) | 34 / 56 |
| Returner chase | 5 (2) / 6 (2) | 10 (5) / 11 (6) | 22 (18) / 23 (19) | 2 / 4 |
- **Nearly every friend is a near-twin after day 1.** 3 primaries blending into 16 colour names and 2 patterns give
  only a few distinct looks.
- **Row** = seeds in the nursery (pairing or ready, stowaways counted) + tray + beds. Nothing in the rules caps it (tray 3,
  nursery unlimited, bees outpace 2 beds). A player who keeps bees busy goes far past 10 by day 2. A restrained one stays
  at ~2, peaking at 4–8. The size is set by player restraint, not by the rules. (Pod chase keeps pairing for carriers
  and piles up too: 14–103.)

## Surprises
- **The stowaway lands when both beds are full** (returner): the planned twin's siblings took the beds a minute
  earlier, so the spotted seed waits a whole return in the tray. Then its raise ends after they leave: two returns lost.
- **For returners only the number of steps counts.** Each raise, pairing and plant step costs one visit. Shortening
  timers does nothing until a raise fits inside one 5-min visit. Longer visits (10–15 min) don't help either: they
  leave at any wait over a minute.
- **The ladder doesn't hurt the pattern path much:** bees climb by busy pairing, so the S × S pairing often lands on a
  15-min step (eager waits 15 min for stripes).
- **Playing more delays G1:** offers need a 4 h gap; eager and typical players get fewer offers than the returner.

## Assumptions (for Desmond)
Reaction, tap, naming times and visit patterns are guesses. Chase is smarter than a new player but dumber than KC (it
doesn't save a bed for a seed it can't predict). Day-1 stats stop at 23:00. Pod = C + D1 only. Under D2, "four alike"
would also fire on spotted × plain (all four *show* spots). **Desmond: is that intended?**

## What the model can't tell you
Whether a 10-min flower feels like anticipation or like a dead wait; whether a returner minds a 2-day path to stripes;
whether wanderers notice the patternsMeet hint and start chasing (here they never change policy).

## Options for Desmond (proposals; Desmond shapes, Paige/KC decide)
- **A. Beds 2 → 3** (one constant). Biggest returner win (spotted friend same day, stripes 16 h sooner), small for others.
- **B. Later flower 10 → 5 min.** Eager/typical get spotted at ~15 min, stripes ~15 min sooner; idle shifts to more,
  shorter sits. No help to returners.
- **C. A raise that fits a visit (flower ~3 min) for the first few friends only**, then longer: halves the returner's
  path. This is a raise ladder like the pairing ladder (a small mechanic, not just a number), so it's for Desmond to weigh.
- **D. Keep the pairing ladder**; ×2 or a 60-min top step only trims eager idle at the cost of the pattern path.
- **Simon's lean: A + B** as numbers first; C if KC's returner days still feel slow.
