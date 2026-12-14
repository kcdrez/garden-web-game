# One place, run 0 and run 1 (D226; D225 modelled before it lands)

**Date:** 2026-12-11 · **By:** Simon · **For:** Desmond, Paige (D225 row check), KC (P8, rhythm)
**Source:** built rules on main (c1f2db9: bees, stowaway, the pod + D222) up to each pod's open; **D225's cradle row is
modelled in `tools/oneplace.ts`** (src/ untouched): the pick plants at once, no beds, leaves on their own, bloom tap.
Recheck against Devin's build when it lands. 30 seeded runs per cell; first open d1 08:00; asleep 23:00–07:00.
**Run:** `npm install`, then `npx tsx tools/oneplace.ts` (~1 min). `RAISE=early|flat5`, `BEES=5,15`, `P8=gen|max`.

## Answer
- **The row stays small. Bees are the cap, as D225 assumed:** median 6–8 cells with peak 8 for busy players. The
  returner peaks at 14–15 (blooms waiting overnight). Chase ~1 cell, choosy ~4. **No row cap needed.**
- **The Meadow is what's too big:** a busy player has 65–100 friends by day 1 and 390–510 by day 7, and ~99% of them are
  near-twins. The whole family has only 8–12 distinct looks.
- **Choosy (D228) removes every near-twin** (9–17 friends by d7), but at a price: 390–690 pods let drift by day 7, 60–100
  "let drift" taps a day.
- **Run 2 (bees after [5, 15]) changes nothing.** Bees arrive early either way, so arrival timing isn't a breadth lever.

## Run 0: milestones (today's timers 3 / 10 min; median clock time [play-min])
| Profile / policy | Spotted friend blooms | Stripes opens | Rings | Patches |
|---|---|---|---|---|
| Eager chase | 17 m | 67 m | 92 m | 117 m |
| Typical chase | 22 m | 4.3 h, d1 12:20 [13] | d1 15:14 | d1 16:12 |
| Returner chase | **12 h, d1 19:54** (was d2 07:25 with beds) | d3 07:31 [9] | d3 19:24 | d4 12:47 |
| Typical choosy | 25 m | d2 14:43 (23/30 runs) | d3 12:00 | d5 |
| Returner choosy | 12 h | d6 (12/30) | rarely | none |
| Wander (any) | 17 m / 21 m / 12 h | ~never (0–1 of 30) | none | none |
- Rings come 25 min (eager) to 12 h (returner) after stripes: one striped × one pure spotted, a generation sooner, as
  Desmond said. Patches come one step later again.
- **Returner stripes is still day 3.** No beds fixes the spotted friend (same day), but each generation still costs a visit.

## Run 0: row, friends, near-twins
| Profile / policy | Row d2–7 median / peak | Friends d1 / d3 / d7 (near-twins at d7) | Distinct looks d7 | Drifted by d7 |
|---|---|---|---|---|
| Eager wander | 6 / 8 | 98 / 238 / 510 (507) | 10 | 0 |
| Typical wander | 8 / 8 | 65 / 170 / 393 (390) | 10 | 0 |
| Returner wander | 8 / 14 | 14 / 38 / 87 (84) | 11 | 0 |
| Typical chase | 1 / 3 | 13 / 32 / 65 (57) | 11 | 0 |
| Returner chase | 1 / 4 | 7 / 10 / 16 (9) | 10 | 0 |
| Typical choosy | 4 / 6 | 9 / 15 / 18 (0) | 18 | 389 |
| Returner choosy | 4 / 8 | 6 / 11 / 15 (0) | 15 | 74 |

