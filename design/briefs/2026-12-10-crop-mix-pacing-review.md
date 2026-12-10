# Brief: crop-mix pacing review (D27)

**Date:** 2026-12-10 · **For:** simulator (then game designer for options) · **Status:** Approved by PM (queued, KC can override); runs after play test 1
**Links:** [D27 and D32](../open-questions.md) · [B+ rounds 14–16](../proposals/2026-12-09-plant-friends-bplus.md) · [currency timing sim](../sim/2026-12-09-bplus-currency-timing.md) · [personalities sim](../sim/2026-12-09-bplus-personalities.md) · [pacing rerun](../sim/2026-12-09-pacing-rerun.md)

## Intent
KC (via the pick-up notes): queue the D27 crop-mix pacing review. The game designer asked for it in round 14's pushback: "is the honey crop line too thin, and is that the garden we want?"

## The one question
**Does each crop family (coin, honey, notes) stay a live choice at every stage, or does one crop or family become the solved pick?** Answered per profile (casual / regular / active) at **the first hour** and days 1, 7, 30 and 60.

**Added 2026-12-11 (KC feedback #49, open question #32), run first:** the first hour. KC in play: "3 raddish then jumped to peas util i get to pumpkin then i just do like 3 pumpkins to get a surplus of coins which basically makes everything below it obsolete after like 15 minutes"; lettuce and carrot skipped. Paper check: 🪙 per 💧 radish 4, lettuce 6, carrot 6, peas 9, pumpkin ~12; 🪙 per minute per plot flat at 18–24. Which crops does each profile plant in the first hour, when does each stop, and which number changes give every early crop a role? This is play-test data, the signal this review was waiting for.

**Added 2026-12-10 (T4, first-session choices), run after KC has played the tutorial (D62):** crops don't feel like different jobs after the tutorial because water binds every profile from minute ~4, so coins per 💧 decides every pick. First test: Well L0 refill ×1.25 / ×1.5 / ×2, same profiles. Report: does carrot vs peas vs pumpkin split by profile; does "pumpkins only" stop leading for frequent players; does session 1 still end dry with timers running (D9); does Water 1 still feel worth it. If no rate passes, the fallback is "peas feed the soil" as a D29 Trick, with the rates tried named. See [the proposal's "After the sim" §2](../proposals/2026-12-09-first-session-choices.md).

## Who and why now
- Every player past the hive. D27 wants long crops to become the best use of water over time; that only works if the crop line has no dead or solved picks.
- Three signals point at the crop mix, not at the systems around it:
  - **Notes crops fill 50–73% of a planner's plots** and honey plots earn about a fifth of a notes plot (personalities sim). That's why Sweet is picked 0–8%.
  - **R16 made sunflower 2 🍯** (D32). It now beats lavender on 🍯 per 💧 (2.0 vs 1.5) and on speed (20 s and a 1 min hive vs 2 min and 4 min). Lavender is Bees 1's reward, so this may be a solved pick on the first unlock.
  - Without currency pulls, honey and notes got 0–5% of harvests from month 2 (pacing rerun).
- Not before test 1: KC said of R16, "I'll need to play it to see", and the house rule is find the fun first, then simulate what play raises.

## What success feels like
"Should I plant lavender or sunflowers today?" has a real answer that depends on my check-in, not one right answer. Later, long crops feel like a treat for planning ahead, and the radish never feels wrong.

## Inputs
- R16 as built (D32): Soil 1 / Water 1 take `[1 h]`; sunflower `[2]` 🍯; 📖 and 💛 open on the first Soil or Water level.
- Crop numbers in `src/game/content.ts` (read only) and `tools/progression/data.ts`.
- D27 equal value (4🪙 = 1📖 = 0.8🍯), R15 gift size, R14 V5b personalities.
- **Play test 1 notes:** did KC plant lavender after Bees 1? Which crops did he leave unplanted?
  First answer (2026-12-11, #49): lettuce and carrot skipped; pumpkins from ~15 min on.

## In scope
- Value per 💧, per plot-hour and per check-in for each crop, by profile and stage.
- Plot share by family for a planner and a casual, and the "dead pick" list (crops no profile plants).
- The sunflower vs lavender check, first.
- The simulator proposes number changes only (costs, grow times, yields). The game designer turns them into options; KC decides.

## Out of scope
- Personality numbers (settled in R14), gift size (R15), unlock order (R16).
- New crops or mechanics, and the D29 well and hive (those are the "later" PM leftovers).
- **Nerfs:** D27 says short crops are weakened relatively, never directly. Fixes raise the weak crop.
- Updating the built-game sim for fruits and herbs (#25) unless the question can't be answered without it. Say so before starting if it can't.

## Timing
**Next session, after play test 1.** Pull it forward to before test 1 only if KC wants lavender's role settled first. That would be the sunflower-vs-lavender check alone (a small paper calculation), not the full review.
