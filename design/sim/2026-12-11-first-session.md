# Do Desmond's first-session timelines hit their pacing targets? (#109, #110)

**Date:** 2026-12-11 · **By:** Simon · **For:** Desmond, Paige, KC. KC has since picked **B** and **count bloomed**, and
changed pests to **slow, not pause**, so this report focuses on B.
**Source:** a model of the [proposal](../proposals/2026-12-11-first-session-and-care.md)'s timelines, including Desmond's
"Pests that slow, not pause" (10 / 22 / 36%). Not the built game. Targets from the [brief](../briefs/2026-12-11-first-session-and-care.md).
**Run:** `npm install`, then `npx tsx tools/progression/firstSession.ts` (~4 s; 30 seeded runs per row).
One run's log: `TRACE=B:typical npx tsx tools/progression/firstSession.ts`. `THIRST_AT=20` moves the bud pest.

## Answer
- **The count holds:** 3 grown at 5:00 with a 4th named, in every option. But the 3rd bloom lands at 4:40–4:53, so it's
  really "2 or 3". A 20% slower ladder, or a player who never tends, makes it 2. Still inside the 2–3 target.
- **B is the only option near ~20 s of bare time,** and only if a mid-bud moment stays in (the wish, or the thirst pest).
- **Pests slow without punishing:** a player who never tends grows each friend 11–15% slower (2 pests per raise) and
  has the same 4 grown at 10 min. With Desmond's guard, the player who steps away loses nothing.

| Option (typical player) | Grown / named at 5:00 | Longest bare 0–5 min (eager) | Verdict |
|---|---|---|---|
| A | 3 / 4 | **35 s** (37) | misses the idle target |
| **B as written** (1 pest, wish at 15 s, butterfly) | 3 / 4 | 20 s (23) | borderline |
| **B slice + Desmond's 2 pests** (aphids, thirst; no wish) | 3 / 4 | 26 s (28) | misses; 21 s with thirst at 15–20 s |
| B, wish at 20 s into the bud | 3 / 4 | **16 s (18)** | hits |
| C, elder / friend watchers | 3 / 4 · 3 / 3 | **33 s / 53 s** | misses (the bud is bare) |
Seeds: never more than 1 unopened at once in 0–5 min (briefly 2 around 6:50, when the Linden gift and a pod coincide).