## Run 1: the raise ladder (D227), spotted friend blooms (eager / typical / returner)
| Raise | Spotted blooms | Stripes (chase) | Row, friends |
|---|---|---|---|
| Today 3, 10 | 17 m / 21 m / 12 h | 67 m / 4.3 h / d3 07:31 | as above |
| A-flat 5 | 14 m / 22 m / 12 h | 54 m / 4.5 h / d3 07:31 | unchanged |
| **A-early 3,3,3,3,5,10** | **12 m / 13 m / 7–12 h** | 62 m / 4.6 h / d3 07:30 | unchanged |
A-early gives the soonest spots for everyone. The returner gets them at the **first** return (d1 ~15:20) when the stowaway
is among their first 4 plantings (wander, choosy). Chase's 5th planting lands on the 5-min step, after a 5-min visit (12 h).
A-flat delays the typical player's stowaway (17 m vs 8 m: the first friend takes 5 min).

## Run 1: P8, pollination time by generation (on A-early)
| Variant | Typical wander friends d1/d3/d7 (twins d7) | Shallow pairings by d3 (wander / chase) | Deepest gen d7 | Stripes, chase (E / T / R) | Row median / peak (wander) |
|---|---|---|---|---|---|
| P8-base | 70 / 182 / 399 (395) | 34% / 17% | 11 | 62 m / 4.6 h / d3 07:30 | 8 / 8 |
| **P8-gen** | **205 / 492 / 890 (886)** | 32% / 13% | 11 | 33 m / 43 m / d2 20:00 | 9–12 / 16–23 |
| P8-max | 66 / 178 / 402 (399) | 34% / 17% | 10 | 62 m / 4.7 h / d3 07:30 | 8 / 8 |
- **P8-gen fails Desmond's line:** near-twins +124% (typical) to +178% (eager, 1,418 friends by d7). Choosy pays 2,083 drift
  taps by d7. Shallow pairs stay 5–30 s forever, so bees never slow.
- **P8-max ≈ P8-base:** bees reach the 10–15 min rungs within the first hour, so the generation rarely wins.
  KC's "depth costs more" barely shows.
- **The returner fail line ("stripes past day 2") fails for base and max alike** (d3 07:30). Visits set that, not pollination.

## Surprises
- **Wander never reaches stripes:** the default pick (D224, newest pattern) plus random partners keeps patterns as carriers.
- **The colour space is the near-twin problem:** 3 primaries blend into ~8–12 colour-name × pattern looks.
  Timers can't add variety (Desmond's point stands; new kinds can).
- Shallow pairings (an elder or a gen-1 parent) are 1/3 of a wanderer's pairings and ~70–80% of a returner's.

## Assumptions (for Desmond)
Raise ladder indexed by friends *planted* so far (not bloomed). Bee ghost cells count as row cells. Choosy compares against
your friends in the Meadow and the row (elders excluded, or the first pick would drift); it pairs like wander. Wander takes
the pod's default seed. G1 offers still fire on a 4 h return (P7 not modelled). The build can't see the sim's row, so a
second stowaway is removed by the sim (one only, D216/D224). Profiles and timings as in the 2026-12-11 timing report.

## What the model can't tell you
Whether 400 near-identical friends feel like a family or a pile; whether "let them all drift" 60+ times a day feels like
choosing or chores; whether a 15-min bee for a great-grandchild feels like an expedition.

## Options (proposals; Paige / KC decide)
- **Row:** no cap (D225 holds). Watch the returner's overnight blooms (peak ~15).
- **Raise ladder:** keep **A-early** (D227); the data supports it.
- **P8:** **don't take P8-gen alone.** P8-max is safe but nearly invisible. To make depth felt, the generation rungs would
  need to sit above the bee's (e.g. 1, 5, 15, 30 min…), which is a rhythm call (KC, batch C Q1).
