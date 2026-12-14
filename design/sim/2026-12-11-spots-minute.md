# When do spots land? (T2, the 4th pairing; first-friend slice)

**Date:** 2026-12-11 · **By:** Simon · **For:** Paige (PM call 1), Desmond, KC
**Source:** the built Meadow rules on main (5bbfac8), `src/game/` played directly (not the model). Numbers from
`MEADOW_START` and `FIRST_FRIEND` in `src/game/content.ts` (#96 placeholders).
**Run:** `npm install`, then `npx tsx tools/spots.ts` (under a second; `SPOTS_AT=5`, `LADDER=1.2`, `RAISE=0.8`, `TRACE=1`).

## Question
At what play-minute does the 4th pairing's spotted seed open, per player profile? PM call 1: if well under 10 minutes,
raise the count. What count (or timer) puts it near the target?

## Answer
**Yes, well under 10 for anyone who keeps the bee busy: ~7 min (eager), ~8 min (typical); ~4 min if seeds are left
in the nursery.** A one-at-a-time player gets it at 27–38 min. A returner sees it in their 2nd session, ~5 h later,
after ~4.5 open minutes. **Count 5 puts busy players at ~8–12 min** (option A below).

## Profiles and policies
- **Eager:** reacts in 2 s, taps 1 s, names in 8 s, never leaves. **Typical:** reacts 5–20 s, taps 3–8 s (reads the line),
  names in 15–40 s, steps away 5–20 min whenever the next thing is ≥ 3 min off. **Returner:** a 5-min first look,
  leaves whenever a wait is ≥ 1 min, back every 4–8 h while awake (asleep 23:00–07:00), 5-min sessions, takes G1 offers.
- **Busy:** pair a friend of yours whenever one and a spot are free. **One at a time** (D192's reading): pair only once the
  last seed is planted and raised to flower.
- 30 seeded runs per cell (1 for eager: no randomness in timing). Play-min = minutes with the game open, to the moment the
  player sees the spotted seed; wall = clock time since the first open.

## At today's count (4)
| Profile | Policy | Play-min (p10–p90) | Wall-clock |
|---|---|---|---|
| Eager | busy | 6.9 | 6.9 m |
| Eager | one at a time | 27.0 | 27 m |
| Typical | busy | 7.9 (7.8–8.4) | 7.9 m |
| Typical | one at a time | 12.8 (12.5–14.7) | 38 m |
| Returner | busy | 4.5 (3.8–4.9) | 5.3 h (session 2) |
| Returner | one at a time | 6.1 (5.6–7.6) | 29 h (day 2) |

## Other counts (busy policy; play-min / wall)
| Count | Eager | Typical | Typical, one at a time | Returner |
|---|---|---|---|---|
| 4 | 6.9 | 7.9 / 7.9 m | 13 / 38 m | 4.5 / 5.3 h |
| **5** | **12.0** | **8.3 / 21 m** | 16 / 67 m | 5.0 / 11 h |
| 6 | 22.0 | 12.6 / 40 m | 20 / 96 m | 9.2 / 23 h |
| 7 | 14.1 | 10.2 / 23 m | 23 / 2.2 h | 7.2 / 12 h |
| 8 | 14.8 | 10.8 / 24 m | 27 / 3.2 h | 7.1 / 11 h |

## Surprises
- **The spot's ladder sets the minute, not the count.** Each nursery spot climbs its own ladder (10 s, 30 s, 1, 2, 5, 10,
  15 min). A player who takes every seed at once reuses spot 1, so the 4th pairing waits 2 min there (6.9 m). One who
  leaves seeds in the nursery gets fresh spots at 10 s (~4:00, Devin's play-through). Count 6 is *slower* than 7 for an
  eager player: the 6th lands on spot 1's 10-min step.
- **The first friend's 3-minute raise is most of the wait** (flower ~3:15); after it, three pairings take 1–4 minutes.
- **The returner's spots often come from a G1 offer:** pairing 3 is the offer on their first return, so count 4
  lands in session 2 either way.
- **One-at-a-time is slow at every count:** each later friend takes 10 min to flower. At count 5 that's 42 min (eager)
  and 67 min wall (typical), and raising the count punishes this player most. At 8+ they also run short of 💧 (corn costs
  30 to plant) after ~1.5–2 h.
- The second bed is open from the start (item 8, the staged opening, isn't built). It barely changes the minute.

## Sensitivity (±20%)
Ladder ±20%: count 4 busy stays at 6.2–8.9 min; count 5 eager 10.3–13.7. First-friend raise ±20%: count 4 stays at 6.3–8.7.
At count 4, no ±20% change brings busy players near 10 min. Count 5 lands at about 10 within that range.

## Assumptions (for Desmond / Paige)
- "Lands" = the spotted seed opens in the nursery and the player sees it (the spots line shows there).
- Partners are picked at random among the free ones. Partner choice doesn't change timing. Red is the first pick.
- The reaction, tap and naming times above are guesses, not measured. KC's own play-through is the real check.

## What the model can't tell you
Whether 8 vs 12 minutes *feels* different, whether the moment lands better after the first cross is raised (one at a
time) than mid-flurry, and which policy KC actually plays. Scripted players don't get curious or bored.

## Options for Desmond and Paige (proposals; Paige and KC decide)
- **A. Count 5** (one constant). Busy players get it at ~8–12 min, a typical player ~21 min by the clock with
  step-aways. That's near the 10-min line and Desmond's ~15–20. Cost: one-at-a-time players wait ~40–70 min.
- **B. Keep 4.** It lands at ~7–8 min busy and 27–38 min one at a time. That's under the PM's line, but it's already the
  only count where careful players get it in the first session hour.
- **C. Count 7 or 8.** 10–15 min busy, but 1.5–3 h one at a time, plus a 💧 squeeze. Not recommended.
- **Not a count:** avoid 6 (it lands on a 10-min ladder step for fast players). A timer lever: a first-friend flower of
  3 → 5 min adds ~2 min (eager busy 8.9 m in a run with every raise ×1.67). It still doesn't reach 10 alone, and it
  slows the brief's "~3:00 pride" beat.
- **Simon's lean: A (count 5)** if Paige's 10-minute line is the goal. If KC plays one at a time on the phone, B
  (keep 4) and let his play-through decide.
