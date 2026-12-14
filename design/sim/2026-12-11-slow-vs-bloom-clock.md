# Slow clock (A) vs bloom clock (C): one place, modelled (KC Q1, Desireé's rethink)

**Date:** 2026-12-11 · **By:** Simon · **For:** KC, Desireé, Paige
**Source:** built rules on main (8f43cfd: one place, pod, D229, D231). The cores' timings are sim-side in
`tools/oneplace.ts`. E1 gifts (a child of that elder blooms), 30 runs per cell (10 for C as written), to day 7.
**Run:** `npm install`, then `CORES=1 CORE=A|C|Cgen|Cbee GIFT=e1 POLICIES=wander,chase,choosy,one npx tsx tools/oneplace.ts`
(omit `CORE` and add `RAISE=early` for the build). `FAST=1` for the fast opening, `BEE_REST=0,0,0,5,30,60,240`
for a free hive start.

## The cores as modelled (Desireé gave no numbers; these are my placeholders)
- **Built:** A-early raise (3,3,3,3,5,10 min), bee ladder 10 s → 15 min, bees 2→4 (D229).
- **A, the slow clock:** the same, but the bee ladder goes on: …10, 30 min, 1, 2, 4 h.
- **C as written:** every pairing 10 s, raise 1 min; after a pairing **both parents rest** (elders too) by their own
  pairings: 5 min, 30 min, 1 h, then 4 h. **Cgen:** the same, rest by generation (KC's idea).
- **Cbee, C with a resting hive:** C, and after each 10-s flight the **bee** also rests 5 min → 30 min → 1 h → 4 h.

## Answer
- **C as written can't hold:** a friend's rest doesn't cap breadth, because each new friend arrives rested and friends
  multiply. Eager busy, chasing and one-at-a-time players and typical busy players all pass 400 friends by day 1–3
  (the other C rows were too slow to finish; 10 runs). Cgen is the same. Only choosy stays small. **C needs a global brake; a resting hive (Cbee) is the one I tested.**
- **Cbee fits the evidence in Desireé's proposal better than A:** every reveal lands in the visit that caused it (95–100%
  vs 13–31%), the returner gets stripes on **day 1** (vs day 3), and friend growth matches A's.
- **Neither core fixes near-twins** (95%+ for busy players under every core). That's the look-space (N4), not the clock.

## Typical player (chase unless noted; medians)
| | Built | A slow clock | C as written | **Cbee** |
|---|---|---|---|---|
| Spotted friend blooms | 23 m | 23 m | 6 m | **6 m** |
| Stripes / rings | 5.0 h / 8.1 h | 7.4 h / 10.2 h | ~4 h (wander) | **3.3 h / 3.6 h** |
| Visits per day (d1, later) | 20, 20 | 12, 9.5 | — | 6, 6.2 |
| Pods opened per visit (wander) | 4 | 0 (p90 4) | — | 4 |
| Pods opened in the visit that paired them | 8% | 17% | 100% | **100%** |
| Visits with nothing to do | 30% | 36% | 0% | 40% |
| Idle open minutes, day 1 | 12 | 10 | — | 14 |
| Friends d1 / d3 / d7, wander (near-twins d7) | 69 / 180 / 403 (399) | 39 / 67 / 123 (119) | **400+ by d1** | 24 / 51 / 103 (100) |
| Row median / peak (wander) | 8 / 8 | 4 / 8 | 6 / 7 | 0 / 3 |

## Returner and eager (chase)
| | Built | A | **Cbee** |
|---|---|---|---|
| Returner: spotted blooms / stripes / rings | 12.4 h / 54 h / 71 h | same as built | **7 m / 12.3 h / 23.5 h** |
| Returner: pods per visit, same visit | 1, 31% | 1, 31% | **4, 96%** |
| Eager: stripes / rings | 67 m / 92 m | 84 m / 2.6 h | **41 m / 47 m** |
| Eager: idle open minutes, d1 / play minutes | 274 / 278 | 70 / 73 | 35 / 42 |
| Eager: visits with nothing to do | 0% | 55% | 38% |