## Profiles
Eager: always there, names in 3–5 s, choices in 1–2 s. Typical (Desmond's reader): names in 6–10 s, choices in 2–4 s,
looks at each reveal for ~3 s. Returner: like typical, but after 4–8 s with nothing to do they step away for 1–2 min.
"Bare" means present with nothing to choose and nothing new to see. A sprout growing quietly counts as bare.

## Desmond's five checks
1. **KC's 4 s bloom vs 6 s after the name:** at 4 s the bloom is due before anyone finishes naming, so the friend
   blooms the moment the name is given: **0 s felt, all profiles.** With 6 s after the name: 6 s felt, twice the
   sprout's 3 s. Desmond's 6 s works.
2. **Flight 2 at 2:00 / 2:30 / 4:00:** 4 / 4 / 3 named at 5:00. 2:30 is a sweet spot: anywhere from 2:00 to 4:00
   besides it, B's longest bare stretch grows to 25–40 s, because Moss's arrival is what fills Bramble's long stages.
3. **A, Plum's leaves and bud:** both over 20 s: ~25 s after the shape choice and ~35 s after "what they love".
4. **B stacking, 3:00–4:40:** no chores for a player who stays: ~9 to-dos in 100 s, busy about half the time, never more
   than 1 waiting, at most 3 arriving in any 10 s. The returner comes back to 4 (worst 8). Under the old pause rule
   (b), the returner was stuck a median 95 s. KC's slow rule replaces it (below).
5. **C:** with elder watchers, 3 grown / 4 named at 5 min and 4 / 6 at 10. With friend watchers, 3 / 3 and 4 / 6. Friend
   watchers park the bee from 0:38 to 2:33. The watchers' talk at each stage change doesn't fill any waits.

## Lessons (typical)
- Sprout 1 (3 s) and bloom 1 (6 s) are felt in full. Flight 1 (10 s) is about half felt: the bundles fill the rest.
- **The second sprout (10 s) is felt for 0 s** (eager: 5 s). The pod's reveal and "who visits next?" fill it, so
  "much longer than the first" doesn't come through.
- Waits rise within each friend and from friend to friend (grown up in 0:15, 1:40, 2:30, 3:35). Flight 2's 2:30 shows
  as the bee not being back for ~60 s after Plum blooms. That's where "things get longer" comes through.

## Pests that slow (B slice; Desmond's 10 / 22 / 36%; growing up = sprout to bloom, median)
| Player | Plum / Bramble / Moss | vs tending at once | Grown 5 / 10 min | 3rd bloom |
|---|---|---|---|---|
| Typical, tends at once | 1:31 / 2:16 / 3:16 | – | 3 / 4 | 4:51 |
| Typical, tends 30 s late | 1:37 / 2:22 / 3:22 | +3 to 7% | 2 / 4 | 5:03 |
| Typical, never tends | 1:42 / 2:34 / 3:45 | **+12 to 15%** | 2 / 4 | 5:20 |
| Returner, pests any time, tends when back | 1:42 / 2:22 / 3:24 | +4 to 12% | 2 / 4 | 5:10 |
| Returner, **open only**, tends when back | 1:30 / 2:16 / 3:16 | 0% | 3 / 4 | 4:53 |
| Returner, any time / open only, never tends | – | +12 to 15% / +0 to 7% | 2 / 4 | 5:24 / 5:03 |
| Never tends, 3 pests a raise (grubs added) | 1:59 / 3:00 / 4:23 | +30 to 34% | 2 / 4 | 6:03 |
| … at the 10 / 25 / 45% placeholder | 2:08 / 3:16 / 4:47 | +41 to 46% | 2 / 4 | 6:28 |
- **A player who never tends falls only a little behind:** 10–30 s per friend, one bloom later at 5:00, level at 10
  min. With 3 pests a raise it's a third slower (one bloom late for ~1 min). It shows, but nothing is lost.
- **The guard works:** with pests only while open, the returner loses nothing (and sees 3 pests in 10 min instead of 8,
  so fewer keepsakes). With pests any time, the friend they come back to is already slowed: +12% on Plum.
- **Not tending also makes the waits emptier:** the never-tending typical player's longest bare stretch is 45 s (vs
  26 s). Slowing stretches exactly the stages that were already bare.
- The thirst pest helps pacing: landing ~15–20 s into the bud, it brings the slice to 20–21 s (full B: 16 s).

## Assumptions (for Desmond)
S1: friends 5 and up use friend 4's ladder ×1.5. S2: flights after 3 min are 5, then 10 min. Both only touch the 5–10 min counts.
S3: the butterfly comes 30 s after the 2nd bloom, then every 2 min. S4: greetings play during the naming; the
watcher's lines add 2 s. S5: a missed shape choice is open until the bloom. S6: the gift seed uses Desmond's 15 s.
S7: visits go Rowan, Linden, then Yew. **S8: each pest lands 10 s into its stage; "late" means tapped 30 s after it
lands; under "open only", a pest due while you're away doesn't land.** "10% slower" is read as growing at 90% speed.
Read as "+10% time", it's gentler: +21–23% at 3 pests. Not modelled: fun, or how long anyone lingers over a ladybug.

## Options for Desmond (proposals; Desmond and KC decide)
1. **Keep the bloom at 6 s after the name.** Keep flight 2 at 2:30.
2. **Mid-bud moments at ~15–20 s into the bud, not 10–15 s:** the wish at 20 s (B: 16 s), and the thirst pest at
   15–20 s (slice: 21 s). The slice needs the thirst pest or the wish; without one, Plum's bud is a 35 s gap.
3. **Second sprout 10 → 15 s** so it's felt (typical 5 s, eager 10 s). It moves the 3rd bloom to 4:54. Or keep 10 s and let Plum's stages teach it.
4. **Pest numbers: keep Desmond's 10 / 22 / 36%.** It matters (one bloom later at 5:00) without punishing. 10 / 25 / 45%
   costs a never-tender over 40% at 3 pests. ±20% on the rates gives +9 to 11% or +16 to 19%: same conclusion.
5. **Take the guard (pests only while open):** it's the only setting where stepping away costs nothing.

**Follow-up (same day):** Desmond's revised tending (T3 + helper) is checked in [2026-12-11-pest-tending.md](2026-12-11-pest-tending.md).
