# Goals and the gradual ramp (#90, D175 item 1)

**Date:** 2026-12-10 · **By:** Desmond (game designer) · **For:** Paige (turns this into the one #88 / #90 question),
then KC with the rebuild
**Status:** Part 1 (goals) with three targets restated after [Simon's ramp run](../sim/2026-12-10-ramp.md) (§1.7).
Part 2 is now a full option set scored against Part 1, plus how each sits with #88. Nothing decided.
**Links:** [brief](../briefs/2026-12-10-goals-and-ramp.md) · [ramp sim](../sim/2026-12-10-ramp.md) ·
[playtest phase 4, second batch](../playtest-2026-12-10.md) ·
[#88, #90, D138, D174, D175 in open questions](../open-questions.md) · [story progression (#88)](2026-12-10-story-progression.md) ·
[dry well (D174), its T1–T9](2026-12-10-dry-well.md) · [intended path](2026-12-10-intended-path.md)

## The question
What is the player's next goal, who tells them, and how do the waits grow? KC, later in the phase 4 save:
- "It feels like I'm stuck just doing the same thing over and over waiting for more water and no new goals have been set
  up or described to me."
- "Maybe need an 'objective' list so users know what to do and how to do it (or leave the how out if we want it to be a
  discovery moment)."
- "Need to find a line between master gardener coming to help and explain to you versus allowing player agency and
  discovery."
- "1s, 5s, 30s, 1m, 2m, 5m, 'realization moment comes naturally, 'oh I get this game I have to wait longer and longer.
  Ill walk away cuz x minutes is too much and ill come back' where x is variable by player type/personality/preference
  ... Our game feels like 'do a bunch of stuff, then you're done for a while'. Its not gradual feeling."

## KC's direction
- **Goals before solutions** (KC's rule from #89). This file is Part 1 (goals and targets); Part 2 only sketches how
  the two #88 paths would meet them.
- KISS (2026-12-09): where a target misses on today's build, the first fix is numbers.
- The brief's success line: *"I always know my next goal, even if I don't know how to reach it yet. Each wait is a
  little longer than the last, and I leave when I decide to, knowing what I'm coming back for."*

---

# Part 1: Goals

## 1.1 What KC hit, in two parts
KC's note mixes two problems that need separate targets, because they have different fixes:
1. **The ramp (a pacing problem).** The waits jump instead of climbing. My reading of today's build, for Simon to
   confirm: the tutorial's waits climb nicely (radish 10 s, carrot 45 s, plots 10 s / 1 m / 3 m, pumpkin 5 m), then the
   sunflower (20 s), then the Hive (10 m) covers minutes 8–18. After that the shortest thing worth staying for jumps from
   ~2 minutes (peas) to the **next 15-minute water batch**, and the next longer things are an hour (onion, Soil 1,
   Water 1). The ladder goes 2 m → 15 m → 60 m with nothing between. That's "do a bunch of stuff, then you're done".
   Note that the shop *has* the middle rungs (pumpkin 5 m, strawberry 15 m); what's missing is the water to start them
   while the player is still there. So I expect most of the fix to be numbers (water early, #82), not a new system.
2. **No goals (a direction problem).** After the gardener's gift nothing names what's next. Things *are* next (Soil 1,
   Water 1, the Meadow), but they aren't visible as goals, and one (Let it stay) is invisible until a research it
   doesn't mention lands (j1 fixes that line). With no named goal, the player repeats the last loop they learned (peas),
   and repetition without a goal reads as grind even when the player isn't idle.

These compound: a cliff in the waits is bearable if you know what you're working toward, and a missing goal is
bearable if something new keeps arriving. KC had both at once.

## 1.2 The ramp: the target shape
### The two ladders
Every moment in a session has two waits that matter. The ramp is about both:
- **The stay rung:** the shortest wait until the player can do something meaningful again (plant, harvest, start a
  build or study, send a flower, reach something new). This is the wait that decides whether you stay.
- **The promise rung:** the longest timer running. This is what you'd come back for.

**Gradual** means the stay rung climbs in small steps, and the promise rung climbs ahead of it. The player walks away
at the moment the stay rung passes *their own* x. That's the realization KC described: "I have to wait longer and
longer; this one is too long for me; I'll come back."

**The key idea:** a gradual ladder lets each player choose their x. A cliff chooses it for them. Today, a player whose x
is 2 minutes and one whose x is 10 minutes both leave at about minute 18–20, because the stay rung leaps from 2 to 15
minutes there. With a smooth ladder they'd leave at different times, each by their own choice.

### Session 1 (one sitting, every player type)
Everyone plays the same first session; player types differ by x, their patience for a wait while present.

| Session minute | Stay rung (shortest meaningful wait) | Promise rung (longest timer) | Feel |
|---|---|---|---|
| 0–3 | seconds (≤ 30 s) | ≤ 1 m | "I'm learning: tap, grow, sell." |
| 3–10 | 30 s – 2 m | 3–5 m | "Things take a little while." |
| 10–20 | 1–5 m | 10–20 m | "I can set something going and do something else." |
| 20–40 | 3–10 m | 30–60 m | "This is getting longer... I could leave." |
| 40–60+ | 10–20 m | ≥ 1 h | "I'll come back for it." The game ends it (D9) if the player hasn't. |

**Step size:** each stay rung is at most about **3× the one before** (KC's own list goes ×5, ×6, ×2, ×2, ×2.5). No jump
from under 2 minutes straight to over 10.

### Who leaves when (session 1)
KC: "x is variable by player type/personality/preference." These are design targets for a smooth ladder, not
predictions:

| Player (their x) | Who that is | Natural walk-away | What they leave on |
|---|---|---|---|
| x ≈ 1 m | casual (2 visits a day), a phone-in-the-queue player | ~10–15 min | the Hive build, a 5–15 m crop |
| x ≈ 2–5 m | regular (4–5 a day) | ~20–35 min | a 30–60 m crop or study |
| x ≈ 10 m | active (hourly) | ~35–50 min | ≥ 1 h crop, an Almanac study |
| x ≥ 20 m | racer, the first-day binger | ~60–90 min, when water ends it (D9) | ≥ 1 h timers, several |

**The walk-away moment should arrive as a choice, not a wall.** For x up to ~10 minutes, at the moment they leave
there's still something they *could* stay for; they leave because waiting isn't worth it to them. Only the racer is
stopped by the game, and that's D9 / D15 doing their job: they leave out of water, with long timers running (T4).

### Return visits, day 1 to day 3
The ladder isn't relearned each visit; it's compressed:
- **The opening (1–3 min):** collect, replant, send flowers, read what happened. Short gaps are fine here; it's the
  reward for coming back.
- **The climb (fast):** the stay rung reaches the player's x within a few minutes.
- **The send-off:** something long enough to **cover the time until they'd naturally come back**, so the promise
  lines up with their life: active ~1 h, regular ~3–5 h, casual ~8–12 h, overnight 8–12 h, once a day ~24 h. (This is
  T9's "fit" target, widened beyond 1 hour.)

### The promise ladder over days
The longest promise the player can afford should climb across the first days roughly like this: session 1 ~1 h →
later day-1 visits 1–4 h → the first night 8–12 h → days 2–3 6–12 h, plus a friend's multi-day clock (Grown 56 h,
the Meadow 7 d) → week 2 and on, days. **No rung missing:** at each stage there should be something affordable at
roughly the length of the player's next absence, and never only things much shorter (hovering) or much longer
(a promise too far to feel).

## 1.3 New goals: how often, and how far ahead
### Words used here
- A **goal** is something named that the player is aiming at: a place, a plant, a friend, a building, a level. **Never
  a quota** ("harvest 10 carrots"), never timed, never daily. Quotas turn the garden into a chore list, and daily goals
  are streaks in disguise (banned: FOMO, lost streaks).
- A **new thing** is a first: a new plant, building, verb, place, level, or story beat (D138's "kinds" and "counts";
  the first of each count counts, the fifth plot doesn't).

### Cadence
- **Always at least one named goal.** Zero time with no next goal visible, from the end of the tutorial on. When a
  goal is reached, the next one is visible *at that moment*.
- **New things reached:**
  - session 1: one every **5–10 minutes of play**;
  - later day-1 visits: **1–2 per regular visit**;
  - days 2–7: **at least 1 per day** for a regular player, about one a visit for active;
  - week 2 and on: every **1–3 days**, on the friends' clock (D138's kinds calendar), with counts between.
- **Not too many.** After session 1, **no more than 3 new kinds in one visit** (the density review's day 1 had ~22
  new things; D171 and D175 are pulling that down, and this target shouldn't push it back up).

### How far ahead the player sees: three horizons
| Horizon | How many visible | Reachable | Shown how | Example today |
|---|---|---|---|---|
| **Now** | 1–2 | this visit or the next | named, with what it needs (the condition, not a recipe) | "Build the Hive" (90 🪙), "Learn Water 1" |
| **Next** | 1 | within about a day | named, need shown loosely | "Let a plant stay" (opens with Soil 1 or Water 1) |
| **Someday** | 1 | days to weeks | shown, not explained: a place or a shape | the Meadow over the fence; a friend's Grown |

- **Two Now goals where possible, so there's a choice** (KC's "choices over passive"; no solved pick): the Hive or
  more plots; Soil 1 or Water 1.
- **Never a long list.** Five things at once is a to-do list; one Now, one Next, one Someday is a direction. The
  Someday goal is the anticipation hook ("what is that?"); the Now goal is the "what do I do" answer KC lacked.

## 1.4 The gardener vs discovery line
**The line: the gardener names the *what* and the *why*; the garden shows the *how*; the player finds the *wow*.**

| Who | Gives | Examples |
|---|---|---|
| **The gardener** (words) | the first time of each core verb (the tutorial, unchanged); a goal the player *couldn't infer from the screen* | "Some plants want to stay with you." (the Meadow route KC couldn't find) |
| **The garden** (visible state, no words) | how to get there: lock lines with conditions (D140's pattern), costs on things, a timer on a plant | "Opens with 🌱 Soil 1 or 💧 Water 1" on the locked choice |
| **Discovery** (left for the player) | what a friend gives, a personality, a cousin seed, a hybrid's look, the best order and crop mix, what works for *their* schedule | Pip's first gift; which plant to keep; onion vs strawberries |

**The test for any piece of information:** *if the player can't learn from the screen what the goal is, the gardener
names it. If the screen shows how to reach it, nobody explains. If it's a surprise worth having, nobody even hints.*

**The gardener fades as agency grows:**
- **Session 1:** tells (the tutorial: what and how).
- **Day 1 after the tutorial:** names (what and why; the how is on screen).
- **Day 2 on:** speaks only at act boundaries (a new place, a new kind of play), and otherwise only when asked.
  At most one unprompted line a visit, and never a reminder or a nudge to come back (no nagging).

**Why this line:** KC's two failures sit on opposite sides of it. The Meadow route was a *what* the screen couldn't
show, so silence there felt like being lost, not like discovery. But naming *how* (plant 3 pumpkins, learn Soil 1)
would turn every goal into an errand and spend the surprises the heart depends on (a friend's gift should be a gift,
not a checkbox). Discovery is only fun when you know where you're going and can't see the road yet.

## 1.5 Measurable targets (for Simon)
Measured on **today's build with D174's option E** (gift 16 💧, start 30, the pick), over the **first two hours** of
session 1, the rest of **day 1**, and **days 2–3**, per profile (active hourly, regular 4–5 a day, casual 2 a day;
once a day where cheap). Simon's T1–T9 definitions carry over (dry, dry and idle, natural end).

**Definitions.**
- **Meaningful action:** starts a timer or reaches a new thing (plant, harvest, start a build or study, send a flower,
  keep a friend, any first). Repeating a harvest and replant is meaningful for R1–R3 but **not** for G2's "new".
- **Stay rung at minute t:** while present, the time from t until the next meaningful action is possible.
- **Patience-x player:** a session-1 bot that leaves the first time the stay rung exceeds x (x = 1, 2, 5, 10, 20 min),
  under each crop policy.

| # | Target | Threshold | Why |
|---|---|---|---|
| **R1** | **No cliff in the ladder** | session 1: each gap between meaningful actions ≤ **3×** the median of the previous three; **no step from < 2 min to > 10 min** | KC's ladder steps are ×2 to ×6; one 2 m → 15 m leap is the "done for a while" feel. Report the gap sequence per profile as a list, so KC can read it against "1s, 5s, 30s, 1m, 2m, 5m". |
| **R2** | **The ladder's shape** | median stay rung by session minute: 0–3 ≤ 30 s · 3–10 ≤ 2 m · 10–20 ≤ 5 m · 20–40 ≤ 10 m. Promise rung ≥ 10 m by minute 15 and ≥ 30 m by minute 30 | §1.2's table. |
| **R3** | **Walk-away spread** (the headline) | patience-x players leave at **distinct** times, in order, each ≥ **5 min** after the last: x 1 → ~10–15 m, 2 → ~15–25, 5 → ~25–40, 10 → ~35–50, 20 → ~60–90 (D9's end) | A cliff shows as several x values leaving at the same minute. My guess for today: x = 2, 5 and 10 all leave at ~18–20 min. |
| **R4** | **They leave on a promise** | at each patience-x walk-away, the longest timer ≥ **20 min** (T4) **and** ≥ 2 × x | Leaving beats waiting. |
| **R5** | **The leave is a choice** (x ≤ 10) | at walk-away, a meaningful action was possible within 2 × x for **most** policy pairs | "I leave when I decide to", not at a wall. The racer (x 20) is exempt: water should end their session (D9, T5). |
| **R6** | **The send-off fits the away time** | at the end of each visit on days 1–3, an affordable timer of **0.5×–2×** the time until that profile's next visit exists, for ≥ **80%** of visits | T9 widened past 1 h; covers the night (8–12 h). Report misses as water-short or coin-short, as in D174. |
| **G1** | **Always a next goal** | from the tutorial's end: minutes present with **no next new thing whose condition is visible on screen** = **0** | Today there's no goal UI, so this is a **static audit** Simon can do once: for every new thing in the first 3 days, is what opens it shown before it opens (a lock line, a cost, a visible timer)? List the ones that aren't (I expect Let it stay before j1, the Almanac before the Hive, going to seed before Soil 2). |
| **G2** | **Time to the next new thing** | session 1: ≤ **10 min of play** between firsts · day 1 later visits: ≥ 1 first in **≥ 80%** of regular visits · days 2–3: ≥ 1 first a day for every profile | KC's "same thing over and over". |
| **G3** | **Not too many at once** | after session 1, ≤ **3 new kinds** in any one visit | Keeps D171 / D175's density gains. |
| **D1** | **Dead stretches** (report) | the longest **repeat stretch** while present (meaningful actions, but no first, no goal reached) per profile, in session 1 and per later visit; flag any > **10 min** in session 1 or > **half a visit** later. Plus T1 / T3's dry and idle, as built | KC's peas stretch, measured. The stay-and-tap policy is reported, not targeted (D174 §1.7). |

**What I'd like in the report:** one chart per profile of the stay rung and the promise rung over the first two hours
(today with E), the R3 walk-away table, and the G1 audit list. **If R1–R3 fail, I'd like Simon to try numbers only
before anyone proposes a mechanic** (KISS): the early batch (size and interval, #82's territory), the onion's water,
and the price of the 5 m and 15 m rungs.

## 1.6 Non-goals
**Stays:**
- **Water still ends the session** (D9, D15) and comes in batches (D27). A smooth ladder means the end arrives gradually,
  not never.
- **The tutorial** (D62) and D174's E.
- **No punishment for leaving or staying away.** No timer that's worse for being late, no streaks, no daily goals.
- **No nagging.** The gardener never calls you back; web push stays out (brief).

**Not fixing here:**
- **The form of the goals** (a list, a gardener's line, a friend's gift, a sign on the fence): that's Part 2 and KC's
  #88 call, then Arthur's.
- **Keeping the stay-and-tap player busy forever.** A player who only taps quick crops runs dry; that's D19 working, as
  long as a long choice fit (T9, R6).
- **New content** (brief), **the Well's later ladder** (#82: Well levels, Water 3–5; Part 2 touches only the first
  day's water rhythm, at the coordinator's request), **moving Bees knobs and batches onto buildings** (#82 / #88),
  **neighbours**.
- **The end game's ramp** (months). The targets stop at day 3 for the sim; §1.2's day ladder is direction only.

---

## 1.7 What Simon found, and the targets restated
[Simon's run](../sim/2026-12-10-ramp.md) on today's build with E (gift 16, start 30, the pick):
- **The ladder climbs to about minute 17, then goes flat.** From then until Water 1 it repeats one loop: peas when the
  batch lands, harvest 2 minutes later, wait 13. That's KC's "same thing over and over", measured.
- **R3 passes 0 of 8 policy pairs**, and **none of 16 number-only levers fixes it** (bigger, smaller, faster, slower
  batches; the onion's water; the gift; a 5–15 m crop at one batch). The cause is the **fixed interval**: it allows only
  one cliff. Anyone less patient than 15 minutes leaves at the first dry moment; anyone more patient never leaves.
  **My guess was half right:** water after minute 17 is the cause, but it's the rhythm, not the amount. More water
  flattens the ladder instead of stretching it.
- **D9 isn't working in session 1:** the racer (x 20) never runs dry in 6 of 8 pairs, because every 15-minute batch
  buys a pea.
- **Session 1 has a 42-minute stretch with nothing new** (median; worst 1.2 h), partly water, partly coins (the 90 🪙
  Hive leaves Hive-first players broke).
- **R6 fails everywhere,** with two gaps no batch can fill: no crop between 1.4 h and 5.6 h before Soil 1, and nothing
  between 12 and 48 h on days 1–3.
- **G1:** three things open without their condition on screen: 📖 notes, 💛 Let it stay, and the Meadow's route (j1
  covers the last).

KISS is satisfied for R3: the numbers were tried by the simulator, they failed for a stated reason (one fixed interval
gives one cliff), and the fallback rule change is the smallest one that touches only the interval (option B below).

**The targets, restated (and why each change is a correction, not a goalpost move):**
- **R1, restated:** count only **idle waits** (nothing the player can do), and compare each one with **the longest idle
  wait so far**. A cliff is a new longest wait more than 3× the previous longest, counted from the gift. A 2-minute
  pea harvest before a 13-minute wait isn't a step down and back up; the player feels the 13. (Simon's suggestion.)
- **R2, restated:** drop the 0–3 and 3–10 minute bands. The tutorial (D62) fails them by design (the 5-minute pumpkin)
  and isn't being reopened. Bands from the gift: 10–20 m ≤ 5 m · 20–40 m ≤ 10 m · **new: 40–60 m, 10–20 m** (still
  climbing, not stuck at one batch). The promise targets stay.
- **R3 stays the headline, with two clarifications:**
  - **x 1 and x 2 may leave together at the gift.** Both are "done after the tutorial" players, and the gift's onion
    (a 1-hour promise) is the right send-off for both. x 2, 5, 10 and 20 must be distinct and in order, about 5 minutes
    apart (±1 min: the drop schedule is a placeholder, so 4.8 vs 5 isn't a real difference).
  - **New R3b: water ends the racer's first session within ~60–90 minutes** (D9, D15).
  - Today still fails the restated R3 (5 and 10 merge at 17 m; the racer never leaves), so this doesn't flatter the
    build.
- **R4–R6, G1–G3, D1 stay as written.** R6's content gaps are flagged for Paige: **numbers first** means opening
  existing plants earlier (corn's 2 h on coins rather than Soil 1; garlic 12 h or the giant pumpkin 24 h with a coin
  price on day 1), not new content. Simon should test those unlock moves before anyone asks for a new crop.
- **G1's notes gap is a one-line fix that doesn't wait for #88:** Soil 1 and Water 1's lines name 📖 notes (and through
  them, Let it stay), using j1's pattern. If KC picks story B, only the words change.

---

# Part 2: Options for the ramp and new goals (scored against Part 1)

Each option has two halves: **the ramp** (how waits grow in session 1) and **the goals** (how Now / Next / Someday are
shown). The halves can be swapped between options; each option pairs them the way I think they fit best. All four
keep D9, D15, D19, D27, the tutorial (D62) and E.

## Option A: today's systems, tuned, plus a short goal list (the numbers-only path)
- **Identity:** keep the 15-minute batch, tune what's around it, and add a three-line list of goals.
- **How it plays:**
  - *Ramp:* Simon's best number combo: the gift 16 → 20 💧, a 15-minute tomato from the start at 5 💧 / 55 🪙 (kept
    below the onion per 💧, so E's onion still wins), batches +8 every 15 m. Plus R6's unlock moves.
  - *Goals:* a small list, opened from the top bar: one or two Now, one Next, one Someday, never quotas, never timed
    (§1.3). Plus the G1 line fix.
- **Scored:** R3 ✗ (best pair 8 / 8 / 17 / 45 / ∞; 4 exits in 2 of 8 pairs). R3b ✗ (the racer never leaves). The
  15-minute peas loop stays, so D1 ✗. G1 ✓ (the list). G2: shows the next thing but doesn't add firsts.
- **What the player feels:** "I know what I'm aiming for." Then the hour still goes flat.
- **Phase:** early. **Replayability:** nothing new.
- **Pros:** smallest; no rule changes; the list is the fastest answer to "no goals have been described to me".
- **Cons:** it doesn't fix the ramp, the half of KC's note about how the game *feels*. A list is the quest-log shape
  and drifts toward to-dos (the 📖 notes route did once). D175 already declined building a list before #88.
- **Size:** small (numbers) + medium (the list).
- **Resembles:** Hay Day's task board, Stardew's journal. **Different:** the three-horizon cap and no quotas. Honestly
  thin.

## Option B: "The new well settles", plus goals shown on the garden (recommended)
- **Identity:** a new well gives small draws often while it's young, then settles into its steady rhythm; your goals
  are marked on the garden itself, not in a list.
- **How it plays:**
  - *Ramp:* from the gift on, the Well's first day runs on a **schedule whose gaps grow** instead of one fixed
    interval. Simon's reference: +5 💧 at 9, 11, 14, 18, 24, 32, 44, 60 and 80 minutes, then the steady rhythm.
    Batches stay batches (no trickle). They're counted from the garden's start, as today, so a player who leaves at
    minute 9 finds all of them waiting (no loss for leaving). It's D27's "bigger and rarer" curve, started at minute 1
    instead of at Water 1. **#82 sets the join:** the reference ends at +10 every 30 m, and Water 1 (+12 every 30 m)
    must still be a step up.
  - *Goals:* Now / Next / Someday marked on the things: Now on the thing itself (the Hive's spot with its price, an
    Almanac level's goal line), Next as a lock line naming its condition (j1's pattern, the notes line), Someday as a
    place you can see (the Meadow over the fence). The gardener speaks only for what the screen can't show (§1.4).
    Arthur owns how all of it looks.
- **Scored (Simon, reference schedule, sim only):** per-water and priciest leave at **9 / 21 / 26 / 46 / 82 min**, so
  the restated R3 passes in 4 of 8 pairs and R3b passes (the racer leaves at 82 m, out of water). Session 1 ends at
  regular 26 m, active 45 m, racer 1.3 h, close to §1.2's table. **Still failing:** saver · Hive-first and the
  tapper, where coins make the cliff (the 90 🪙 Hive), not water. R5, R6, G2 and D1 under the schedule:
  **[SIMON: not run yet]**. G1 ✓ by design.
- **What the player feels:** "Things came quickly while I learned, then slower, and I left when it got long for me."
  Each draw is a small anticipation, a little further off each time.
- **Phase:** session 1 and day 1. **Replayability:** not itself; what it gives is that every player type finds its own
  exit.
- **Pros:**
  - The only tested shape that passes R3, and it restores D9 for the racer.
  - The smallest rule change that could: one interval becomes a short list of times. No new system, verb or screen.
  - Independent of #88, and its goal half fits story B's "shown, not told".
- **Cons:**
  - It's a rule change (KISS's bar is met: 16 number levers failed for a stated reason).
  - **Water comes less often as the first hour goes on** (about 34 💧/h falling to 20). If the "next water" timer is
    shown plainly, it could read as the well getting worse. It needs the "settling" framing, and from day 1 on, every
    step must be bigger per hour, never less.
  - The drop times are Simon's placeholders; ±20% wasn't run.
  - Goals on the garden are spread across screens, so they're harder to scan than a list. A player who wants a list
    won't find one.
  - It doesn't fix the coin cliff (Hive-first players broke after 90 🪙). That's a numbers question for Simon next
    (the Hive's price, the gift's coins).
- **Size:** small (the schedule) + medium (the goal marks; Arthur).
- **Resembles:** mobile games' faster early energy and instant first builds. **Different:** there's no currency, nothing
  to refill or buy, the rhythm is the same for everyone, and it exists to spread out exits, not to hook players.
  Honest: the shape is common; the purpose isn't.

## Option C: "The gardener's rounds"
- **Identity:** on your first day the master gardener drops by with a watering can, less and less often, and then
  leaves you to it.
- **How it plays:**
  - *Ramp:* the same water shape as B, carried by a person: she comes up the path at growing gaps with a can (+5 💧).
    The well stays as built underneath (so early water is higher than B's unless the cans replace batches: numbers).
  - *Goals:* her visit is where the Now goal is named, in at most one line, often none (a nod at the Hive's spot). She
    fades on a visible schedule: rounds on day 1, one visit on day 2, then only at act boundaries. §1.4's fade, made
    literal.
- **Scored:** R3 should match B's if the cans match its drops **[SIMON: rerun with cans on top of batches]**. G1 ✓ for
  Now, weaker for Someday.
- **What the player feels:** warmth and being looked after; "she'll be back soon".
- **Phase:** day 1. **Replayability:** none.
- **Pros:** one story for both halves; anticipation has a face; the mentor's fade is something you see.
- **Cons:** it's on the over-telling side of KC's line (she arrives every few minutes on day 1); water from a person
  bends D18 (the Well is the water); scheduled visits read as scheduled; and it competes with story B, where the warm
  source of everything new is a friend, not the gardener (the same con as #88's option C). More art and words.
- **Size:** medium.
- **Resembles:** Stardew's mayor and mail, Animal Crossing's Tom Nook check-ins. **Different:** she brings water, not
  tasks, and she stops coming. Thin-ish.

## Option D (bold): "The garden sets the pace"
- **Breaks the assumption A–C share:** that the ramp runs on the clock.
- **Identity:** your well's rhythm follows your garden's growth: every first you reach makes batches a step bigger and
  rarer.
- **How it plays:**
  - *Ramp:* the batch starts small and quick (e.g. 3 💧 every 3 minutes) and steps up with each first you reach (D138's
    kinds, and the first of each count): every 5, 8, 12, 15, 30 minutes, each step more water per hour, never less.
    Water lore (D27) stops being three research jumps and becomes the garden growing up.
  - *Goals:* the goal and the ramp are one thing: reaching the next goal is felt in the well. Goals shown on the garden,
    as in B.
- **Scored:** **untested**; it needs its own run. Expected: R3 depends on each player's order of firsts, so it may make
  *more* cliffs, not fewer.
- **What the player feels:** pride. "My garden is growing up, and so is my well."
- **Phase:** day 1 into week 1. **Replayability:** the pace follows your own path.
- **Pros:** joins both halves of KC's note; pacing fits the player instead of a schedule; D27 becomes continuous.
- **Cons:**
  - **It bends D19** (water can't reward activity): it rewards progress.
  - **The tapper never reaches a first, so keeps the quick rhythm: trickle play (#21).** It needs a clock floor (never
    quicker than at minute N), which turns it into B with extra steps.
  - The player can't easily see *why* the rhythm changed (KC's visible-state rule).
- **Size:** medium, plus a sim.
- **Resembles:** idle and incremental games, where pace scales with your level. **Different:** progress makes water
  rarer and bigger, not just more.

## Scorecard
| | R3 (restated) | R3b racer ends | peas loop (D1) | G1 | G2 | Rule change | Size |
|---|---|---|---|---|---|---|---|
| **A** numbers + list | ✗ 0/8 (best 2/8 with 4 exits) | ✗ | stays | ✓ | not run | none | S + M |
| **B** well settles + garden marks | **4/8** (sim) | **✓ 82 m** | ends by ~min 45 (sim) | ✓ | not run | one interval → a schedule | S + M |
| **C** gardener's rounds | ≈ B if the cans match (not run) | not run | ≈ B | ✓ Now | not run | water from a person | M |
| **D** garden sets the pace | not run | not run | risk for tappers | ✓ | not run | rhythm by progress | M + sim |
Saver · Hive-first and the tapper fail R3 under every option: their cliff is coins, not water.

## How each sits with #88 (story B act 1)
- **B-1 doesn't carry the ramp fix.** It changes where 📖 notes, the Almanac and Let it stay come from; it doesn't
  touch water or minutes 17–60. If KC picks story B expecting the peas hour to go, it won't.
- **The ramp fix is independent.** B's water schedule (or C's cans, or D's rhythm) works with or without story B. It
  belongs in #82 (the Well), not #88.
- **The goals half is where they meet:**
  - **B or D with B-1: they work together.** B-1's friends supply Next and Someday on days 1–7 (a gift in 12 h, Grown in
    56 h, the Meadow in 7 days, all visible on a plant); the garden marks supply Now. Same "shown, not told" rule.
  - **A is the without-story-B path.** If KC picks B-1 later, the list gets reshaped (D175's reason not to build it
    yet).
  - **C competes with B-1:** two warm sources of everything new, a gardener and a friend.
- **One risk if KC picks B-1:** it moves the Almanac off day 1, and Almanac levels are firsts. That would lengthen
  session 1's 42-minute gap with nothing new and the later day-1 visits, unless the water schedule fills them. If KC
  takes B-1, take option B with it, and Simon should score the two together (G2, D1).

**For Paige's question to KC, my suggested shape:** two parts, one answer each. (1) "The first hour's water rhythm
grows instead of repeating every 15 minutes (needed either way)." (2) "Goals are shown on the garden, with story B
act 1 bringing friends' goals; or today's systems with a short goal list."

## Recommendation
**Option B, plus the G1 notes line now, plus Simon testing R6's unlock moves and the coin cliff in numbers.**
- It's the only tested option that fixes the ramp, it's the smallest rule change that can, and it restores D9 for
  the player who would otherwise play forever.
- Its goal half answers "no goals have been set up or described to me" without a quest log. It fits story B if KC
  takes it, and stands alone if KC doesn't.
- A is the honest fallback if KC wants no rule change now. It answers the goals but leaves KC's ramp note unsolved,
  and I'd say that plainly in the question. C is the warmest, but it over-tells and competes with Pip. D is the
  interesting one, but it needs a clock floor to avoid trickle play, and with one it becomes B.

**What I need from Simon next (one run):** B's schedule at ±20% on its gaps, scored on R5, R6, G2 and D1; B with B-1
for G2 and D1; numbers for the coin cliff (the Hive's price, the gift's coins); R6's unlock moves (corn on coins, a
12–24 h crop on day 1).

*(The earlier Part 2 sketch, "story B act 1 vs today's systems + a list", is folded into the #88 section above and
options A and B. Its one correction: I'd guessed the ramp was a numbers fix. Simon's run shows it isn't.)*

## Pushback on the question
- **"An objective list" and "the gardener explains" are solutions to G1 only.** KC's note is half a ramp problem, and
  the run confirms the ramp's cause is the water *rhythm* in minutes 17–60, not missing goals. #88 shouldn't be framed
  to KC as the fix for "same thing over and over"; it's half the fix for "no new goals".
- **Two things still fail under every option: the coin cliff and the tapper.** Coins (the 90 🪙 Hive) make their own
  cliff for Hive-first savers. That's numbers next, not a reason for more rules. The tapper stays reported, not
  targeted (D19).
- **"x is variable by player type" is the most important line in the note.** It means the target isn't one ideal
  session length but a ladder smooth enough that every x finds its own exit. R3 measures exactly that.
- **Not every repeat is a dead stretch.** Some players *like* a calm loop of peas while they wait (KC: "unsure if good
  or bad"). The goal is that repetition is a choice with a goal in view, not the only thing left, which is why D1 is a
  report and G1 / G2 are the targets.
- 💰 No new paid extras. A risk to raise in the monetization pass, not a veto: a paid faster first-day well would
  collide with two draft principles (never in the core loop; no paying to escape pain the game made), because B's
  schedule *is* the core loop's pacing.

## Discussion
_(KC's pushback and replies go here.)_

## Decision
Pending.
