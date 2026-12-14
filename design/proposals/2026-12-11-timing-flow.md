# Timing and flow under one place (Desireé's half of the timing pass)

Desireé, 2026-12-11. **Balance question:** numbers first (KISS); rule changes only as tested fallbacks.

**Inputs:** Simon's [timing and flow report](../sim/2026-12-11-timing-flow.md) (`tools/flow.ts`), the
[one-place brief](../briefs/2026-12-11-one-place.md) (D225: the cradle row, leaves on their own, no beds),
[one-place sketch](2026-12-11-one-place.md), D220 (bees), D221–D224 (the pod; D222 plain hides patterns, so Simon's
closing D2 question is moot), [batch C goals draft](2026-12-11-batch-c-goals.md) (G1 "plan, leave, look forward",
G2 "each phase has its own feel"; **KC's rhythm answer, Q1, is still open**). Numbers: `MEADOW_START`, `FIRST_FRIEND`
in `content.ts` (#96 placeholders).

## Re-reading Simon's findings under D225
Simon ran the built game: 2 beds, a tray, a Leaves tap. D225 removes the beds, so three of his findings change:

1. **"Beds 2 → 3" stops being a lever; it's already past that.** With no beds, nothing waits for a free plot: every
   picked seed starts growing the moment it's picked. The returner's bed bottleneck (beds full for ~24 of 30
   bed-hours, the stowaway waiting a return in the tray) goes away. **The stowaway surprise is moot.**
2. **The row's ~100 cells were mostly a bed backlog** (seeds queued in the nursery and tray behind 2 beds). Under D225
   the row holds only *pods not yet opened* plus *seedlings still growing*, so I expect it to settle near **bees ×
   about 2** (each bee's latest pod, plus the seedling from its previous one): ~4–10 cells. **That's my reasoning, not a
   test.** Simon reruns it first (below).
3. **But the beds were also quietly capping the Meadow.** Simon's "all seeds" column is now the real one: typical
   wander ~70 friends by the end of day 1, ~190 by day 3; typical chase ~113 by day 7, ~107 of them near-twins. With
   the beds gone, **raise time no longer limits how many friends arrive** (raises run side by side). Only bees and the
   pairing ladder do.

So the timers now split cleanly into two jobs:
- **Depth (how fast a family line advances):** the raise (sprout + flower). It's serial: each generation waits for
  one. This is the returner's lever: a raise that fits in one visit halves their path (Simon's flower 10 → 3 min).
- **Breadth (how many friends arrive):** bees × the pairing ladder. This is the crowding lever (#102) and the row's
  length.

## Goals (Paige confirms; KC's rhythm answer can change 3 and 4)
1. **The row stays glanceable:** ≤ ~10 cells mid game (Arthur's glance limit, the brief's stop-and-tell line).
2. **Every profile meets a spotted friend on day 1.** The returner today needs ~23 h; with beds gone and a short
   early raise it should be the same day.
3. **The next pattern after spots** (stripes, under the pod and D222's carriers): eager within the first sitting or
   two, typical on day 1, returner by day 2. *Depends on KC Q1*: under "plan, leave" one generation per visit is the
   design, not a flaw, from mid game on.
4. **The wait reads as anticipation, not a dead wait.** Under G1 that means each visit ends with "come back at X"
   (the row's summary line, already in the brief), not shorter timers. Under an "active" answer it means shorter
   mid-game timers. **KC fork (Q1), so I don't set an idle-time target here.**
5. **The Meadow grows by what you choose to raise**, not by how often you tap, so near-twins pile up slower (#102
   stays KC's; nothing here lets a friend leave).

**Non-goals:** the look of the row (D215); whether friends can leave (#101, #102, KC); variety of looks (16 colour
names and 2 patterns make near-twins inevitable; that's content: new kinds per D217's amendment, more patterns).

## Options

### A. Numbers only: a raise ladder on the existing first/later split (recommended first)
- **Identity:** a new friend grows fast while you're learning and slower as your family grows.
- **How it plays:** `FIRST_FRIEND.raise` already has two steps (first friend: flower at 3 min; later: 10 min). Make it
  a short list by the number of friends you've raised, like the pairing ladder. Numbers only, no new rule.
  Leaves are passive now (D225), so only the flower time matters (it counts from planting).
- **What the player feels:** early on, "I can watch them grow up right now"; later, "they'll be in bloom when I come
  back", which is anticipation.
- **Phase:** early is dense and watchable; mid moves to plan and leave by design (G2), not by accident.
- **Pros:** one existing constant becomes a list. It hits goal 2 for returners (a raise fits in a visit early on) and
  removes the eager's longest dead wait in the first hour.
- **Cons:** it doesn't touch breadth, so it does nothing for crowding or row length. The ladder's top is a rhythm
  call (KC).
- **Resembles:** every timer game's rising build times (OGame's). The difference is that it's per *friend* (the tenth
  child takes longer to grow up than the first), never bought down, and it never grows past a day.
- **Size:** small.

### B. The pod can raise none (a small choice, Paige's call)
- **Identity:** you raise the seeds you want. A pod with nothing you want can drift off whole.
- **How it plays:** the pod's card (D221) gets one more answer beside the four seeds: "Let them all drift"
  `[PLACEHOLDER: words]`, with D223's light drift line. An all-same pod still opens to its sprout but offers the same.
  It costs no extra tap for anyone who raises.
- **What the player feels:** "my Meadow is who I chose", and no guilt (D223: unraised seeds were never anyone).
- **Phase:** mid and late, once looks repeat. Replayability: the Meadow becomes a curated family, not a pile.
- **Pros:** cuts breadth at its source by player choice (goal 5) and shortens the row. It extends D223 item 3 instead
  of adding a system. It doesn't pre-decide #102 (no friend leaves).
- **Cons:** a player could feel nudged to "throw away" seeds. The words must keep it light. It doesn't help players
  who raise everything (they're choosing that).
- **Resembles:** releasing in Pokémon. Ours differs: it happens *before* anyone exists (no name, no voice), so nothing
  is lost.
- **Size:** small (one button and a drift path).

### C. The bee waits with their seed (bold fallback, only if A and B fail in the sim)
- **Identity:** each bee cares for one seed until it blooms; the number of bees *is* the row.
- **How it plays:** breaks the assumption that pairing and raising are separate. A bee stays with their pod and then
  the seedling until the bloom tap, and only then flies again. The row can never be longer than your bees. The pairing
  ladder plus the raise ladder become one bee's round trip.
- **What the player feels:** each bee has a little charge of their own; the row reads as bees tending cradles, not a
  queue.
- **Phase:** all. It slows breadth hard in mid game (good for crowding, maybe too slow for eager players).
- **Pros:** caps the row and the Meadow's growth by construction; visible state, no math.
- **Cons:** a rule change (it reverses D220's "a wrapped seed doesn't hold a bee"). It couples the two ladders, so tuning
  one moves the other. Bees are KC's pace (#100: "KC picks if the pace or the limit changes"), so **KC fork**.
- **Size:** medium.
- I'm keeping a second fallback out of the options: "a raise must bloom before another starts". It's the bed limit
  back under a new name, and it brings back the stowaway waiting.

## Numbers for Simon to try (in this order; the rerun first)
**Run 0, D225 as briefed (no beds, leaves on their own, today's timers, pod + D222).** Report: row median and peak,
days 2–7; friends and near-twins at days 1, 3, 7; days to spotted and to stripes per profile. Add one policy, **choosy**
(raises only seeds whose shown look isn't in the Meadow yet), to price option B.
- If the row stays ≤ ~10 and nothing else is off: no row cap is needed. Bees are the cap, as D225 assumed.

**Run 1, the raise ladder (option A), flower time by friends raised so far:**
| Variant | Flower times (1st, 2nd, …; last repeats) | Tests |
|---|---|---|
| A-flat | 5 m | Simon's B, for comparison |
| A-early | 3, 3, 3, 3, 5, 10 m | early fits a returner's visit; mid unchanged |
| A-rhythm | 3, 3, 3, 5, 10, 20, 40, 60 m | "plan, leave" shape. **Only matters if KC confirms G1** |
Sprout stays 10 s; the first-friend 3-min flower is the ladder's first step (no separate constant).

**Run 2, breadth (only if run 0's row or Meadow is too big):** bees `after: [3, 10]` vs `[5, 15]`. Pairing ladder top
15 m vs 30 m vs 60 m. The ladder top is also a rhythm call, so report it, don't pick it.

**Run 3, option C** only if runs 0–2 leave the row past ~10 cells for typical players.

## Note: the "something new" reading in Devin's pod build (7867e07)
**As built:** the step fires when all four cells *wear* the same pattern, so spotted × striped (every cell spots +
stripes, all showing stripes) gives 3 striped (carrying spots) + 1 rings. **Yes, that's intended,** and it's the right
reading:
- D223 item 1 says "a pod whose four seeds would all **wear** the same pattern". The rule is about what the player
  sees on the pod card, not about copies. That keeps it a visible-state rule (KC's taste: no math). The player's rule
  of thumb stays "when all four would look alike, one is something new".
- The genotype reading ("all four cells hold identical copies") would hide when the step fires behind carriers. That's
  the lookup-table feel D218 item 3 guards against.
- Plain never triggers it (D209; plain hides, so mixed pods with plain rarely look alike anyway). Spots/plain ×
  stripes/stripes shows 2 plain + 2 stripes, so no step, as expected.

**One pacing effect for Simon's run 0:** rings no longer need two striped friends. One striped friend × any
pure-spotted friend reaches rings, about one generation sooner than stripes × stripes. I think that's fine (crossing
two different patterns *should* feel like it leads somewhere), but count it in the days to the third pattern.

**Still open: can a pod raise none?** D221 doesn't say. Option B above is my answer (yes, a light "let them all drift";
Paige's call, extends D223 item 3). It matters for near-twins: Simon's run 0 prices it with the choosy policy. Until
then, the build forces a pick from every pod, so every pairing adds a friend.

## Who decides
- **Paige:** run order and scope; option A's low end (A-early; it extends the existing first/later split); option B
  (extends D223 item 3).
- **KC (via batch C Q1, rhythm):** the raise ladder's top (A-rhythm vs staying at 10 m), the pairing ladder's top,
  whether eager idle while the game is open is a problem at all. Goals 3–4 bend with his answer.
- **KC:** option C, if it's ever needed (bees' pace, #100). #102 stays his; B doesn't pre-decide it.

## Recommendation
**Run 0 first.** I expect D225 alone to fix the row and the returner's bed problem. Then **A-early + B**:
- A-early makes every profile meet spots on day 1 and keeps the first hour watchable.
- B gives breadth a choice-shaped brake that doesn't need KC's rhythm answer.

Hold A-rhythm and the pairing ladder's top until KC answers Q1. C stays a tested-only fallback.

**Pushback:** Simon's lean ("beds 2 → 3 plus flower 5 min") was right for the built game, but D225 makes beds moot and
moves the problem from *too slow for returners* to *too many friends for everyone*. The near-twin number is the one
to watch, and timers can't fix it: they're about rhythm. Only choice (B), pace (bees and the pairing ladder) or
variety (new kinds) can.

## Discussion
(For KC's and Paige's pushback, and replies.)

## Decision
**2026-12-11, Paige (PM decisions, KC can override):** run order **D226** (run 0 first with the choosy policy; run 1
A-flat vs A-early; A-rhythm and the pairing ladder top wait on KC's rhythm answer; runs 2–3 only if needed). **A-early
→ D227** (3, 3, 3, 3, 5, 10 min; built with D225; run 1 tunes it). **B → D228** ("let them all drift"; built with
D225). The "something new" reading by what all four wear is confirmed in D228. C stays a tested-only fallback (KC
fork if ever needed). See [open-questions.md](../open-questions.md).