- **Breadth (#102):** the real levers are the bee count (2→4) and the pairing ladder top (15 min), plus variety (new kinds).
  The arrival schedule isn't a lever.

## Erratum (same day): run 0 and run 1 above did not model D229 (one bee until your second friend blooms)
Rerun with D229 on (now the tool's default; `D229=0` turns it off). **Eager and typical are unchanged, and so are the row,
friends and near-twins.** Only the returner moves:
| Returner, chase | Stowaway | Spotted blooms | Stripes |
|---|---|---|---|
| Today's raise, no D229 (above) | 5.8 h | 12 h, d1 19:54 | d3 07:31 |
| Today's raise + D229 | 12.2 h | **23 h, d2 07:23** | d3 19:09 |
| A-early + D229 | 8.0 h | **14 h, d1 21:56** | d3 07:47 |
With D229, **A-early is what keeps the returner's spotted friend on day 1.** Without it they lose the day again.

## Run 1 add: the elders' earned gift (P7, D238), E1 vs E2 (A-early + D229, 30 runs, to day 3)
`GIFTS=1 GIFT=e1|e2|g1 RAISE=early DAYS=3 POLICIES=wander,one,chase,loyal npx tsx tools/oneplace.ts` (~1 min each).
An earned gift opens straight into the row (D232): no bee, and it isn't a pairing. "s1" = in the first sitting.
**One** = one at a time: pairs only when the row and nursery are empty. **Loyal** = pairs only with the picked elder.
| Profile / policy | G1 as built: gift 1 / 2 | **E1**: gift 1 / 2 (in s1) | **E2**: gift 1 / 2 (in s1) |
|---|---|---|---|
| Eager wander | d2 07:37 / d3 07:18 | 7 m / 12 m (30, 30 of 30) | 17 m / 22 m (30, 30) |
| Eager one | d2 / d3 | 7 m / 51 m (30, 26) | 21 m / d1 13:40 (30, **7**) |
| Typical wander | d2 07:28 / d3 07:20 | 7 m / 18 m (30, 30) | 18 m / 30 m (30, **26**) |
| Typical one | d2 / d3 | 7 m / d1 12:09 (30, 12) | 08:32 / d1 20:04 (19, **0**) |
| Returner wander | 13:42 / 20:29 (visits 2, 3) | 15:19 / 22:04 (v2, v3) | **d2 07:13 / 07:58 (v4, v4)** |
| Returner one | 13:42 / 19:50 | 20:04 / d2 20:09 (17 of 30 got it) | d2 21:22 / d3 (1 of 30 got it) |
| Chase (E / T / R) | d2–d3 for all | gift 2 in only 23 / 18 / 16 of 30 | gift 2 in only 9 / 4 / 3 of 30 |
| Loyal (any) | gets both | **never** | **never** |
- **E2 does not move the second gift off the first sitting for a typical busy player** (26 of 30 still in it, ~30 min).
  It does for one-at-a-time players: 0 of 30 typical, 7 of 30 eager.
- **The returner never gets a gift in the first sitting under E1 or E2.** E1 spreads them over visits 2–3 (same as G1
  today); E2 bunches both into the d2 morning visit (v4).
- **Dead ends:** loyal never earns either gift (expected; the bundle says why). **Chase often never earns the second**
  by day 3: a pattern-focused player stops pairing with the remaining elder. Under E2 most chase runs miss it (3–9 of 30).
  One-at-a-time returners rarely get E2's second gift by day 3 (1 of 30).
- **G1 as built (a 4 h return)** gives eager and typical players nothing until the d2 and d3 mornings (their breaks are
  under 4 h). That confirms Desmond's finding.
- **Spots and stripes barely move:** gift seeds take early raise-ladder rungs. Under E1 that pushes the eager stowaway's
  bloom from 12 to 17 min. Stripes (chase) shift ≤ 0.7 h; returner stripes stay on d3.
- **Option for Desmond / KC:** E2 spreads the gifts only for slow players. If the goal is "not all three in the first
  sitting" for typical players too, a count-based trigger may be needed, or accept D233's dense first hour (Desmond's
  pushback) and take E1 for simplicity. Either way, a chase player needs the picker's "counts for Linden's gift" hint.