## Dead ends and surprises
- **A is the same as the build for returners:** they're away 4–8 h, so a 4 h ladder top changes nothing. A only slows
  eager and typical players (stripes +17 min / +2.4 h). It halves eager's idle by sending them away.
- **Cbee's "nothing to do" visits (~40%)** are partly my typical profile: it steps away 5–20 min while bees rest 30 min+.
  A visible "next bloom at 14:20" would let real players time their return. Eager under A has the same problem (55%).
- **One-at-a-time players** (random partners) reach no stripes in a week under any core. Spots land at 6–8 min under Cbee.
- **Loyal (pairs only with the picked elder) never earns an E1 gift** (from the gift run). The bundle must say what to do.
- **Choosy** (D228) keeps every core at ~15–40 friends and 0 near-twins. Under Cbee it rarely reaches stripes (8 of 30):
  the hive's rests make it slow.

## KC's 1× opening note: the first 10 minutes (`FAST=1`)
Fast opening: the first seed and the sprout take 1 s, the first friend flowers in 1 min. Leaves have no tap in this model
(D225), and flower time counts from planting, so **cutting leaves changes no timing here**; it only removes a stage to look
at. Minutes waiting with nothing to tap, out of the first 10 minutes of play (median, chase / wander):
| | Built | Built, fast | A, fast | Cbee | Cbee, fast | **Cbee, fast + free hive start** |
|---|---|---|---|---|---|---|
| Eager | 8.7 / 7.7 | 8.5 / 7.4 | 8.5 / 7.4 | 8.0 / 8.0 | 8.0 / 8.0 | 7.7 / 7.1 |
| Typical | 5.2 / 5.0 | 4.5 / 3.2 | 4.5 / 3.2 | 3.4 / 3.4 | 3.3 / 3.3 | 3.2 / 1.9 |
| Returner | 2.8 / 2.4 | 2.9 / 2.9 | 2.9 / 2.9 | 3.2 / 2.2 | 3.1 / 2.1 | 3.1 / 1.9 |
- **A and the build are identical in the first 10 minutes** (their ladders differ only after 10 min). The fast opening
  saves ~20 s for eager and ~2 min for typical (they don't step away during the first waits).
- **Cbee's first bee rest (5 min, with D229's single bee) is its opening's dead wait.** A free hive start
  (`BEE_REST=0,0,0,5,30,60,240`: the first three flights don't rest) brings typical idle to ~2 min, puts the typical
  chaser's stripes at **21 min**, and keeps day 7 at ~114 friends.
- **An eager player waits ~7 of 10 minutes under every core:** their taps take 1–8 s, and any raise (1 min) or rung is
  longer than that. Only no clock at all (core B) removes it. The model doesn't count reading or looking time.

## Erratum (earlier one-place reports)
The `one` and `loyal` policies picked pod seeds like `choosy` (dropping repeats) until this run. Rerun with the default
pick: under E1, one-at-a-time players get gift 2 by day 3 in only 22–24 of 30 runs (typical/eager). Under E2 the typical
player still never gets it in the first sitting (0 of 30). The conclusions in the gift section stand.

## What the model can't tell you
Whether a resting bee or friend *reads* as an energy system (Desireé's weak spot), whether 6 visits a day with 4 reveals
each feels better than 20 visits with fewer, and whether instant reveals use up the wonder faster. KC's real-time day
on each core is the test.

## Options (proposals; KC decides Q1)
- **Play-test C as Cbee, not as written:** reveals in 10 s and raise 1 min, with the wait on the hive (bee rests 0, 0, 0,
  then 5 m, 30 m, 1 h, 4 h per bee), plus the fast opening. The friend's own rest can stay as flavour (D234), but it isn't
  the brake.
- **Play-test A with the ladder above**, knowing it changes nothing for a returner.
- **For both:** show when the next bee or bloom is ready, so a visit isn't wasted. The near-twin problem goes to the
  look-space and to choosy / let them drift, not to the clock.
