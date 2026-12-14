# Does T3 tending (with T1's helper) avoid chores and keep away even with here? (#110)

**Date:** 2026-12-11 · **By:** Simon · **For:** Desmond, Paige, KC · **Follows:** [first-session report](2026-12-11-first-session.md)
**Source:** a model of "Tending that isn't a chore" in the [proposal](../proposals/2026-12-11-first-session-and-care.md)
(T3 + T1's helper, on option B's timeline). It's not the built game.
**Run:** `npm install`, then `npx tsx tools/progression/firstSession.ts` (~25 s; the T3 tables come last).

## Answer
- **No chores for a player who stays:** never more than 1 pest waiting, and the helper gets there within 5–10 s. But
  with a pest on every stage, one lands **every ~35 s** in the first session. That's closer to whack-a-mole than P1
  wants. With one stage in two, it's every ~70 s.
- **Growth: away and here come out even.** By the end of day 1, every profile has the same number of friends grown,
  with or without pests. The slowdown only shows in the first 10 minutes: 3–9% for a player who stays, 11–12% for
  one who steps away.
- **Marks: away and here don't come out even.** Even a player who tends everything gets a mark on almost every
  friend raised while they're away (regular 6 of 6, casual 3 of 3). Marks end up meaning "you were away", not "you let
  it be". Two small rule changes fix that (see the options).

## First session (10 min; Desmond's default: every stage, tend 15 s, 1 helper, 10 / 22 / 36%)
| Case | Player | Pests (gap while here) | Most waiting | Slower than no pests | Grown 5 / 10 min | Marked at 10 min |
|---|---|---|---|---|---|---|
| Every stage | eager / typical | 14 (35 s, shortest 20 s) | 1 | +3 to 9% | 3 / 4 · 2 / 4 | 0 of 3 |
| Every stage | steps away | 13; **2 waiting on return** (max 3), cleared in 41 s (max 2:15) | 4 | +11 to 12% | 2 / 4 | 1 of 3 |
| One stage in two | typical | 7 (72 s) | 1 | +2 to 3% | 3 / 4 | 0 of 3 |
| One stage in two | steps away | 6; 1 waiting (max 2), cleared in 47 s | 2 | +3 to 8% | 2 / 4 | 1 of 3 |
| One stage in three | typical / steps away | 4 (2 min) | 1 | 0 to 4% | 3 / 4 | 0 / 2 of 3 |
| Tend 10 s | typical / steps away | 14 / 13 | 1 / 4 | +3 to 7% / +7 to 10% | 2 / 4 | 0 / 1 of 3 |
| Tend 30 s | typical / steps away | 14 / 13 | 2 / 4 | **+10 to 16% / +13 to 23%** | 2 / 4 | 0 / **3 of 3** |
| Let them all be | typical, 10 / 22 / 36% vs 10 / 25 / 45% | 13 | 6 | +33 to 35% vs +44 to 47% | 2 / 4 | 3 of 3 |
- A 30 s tend nearly fills a whole early stage: tending barely helps, and the player who steps away gets every friend marked.
- 10 / 22 / 36% vs 10 / 25 / 45% makes no difference to anyone who tends, because they rarely have 2 pests on at once.
  It only matters for a player who lets everything be.

## Day 1 (16 h awake; first session, then check-ins: hourly for 5 min, 5 a day for 10 min, or 2 a day for 10 min)
| Case (tends everything) | Player | Grown by night (no pests) | Pests landed / tended | Marked (raised after 10 min) | Waiting per return |
|---|---|---|---|---|---|
| Desmond's default | hourly | 12 (12) | 38 / 26 | 6 of 9 | 2 (max 3) |
| Desmond's default | 5 a day | 9 (9) | 27 / 13 | **6 of 6** | 3 |
| Desmond's default | 2 a day | 6 (6) | 21 / 13 | **3 of 3** | 3 |
| One stage in two | hourly / 5 a day / 2 a day | 12 / 9 / 6 | 19 / 13 / 10 | 4 of 9 / 5 of 6 / 2 of 3 | 1–2 |
| **Stage-bound + mark if seen, one in two** | hourly / 5 a day / 2 a day | 12 / 9 / 6 | 19 / 13 / 10 | **1 of 9 / 1 of 6 / 0 of 3** | 1 |
| … same, but **lets them be** | hourly / 5 a day / 2 a day | 12 / 9 / 6 | 19 / 13 / 10 | 7 of 9 / 3 of 6 / 2 of 3 | 1 |
- **The slowdown doesn't change day 1:** the bee's flights and the check-ins set the pace, not growing up.
- **Why marks follow absence:** pests land early in stages that run their course while you're away. On return, the
  friend is waiting only for a name. Naming them blooms them at once, so the pests still on become marks. Tending first doesn't
  save them: with up to 3 pests waiting and one helper, the other two still become marks. That makes the return a small trap.
- **The helper:** "a tenth of the stage" lasts 5–18 min later in the day. For the hourly player the helper is still
  working when the 5-min visit ends (1 return in 5). It keeps working while they're gone, which isn't a chore. A 2nd
  helper at the first spots only shortens the hourly player's longest wait (50 min to 8 min), and changes nothing else.
- With every rule above, a return brings at most 3 pests, and the player's taps take about 20 s. The helper may take longer.

## Assumptions
- S9: on day 1, friends from the 5th on take 3:35 × 1.6 per friend (capped at 3 h), and flights climb to 4 h. One bee all day.
- S10: a pest lands at min(10 s, a quarter of the stage). "One in two" means every second stage the garden reaches.
- The helper picks the oldest pest. The player names before tending unless the row says otherwise. A pest the helper
  is working on at the bloom counts as tended. "Seen" means the game was open at some point while the pest was there.
- I couldn't model whether triage feels like a choice or a to-do list, or whether players want the weathered look.

## Options for Desmond (proposals; Desmond and KC decide)
1. **One stage in two** (one pest every ~70 s in the first session, 10–20 a day). One in three (~2 min) is calmer
   still but leaves little care in the first 5 min.
2. **Tend time 10–15 s early, then a tenth of the stage.** Not 30 s.
3. **One helper.** Hold the second; it only helps the hourly player.
4. **Keep 10 / 22 / 36%.** 10 / 25 / 45% only changes things for a player who lets everything be (+45% vs +34%).
5. **Two rule changes so marks show choice, not absence:** (a) a pest leaves when its stage ends, not at the bloom,
   so a return only ever has the current stage's pest; (b) only a pest you saw and left leaves a mark. Together,
   tenders keep 0–1 marks a day and let-be players get most friends marked. Here and away end up within 1–2%.
