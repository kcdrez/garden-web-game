# Backlog

Kept by the PM. One line per item, with a link. Buckets: **Now** (this session, what KC needs to feel next), **Next session**, **Stretch**, **Rejected** (with the reason), and **Done** (built items struck from the lists, with their commits). Started 2026-12-10; earlier work is tracked in the "Pick up here" section of [open-questions.md](open-questions.md). KC feedback numbers (#40 on) point to [the KC feedback log](ui/2026-12-09-kc-feedback-l3.md).

Audited against git again on 2026-12-10 (PM, main d88284f): the lists had fallen behind the build a second time. D29 slice 1, the tutorial follow-ups, #29, #67, #186, the phase-1 batch, bugs #187–#190 and D157 are on main; they moved to **Done** with their commits. Everything above Done is open. (The first audit, at 3ad5aba, moved the glossary batch, #181, the phone tab bar and batches 16–19.)

## Now
**Checked 2026-12-11 (PM, at 885d85d): pick up here.** Nothing built since 80de51d; **batch 1 is in build** (Devin, in
`src/`, not committed; `git status` shows it). Designed since c52b851: Desire's "Tending that isn't a chore" (f2cd162)
and Simon's [pest tending run](sim/2026-12-11-pest-tending.md) (885d85d). D264: pests land by stage, away or
here (closes #112), Simon's numbers. **Correction:** batch 3 below ("pests only while open", "gone at the bloom") is
replaced by D264; batches 3–4 wait on KC's #114–#116.

**Order (PM calls, KC can override; 2026-12-11, replaces the order below). One developer (all batches touch the raise
and the cradle card):**
1. **Devin, batch 1 (in build): the stage ladder + the opening's pace** (D263, [slice brief](briefs/2026-12-11-first-session-slice.md)).
   Finish, unit + e2e green; SRP read of the diff; main session commits and pushes. Second sprout 15 s `[PLACEHOLDER: #113]`.
2. **Devin, batch 2: each stage's moment.** Leaves: sun or shade (their lean, kept); bud: "what they love" (a fact).
   Small, not blocked.
3. **Paige: rewrite batches 3–4 in the slice brief once KC answers #114–#116** (tending, marks, cascade): D264's pests
   by stage (one stage in two, cap 3, away or here), a pest leaves at its stage's end, one helper (10–15 s early, a
   tenth of the stage later), 10 / 22 / 36%. Say the size before it starts (marks may push it past medium).
4. **Devin, batches 3–4: pests + slowdown + helper; thirst** 20 s into the bud. **Then KC plays the slice** (fresh
   save, either core: `npm run meadow:dev` 4176 slow, `npm run meadow:bloom:dev` 4178 bloom; build-and-preview, so
   restart after every change). Arthur glances at the cell states.
5. **Held:** KC's real day on each core (D240), until the slice is played. Batch C options (D234, D235), #102, #103,
   #106; new plant kinds' unlock routes (D217 amendment); tools paid with game currency (#111, D264).
- **Left out of the slice (Next session, back if KC's play asks):** the wish, the butterfly, the ladybug's read, C
  (watchers), other pest kinds, a second helper, the cascade (#116).
- **Standing rule (KC, D215):** UI/layout polish waits for the UI/UX pass unless an action is blocked.

**Checked 2026-12-11 (PM, at c52b851; history, superseded above).** Nothing built since 80de51d. Designed since 7b319ff: Desire's
pests that slow (d46327c), Simon's first-session run (c52b851). **Correction:** items 1 and 2 of the order below are
done; item 3's scoping is done (D263, [slice brief](briefs/2026-12-11-first-session-slice.md)).

**Order (PM calls, KC can override; 2026-12-11, D263, replaces the order below). Devin, one batch at a time (all four
touch the raise and the cradle card, so no second developer). Overall medium; batches 1 and 3 are the bigger ones:**
1. **Devin, batch 1: the stage ladder + the opening's pace.** (a) Sprout → leaves → bud → bloom per friend, counted from
   the sprout, nothing before the name, friend 1 blooms 6 s after the name, friend 2's sprout 15 s `[PLACEHOLDER: #113]`;
   (b) the elder's pick opens at once; flights 10 s / 2:30 / 3 min. [slice brief](briefs/2026-12-11-first-session-slice.md)
2. **Devin, batch 2: each stage's moment.** Leaves: sun or shade (their lean, kept); bud: "what they love" (a fact).
3. **Devin, batch 3: aphids + the slowdown.** 10 / 22 / 36%, cap 3, lifted when tended, gone at the bloom; pests only
   while open `[PLACEHOLDER: #112]`; tap → the ladybug stays.
4. **Devin, batch 4: thirst** 20 s into the bud; tap → dew and a fact. **Then KC plays the slice** (fresh save, either
   core); Arthur glances at the cell states.
5. **Held:** KC's real day on each core (D240), until the slice is played. Batch C options (D234, D235), #102, #103,
   #106; new plant kinds' unlock routes (D217 amendment).
- **Left out of the slice (Next session, back if KC's play asks):** the wish, the butterfly, the ladybug's read, C
  (watchers), grubs / weeds / shade / frost.
- **Standing rule (KC, D215):** UI/layout polish waits for the UI/UX pass unless an action is blocked.

**Checked 2026-12-11 (PM, at 7b319ff; history, superseded above).** Nothing built since 80de51d. Designed: the first session and
care (7b319ff). KC picked **B with C next** (D257–D262; #109, #110 closed). **Correction:** item 2 of the order below
is done (Desire's proposal); item 3 now waits on B's slice being played, not on #110.

**Order (PM calls, KC can override; 2026-12-11, replaces the order below):**
1. **Desire: revise B's pests for D259** ([proposal](proposals/2026-12-11-first-session-and-care.md)): kinds (weeds,
   grubs, aphids, one or two non-bug), the slowdown curve (slightly more than linear, with a floor), a cap per raise,
   when they arrive; the ladybug keepsake stays. Small.
2. **Simon: run B with the pest numbers** (`tools/progression/firstSession.ts`, a slowdown variant already started):
   friends bloomed at 1, 3, 5 min (D258), bare stretches, chores stacking in 3:00–4:40, and the steps-away profile
   (slower, never stalled).
3. **Paige: scope B's thin slice for Devin**, then **Devin builds it** in 1–2 item batches (likely medium; say so
   before it starts): the stage ladder for friends 2–4 with name, shape and "what they love"; the instant elder's seed;
   name-then-bloom (6 s); flights 10 s / 2:30 / 3 min; one pest kind with the ladybug; slowdown per D259. Left out:
   the wish, the butterfly, the ladybug's gene read, C (watchers).
4. **Held:** KC's real day on each core (D240), until B's slice is played. Batch C options (D234, D235), #102, #103,
   #106; new plant kinds' unlock routes (D217 amendment).
- **Standing rule (KC, D215):** UI/layout polish waits for the UI/UX pass unless an action is blocked.

**Checked 2026-12-11 (PM, at 80de51d; history, superseded above).** Since the order below was written, built: the fast opening
and leaves cut (3d0e2dc), both cores + `meadow-bloom` modes (fa9ecb9, d42c212; D247–D250), #207 (8337677), #208 + D251
(c8258e7, 55cfb9b), option A's opening (9e8d53a, 3c90115; D253, D254), #209 (80de51d). Designed: early activities (a7edc69; its four
picks withdrawn into the new brief, D256). **Correction:** items 0, 2a, 2b, 2c and 2d below are built; 2e is replaced
by item 2 here; item 3 ("after KC feels A") now waits on #110 (D256 item 6).

**Order (PM calls, KC can override; 2026-12-11, replaces the order below):**
1. ~~**Devin: #209**~~ → fixed (80de51d). KC's steps 0–5 are a rough framework for Desire (#109), not a build;
   option A's numbers stay until #109 is picked. **First next is item 2 (design); no build queued until it lands.**
2. **Desire: the first session and care** ([brief](briefs/2026-12-11-first-session-and-care.md); #109 + #110, one
   design): goals F1–F6 to KC with 2–4 options, each a whole timeline from step 0 to ~5 min (step, timing, lesson;
   KC's steps 0–5 weighed) with the
   growth-stage moments and care landing in it. Folds in shape the sprout, visitors, wildflowers (re-scored), Introduce
   (D255) and tools (an option only). **Then Simon sims each timeline before any build** (KC, 2026-12-11: friends
   at 1, 3, 5 min and session end, idle waiting, lessons landing; see the brief); KC decides; Paige scopes a thin slice. The build is
   likely medium: say so before it starts.
3. **Held: KC's real day on each core** (D240), until #110's direction is picked (D256 item 6).
4. **Held as before:** batch C options (D234, D235), #102, #103, #106; new plant kinds' unlock routes (D217 amendment).
- **Standing rule (KC, D215):** UI/layout polish waits for the UI/UX pass unless an action is blocked.
- Punted (PM, KC can override): #99 spelling; corn readability; Arthur's polish 4–5; #202 with #196; N1 Chat; K9.

**Checked 2026-12-11 (PM, at 8f43cfd; history, superseded above).** Since c0c8ec2, built: one place (245e675, e7ce968; D225,
D227–D229, D232, #206) and the "looks like" mark + elder names (cea4e83; D231, D237). Designed: the earned gift
(4912d92, Simon 91da950), the rethink (8f43cfd). KC: the bloom clock provisionally (D239), decided after a model and a
real day on each core (D240), discovery and family first (D241), neighbours late (D242). **Correction:** the order
below replaces the previous one; its items 1 and the "next small build" are built.

**Order (PM calls, KC can override; 2026-12-11). Small builds, 1–2 items each:**
0. **Devin, one item, first: the opening and the leaves** ([D245, D246](open-questions.md); KC at 1×: "players lost
   interest immediately"). Numbers in `MEADOW_START` / `FIRST_FRIEND`, Meadow builds only:
   - `pairingLadderMs`: 3 s, 10 s, 30 s, 1, 2, 5, 10, 15 min (a 3 s first rung added);
   - `childGrowMs` (sprout): 3 s;
   - `raise.flowerMs`: 30 s, 1 min, 3, 3, 5, 10 min (counted from planting);
   - **cut the leaves stage:** `raise.leavesMs` goes; raise is sprout → flower; old saves' leaves count as done; labels,
     row cells and the summary line lose "leaves". Unit tests updated; e2e green.
   Simon reruns the opening (first five minutes: no idle stretch over ~15 s) with these.
1. ~~**Simon: slow clock vs bloom clock**~~ → done (d12b4b6): test numbers [D247](open-questions.md) (Cbee, the
   hive rests), D248 (A, the ladder past 15 min), D249 (next-ready time).
2. **Devin: the two cores for KC's real day** (after item 0; two small builds, Meadow builds only):
   a. **A core flag with both cores' numbers, plus the next-ready line.** `core: 'slow' | 'bloom'` read from the build
      mode (`src/mode.ts`), feeding the pairing rules:
      - **slow (D248):** bee ladder 3 s, 10 s, 30 s, 1, 2, 5, 10, 15, 30 min, 1, 2, 4 h; sprout 3 s; flower 30 s, 1 min,
        then 3, 3, 5, 10 min (D245).
      - **bloom (D247):** every flight 10 s; sprout 3 s; flower 30 s for the first friend, then 1 min; **each bee rests
        after a flight** 0, 0, 0, 5 min, 30 min, 1 h, then 4 h (a per-bee count; stored as start + duration, computed on
        read); a resting bee shows on the hive chip with its time; friends don't rest. D229 holds under both.
      - **Next-ready line (D249)** in the row's summary under both: the next event (a bee home, a pod ready, a bloom
        due) as a countdown under 10 min, a clock time beyond.
      Unit tests for both cores (ladders, bee rest, the next-event pick); e2e green.
      **Fold in D250 (the opening ladder) now:** flower `30 s, 1 min, …` → **5 s, 5 s, 10 s, 15 s, 30 s**, then slow
      1, 3, 3, 5, 10 min / bloom 1 min; slow bee ladder → **3 s, 5 s, 10 s, 15 s, 30 s**, 1, 2, 5, 10, 15, 30 min, 1,
      2, 4 h; bloom flights **3 s, 5 s, then 10 s**, bee rest **0 ×5, then 1 min, 5 min, 30 min, 1 h, 4 h**. Sprout
      stays 3 s. Simon rechecks the first 10 minutes.
   b. **A second build mode: `meadow-bloom`** (no dev tools, port 4177, tab title "Garden · Bloom") and
      `meadow-bloom-dev` (dev tools, port 4178), with **their own save and clock keys** (e.g. `garden.save.bloom`,
      `garden.clock.bloom`) so the two cores never share a save. `meadow` / `meadow-dev` become the slow core. npm
      scripts like `meadow:dev`. A build note for KC: both saves start fresh.
2c. ~~**#208 + D251**~~ → built (c8258e7, 55cfb9b).
2d. **Now, Devin: option A's opening numbers + the tap changes** ([D252–D254](open-questions.md),
   [proposal](proposals/2026-12-11-opening-moments.md)): the open tap only where a pod reveals or holds a choice; the
   bloom on its own, then the gardener's "Who should they visit?" (D253). Then KC plays it.
2e. **Now, Desire: transient early activities** (D252, D255): ideas with the early crops' shape (they came and went,
   never piled up), plus Introduce, for after KC feels A.
3. **KC plays one real day at 1× on each core** (after KC feels A, 2d), the same day, two tabs (phone preview: two artifacts only if he plays
   on the phone). Paige merges his notes and brings D239 back for a final pick.
4. ~~**Devin, small: the earned gift**~~ → built (469fcef). Was: ([D243](open-questions.md); the dev panel trim is
   built, bf33757): at the first pick, a bundle by each unpicked elder with its condition and one line each; the first
   bloom of a child of that elder turns it into a wrapped cell at the row's end that opens straight to the sprout;
   the picker's "Counts for Linden's gift"; the gardener's one-time nudge after the 3rd pairing per waiting elder;
   G1's return trigger removed (H1's last-seen stays); old saves keep any waiting G1 offer as an earned gift. Works
   under both cores (a bloom, not a clock). Unit tests: each elder independent, no gift for the picked elder, nudge
   once.
5. **Held until the comparison:** tuning the slow clock's tops (A-rhythm, the pairing ladder top); batch C options
   (personality effects D234, the send-off D235), #102, #103, #106; new plant kinds' unlock routes (D217 amendment).
- **Standing rule (KC, D215):** UI/layout polish waits for the UI/UX pass unless an action is blocked.
- Punted (PM, KC can override): #99 spelling; corn readability; Arthur's polish 4–5; #202 with #196; N1 Chat; K9.

**Checked 2026-12-11 (PM, at 9061f91; history, superseded above).** Since 04c543d: bees (B4-1, 9061f91) are built; KC picked
the pod and D1 (D221, D222); Paige's pod calls D223 (#105 settled). **Correction:** Order items 1–2 below are built or
picked; Simon's timing pass (item 3) is running.

**Correction (PM, 2026-12-11, at c0c8ec2):** the two-copy model and the pod (parts 1–2) are built (7867e07); Simon's
first timing run (e145e2c), Desire's one-place sketch (a4762ef), batch C goals draft (866f801) and the timing/flow
proposal (c0c8ec2) are in. D225–D228 decided. Items 1–3 below are done; the order is now:

**Order (PM calls, KC can override; 2026-12-11, replaces the order below). Small builds, 1–2 items each:**
1. **Devin: one place** ([D225](open-questions.md), [brief](briefs/2026-12-11-one-place.md)): the cradle row, the
   leaves on their own, no tab bar, plus the raise ladder (D227), "let them all drift" (D228), **bees only when
   usable (D229)** and **#206** (the pick plants the stowaway too). In build. Small to medium; stop and tell Paige if
   it grows.
   - **Next small build after it:** the "looks like" mark (D231) + the elder names Old Rowan, Old Linden, Old Yew (D237).
   - **Then:** the earned gift (D238, after Desire's short revision and Simon's check; D230's timer dropped) + a trimmed
     Meadow dev panel (P6).
   - **In parallel: Simon's run 0** (D226, with D229) models D225 in `tools/`, then run 1 (A-flat vs A-early, plus
     pollination time by generation as a variant, P8).
2. **KC confirms batch C's goals** (rhythm D233, personality D234 and the send-off D235 are decided) ([draft](proposals/2026-12-11-batch-c-goals.md), 866f801): his rhythm answer (Q1) sets A-rhythm and the pairing
   ladder's top (D226, D227).
3. **New plant kinds as breeding stock** (D217 amendment): Desire scopes unlock routes after the timing pass; KC picks.
4. **Desire, after KC's goals:** batch C options (#97 with K21), #101, #102 (near-twins and P5's redundant combos: run 0's numbers feed it), #103.
- **Later, with the UI/UX pass (D215):** the drawn 2×2 grid, carrier marks on bodies, the pod (or ear) art, pollinate
  mode (option 2).
- Punted (PM, KC can override): #99 spelling; corn readability; Arthur's polish 4–5; #202 with #196; N1 Chat; K9;
  K10 (into one place).

**Checked 2026-12-11 (PM, at 04c543d; history, superseded above).** Since 7565ebd: #204 + B2-1's words (e6420ef), Desire's
[two-copy patterns](proposals/2026-12-11-two-copy-patterns.md) (fd65f77, KC picks pending) and the stowaway (04c543d)
are in; Devin is building bees. KC amended D217 (new plant kinds as breeding stock, high priority).
**Correction:** Order items 1–2 below are built; item 3 is in build; Desire's B1-3 scope is done.

**Order (PM calls, KC can override; 2026-12-11, replaces the order below). Small builds, 1–2 items each:**
1. **Devin: B4-1, bees** (D220), in build.
2. **KC picks two-copy patterns** (C the pod vs B true odds; D1 vs D2), then **Devin builds it** in two parts: the
   two-copy model, then what shows (carrier mark, picker outcome; the grid art waits for D215).
3. **Desire + Simon: timing and flow pass**, starting when bees are built.
4. **One place** (D219): Desire + Arthur sketch, brief, build.
5. **New plant kinds as breeding stock** ([D217 amendment](open-questions.md); #94, #93, D199, D201; B2-3 as a
   possible route): Desire scopes the unlock routes and the second-kind rules after the timing pass; **KC picks the
   routes** (they shape progression). High on the list, after the timing pass (numbers first, then a second kind).
6. **Desire, later round:** batch C (#97 with K21), #101, #102 (pressing: stowaways and pods add friends), #103.
- **Standing rule (KC, D215):** UI/layout polish waits for the UI/UX pass unless an action is blocked.
- **Old systems (D217):** set aside as they were; crops return only as breeding stock (item 5), not the harvest loop.
- Punted (PM, KC can override): #99 spelling; corn readability; Arthur's polish 4–5; #202 with #196; N1 Chat; K9;
  K10 (into one place).

**Checked 2026-12-11 (PM, at 7565ebd; history, superseded above).** Since 0a604ee: Desire's batch B revision (a2fb07c), the
round-2 notes (6a8409d) and Devin's #204 check (7565ebd) are in. KC answered batch B and the direction check
([verbatim](playtest-2026-12-10.md), "Answers to batch B (revised)"): **breeding is the game, harvests set aside as
they were (D217)**; T2-a (D216); B1-3 explored, no B1-2 stepping stone (D218); one place (D219); PM calls D220.
**Correction:** Order items 1–3 below are done (#204 found, batch B revised and answered).

**Order (PM calls, KC can override; 2026-12-11, replaces the order below). Small builds, 1–2 items each:**
1. **Devin: #204 + B2-1's words** (D220): no "New" pill on empty spots (arrival pop only); the picker's "Something
   new, not spots" label, the gardener's one-time hint, a line on each new pattern's first seed. UI labels only.
2. **Devin: T2-a, the stowaway** (D216): the T2 present opens with the planned child plus a spotted twin. Game rules
   (sport / nursery). One item.
3. **Devin: B4-1, bees** (D220): spots become bees, each its own ladder; a wrapped seed waits without holding a bee.
   Same files as 2, so after it. One item.
   - **In parallel, design (no code):** **Desire scopes B1-3** (D218) with #105 (two seeds per pairing); **Desire +
     Arthur sketch one place** (D219). Their outputs pick the next builds.
4. **Desire + Simon: timing and flow pass** (K22), **starts when 2–3 are built** (the stowaway and bees change the
   pace); metrics: the first spotted friend can pair, the next pattern opens, a first day's returns. KC plays the
   `meadow` build in real time meanwhile.
5. **KC picks B1-3's form** (after Desire's scope), then Devin builds it (likely medium: split into the model, then
   what shows).
6. **One place** (D219): brief after the sketch, then build.
7. **Desire, later round:** batch C (#97 with K21), #101, #102 (now pressing: D216 and #105 add friends), #103.
- **Standing rule (KC, D215):** UI/layout polish waits for the UI/UX pass unless an action is blocked. Pollinate mode
  (Arthur's option 2, D220) is built with that pass.
- **Old systems (D217):** crops, coins, water, the Well, shop, honey and research are set aside as they were; their
  open items below are parked, not deleted, and come back only as a successor design.
- Punted (PM, KC can override): #99 spelling (text pass); corn readability; Arthur's polish 4–5; #202 with #196;
  N1 Chat; K9 (UI redo); K10 (folds into one place, D219).

**Checked 2026-12-11 (PM, at 0a604ee; history, superseded above).** Since 5bbfac8, built: **D211 + #201 + More info + Sprout
label (0429a45)** and **pollination batch A, D212–D214 (95f36ce)**. Designed: Arthur's
[pollinate-mode note](ui/2026-12-11-pollinate-mode.md) (88c4a32, decision pending) and Desire's
[batch B](proposals/2026-12-11-patterns-and-bees-batch-b.md) (0a604ee, pending). KC played again
([verbatim](playtest-2026-12-10.md), "round 2"; triage K21–K34 in the
[quick check](playtests/2026-12-11-first-friend-quick-check.md)). **Correction:** Order items 1–5 below are done;
batch B goes back to Desire for a revision before KC picks.

**Order (PM calls, KC can override; 2026-12-11, replaces the order below):**
1. **Devin, one-item build: #204** (the "New" tag stays after taking a seedling); while in there, check the stripe
   colour against the rule (K32: the parents' spot colours mixed).
2. **Desire: revise batch B with KC's round-2 notes** (K27, K29–K31): control without player math (dominant /
   recessive as an option, scored against "no math"; B1-2 kept), honest expectations when a new pattern appears
   (K31), and T2's surprise in a form that never overrides a planned solid colour (K27). Fold in Arthur's pollinate
   mode where it meets B1-2 (which plant carries the seed).
3. **KC, one round of refined questions** (Paige sends it, max three forks): the revised B1 and B2 (and T2's form);
   and the direction check: **is the breeding game now the game, and do harvests come back?** (#95, #104, K34).
   Paige calls B3 (count), B4 (bees, #100) and the pollinate-mode pick after KC's B1, since they hang on it.
4. **Desire + Simon: timing and flow pass** (K22), after KC's batch B picks: real-timer pacing for the first hour
   and the first day; Simon's metric is the first combo and the next pattern, not the spots minute. Meanwhile,
   **KC plays the `meadow` build (no dev skips) for a real day** if he can: the best timing data we can get.
5. **Desire, round after (goals first):** batch C direction (#97, now with K21: what personalities mean), elders
   leaving and the other primaries (#101, KC fork), near-identical plants (#102, KC fork), the lineage line and a
   family tree (#103, PM call; a tree view waits for D215). Sent to KC together, after item 3's answers.
6. **Phone preview** only when KC tests on his phone.
- **Standing rule (KC, D215, 2026-12-11):** phone and desktop UI/layout polish waits for the full UI/UX pass unless an
  action is blocked. K21's labels ("Spicy corn / Poppy corn") wait for it.
- Punted (PM, KC can override): US vs British spelling (#99, the text pass); corn readability; Arthur's polish 4–5;
  #202 with the #196 sweep; N1 Chat (cut first); K9 the Meadow's size (Stretch, the UI redo); K10 "plant it now?"
  (Next session; may go with #104).

**Checked 2026-12-11 (PM, at 5bbfac8; history, superseded above).** Since 363e558: the slice brief (3f8c5a2) and **the first-friend
slice build (5bbfac8)** are in; Arthur's [spot-check](ui/2026-12-11-first-friend-spotcheck.md) (corn + the hide build)
and Simon's [spots minute](sim/2026-12-11-spots-minute.md) are written; Paige's
[quick check](playtests/2026-12-11-first-friend-quick-check.md) is done. **Correction:** Order items 2–3 and 5 below
(Devin builds, the quick check, Arthur's hide-build spot-check) are done; the build's cut item 8 (the staged opening)
and N1 Chat were not built. KC is playing meadow-dev now.

**Update (PM, 2026-12-11, same commit): KC's play notes are in** ([verbatim](playtest-2026-12-10.md), "First-friend
slice play"; triage K1–K17 in the [quick check](playtests/2026-12-11-first-friend-quick-check.md)). **Correction:**
the order below replaces the one I wrote an hour earlier. The staged opening is dropped and #200 is moot (D211). T2's
count is held at 4 (D210 held).

**Order (PM calls, KC can override; 2026-12-11):**
1. **Devin: Meadow builds hide the seed shop, coins and water** ([D211](open-questions.md); paused, not removed;
   friends plant free; dev/play unchanged). Small-medium; Devin says if the bed's rocks, builder or land grow it.
2. **Devin: small fix batch (in build with 1):** **#201** (elders in view at the first choice), an elder's empty
   More info hidden, the "Sprout" label. None blocks an action, so under [D215](open-questions.md) they'd wait for the
   UI/UX pass; kept only because they're already in the build. Nothing else of this kind gets added.
3. **Devin, next: pollination batch A** ([D212–D214](open-questions.md), decided 2026-12-11,
   [proposal](proposals/2026-12-11-pollination-batch-a.md)): **#203**, one pollination at a time, busy plants shown
   with time left (D212); call the bee back, nothing lost (D213); wrapped seeds you tap open, the open replaces the
   first tap, T2's line on open, a quiet "ready to open" note (D214). Small-medium together. Doesn't wait for Arthur.
4. **Arthur: pollinate-mode UX** (K13), cursory, no mocks: KC's "pick on the Meadow" against alternatives, with
   visible bees (K18, #100). Uses D212; UI waits for the UI/UX pass (D215). The busy and ready looks: Devin's plain
   placeholders until that pass.
5. **Desire, batch B (fork for KC): patterns.** How patterns pass on (hybrids lose spots, K11; "can't get more
   spots", K15), how more patterns arrive (K8), and T2's count with it; **a bee count instead of nursery spots** (K18,
   [#100](open-questions.md)). Folds in [#94](open-questions.md).
6. **Desire, batch C (goals first, fork for KC): direction** ([#97](open-questions.md)): idle-like or active
   (K16), rewarding personality-lovers and min-maxers (K17), the future of coins and water (K6), the Leaves step (K5),
   and the voice and gardener dialogue design (K1, K3, K4). Goals, targets and non-goals to KC first; options only
   after he confirms them.
7. **Phone preview** only when KC tests on his phone.
- **Standing rule (KC, D215, 2026-12-11):** phone and desktop UI/layout polish waits for the full UI/UX pass unless an
  action is blocked.
- Punted (PM, KC can override): US vs British spelling (#99, the text pass); corn readability (art is temporary until the full pass; back if KC can't tell it's
  corn), Arthur's polish 4–5, #202 with the #196 sweep, N1 Chat (cut first); K9 the Meadow's size (Stretch, the UI redo); K10 "plant it now?" (Next session).

**Checked 2026-12-11 (PM, at 363e558; history, superseded above).** Since de6788d: KC's round-3 answers (b110287), D199–D203
(811c7e3) and Desire's round 4 (363e558) are in; nothing new is built. KC answered round 4
([his words](playtest-2026-12-10.md), "round 4"; [D204–D209](open-questions.md)): F2, G1 (G3 tabled), T2, K4 with
corn. **Correction:** Order items 1–3 below (round 4, KC picks, the brief) are done.

**Order (PM calls, KC can override; 2026-12-11, replaces the order below):**
1. ~~**Paige writes the slice brief**~~ → done: [first-friend slice](briefs/2026-12-11-first-friend-slice.md)
   (placeholders [#96](open-questions.md)).
2. **Devin builds the first-friend slice** (Meadow builds only: meadow and meadow-dev; dev/play unchanged), in the
   brief's cut order (cut 10 Chat, 8, then 7 if it runs long); reports the minute the 4th pairing lands.
3. **Quick check:** Paige walks it at phone size; Arthur glances at the corn body; T2's count adjusted if spots land
   well under 10 min (brief, PM call 1).
4. **Phone preview for KC:** republish "Garden (preview)" from the meadow-dev build, with a fresh-save build note.
5. **Arthur: a quick spot-check of the hide build** (3bda3c0), not blocking.

**Checked 2026-12-11 (PM, at de6788d; history, superseded above).** Since 3dfd93f: KC's round-2 answers (fd4b98c), D194–D198
(a1c466c) and Desire's round 3 (de6788d) are in; nothing new is built. KC answered round 3
([his words](playtest-2026-12-10.md), "round 3"; [D199–D203](open-questions.md)). **Correction:** Order items 1–2
below (round 3, KC picks) are done; KC's answers need a round 4 before the brief.

**Order (PM calls, KC can override; 2026-12-11, replaces the order below):**
1. **Desire: first-friend slice, round 4** (in progress; [proposal](proposals/2026-12-11-first-friend-slice.md)):
   K4 vs K1 ([D199](open-questions.md): K4 leaning, K1 only if the disconnect is acceptable); the first friend is a
   primary, not a blend (D200); all three primaries early without killing the first choice (D203); the spots moment
   at a set time with a foreshadowing line toward neighbours / crop unlocks (D202, PU2/PU3).
2. **KC picks** from round 4.
3. **Paige writes the slice brief** (`design/briefs/`), then **Devin builds**, Arthur spot-checks, KC plays.
4. **Arthur: a quick spot-check of the hide build** (3bda3c0), not blocking.
- Blue corn (D201) only matters if a three-kinds start returns; pumpkins saved for a later unlock, placeholder for
  now (D199, #93).

**Checked 2026-12-11 (PM, at 3dfd93f; history, superseded above).** Since 696d683: KC's fork answers (4fa7f96), D189–D193
(cf857de), and Desire's round 2 (3dfd93f) are in; nothing new is built. KC answered round 2
([his words](playtest-2026-12-10.md), "round 2"; [D194–D198](open-questions.md)). **Correction:** Order items 1–2
below (round 2, KC confirms) are done; KC's start rethink (D198) adds a round 3 before the brief.

**Order (PM calls, KC can override; 2026-12-11, replaces the order below):**
1. **Desire: first-friend slice, round 3** ([proposal](proposals/2026-12-11-first-friend-slice.md)): the start per
   [D198](open-questions.md) (three primary colours, no patterns; patterns a later unlock; primaries early and never
   locked; can a three-kinds start, red beet / yellow squash / blue ?, work with O3 when two kinds make a hybrid and
   hybrids can't pollinate, #94); whether Pip's late bloom and the spicy elder still apply. Settled: S2 + S3's
   greeting lines (D194), N1 Chat optional and cut first (D195), parent pairing allowed (D196).
2. **KC picks** from round 3.
3. **Paige writes the slice brief** (`design/briefs/`), then **Devin builds**, Arthur spot-checks, KC plays.
4. **Arthur: a quick spot-check of the hide build** (3bda3c0), not blocking.
- **Breeding is the first piece of a larger game** (KC leaning, [D197](open-questions.md)); what the larger game is
  stays open in [#95](open-questions.md).

**Checked 2026-12-11 (PM, at 696d683; history, superseded above).** Since 30f59b5: the hide build (3bda3c0), Desire's first-friend
slice proposal (86465b5) and KC's hybrid note (696d683, #94) are in. KC answered the proposal's forks
([his words](playtest-2026-12-10.md); [D189–D193](open-questions.md), new open question [#95](open-questions.md)).
**Correction:** Order item 1 below (the hide build) is built; item 3's "Desire designs it" is now round 2.

**Order (PM calls, KC can override; 2026-12-11, replaces the order below):**
1. **Desire: first-friend slice, round 2** (in progress; [proposal](proposals/2026-12-11-first-friend-slice.md)):
   O3 with the hybrid fix (first pairing offers only the three pumpkin pairs) and a "feel special" moment, O1 as
   fallback ([D189](open-questions.md)); R2 raise, numbers a placeholder (D190); P2 (D191); "one at a time" (D192);
   a smaller slice that closes no door (D193).
2. **KC confirms round 2.**
3. **Paige writes the slice brief** (`design/briefs/`), then **Devin builds**, Arthur spot-checks, KC plays.
4. **Arthur: a quick spot-check of the hide build** (3bda3c0), not blocking.
- **Hybrids as parents and pattern carriers** ([#94](open-questions.md)) stay noted: not in this slice beyond the
  first-pairing fix; for Desire when KC asks.
- **Is breeding the game or the first piece of a larger one** ([#95](open-questions.md)): open; actions with friends
  outside breeding are wanted, full design delayed (D193).

**Checked 2026-12-11 (PM, branch claude/intelligent-albattani-362ut8, at 30f59b5): pick up here.** KC played the
Meadow + Looks slice on the meadow-dev build and answered the [feel-test sheet](briefs/2026-12-11-feel-test-and-waiting-picks.md)
([his words](playtest-2026-12-10.md); D184–D188). Since 467859c: the sheet (41c1527), Desire's Awake / Resting options
(03f36a8) and Arthur's pale-pattern options (30f59b5) are in; KC picked Desire's A (hide the switch, D185) and parked
Arthur's (D184: art waits for sprites). **Correction:** "Nothing is queued for Devin until the notes and the two
proposals land" (below, at 467859c) is over; the order below replaces it. KC's play-through is done and leaves
Waiting on KC.

**Checked 2026-12-11 (PM, branch claude/intelligent-albattani-362ut8, at 467859c): pick up here.** KC feel-tests
the Looks slice on his phone with the new **meadow-dev build** (467859c: `npm run meadow:dev`, port 4176, the Meadow
start with the dev panel; the "Garden (preview)" artifact is republished from it). What's waiting on KC, with
recommendations, and what the feel test should watch: [feel test and waiting picks](briefs/2026-12-11-feel-test-and-waiting-picks.md).
**In flight:** Arthur's pale pattern colours ([options](ui/2026-12-11-pale-pattern-options.md)) and Desire's Awake /
Resting without water ([proposal](proposals/2026-12-11-awake-resting-meadow.md)). The three unmerged remote branches
(focused-wright, gracious-cray, inspiring-keller) are already fully on main; nothing to bring in. **Correction:** Order
items 1–3 below at 7ee5ae2 are built (cc3ed83, eb02506, 24634a6, 6bfc30a) except KC's play and the PM's triage,
which is this feel test. Nothing is queued for Devin until the notes and the two proposals land.

**Checked 2026-12-11 (main session, main 6bfc30a):** The Looks slice is built on the Meadow POC
(eb02506), with Arthur's spot-check (24634a6) and its polish fixes (6bfc30a). It runs on `npm run meadow`, port
4175, from a fresh save. Next: KC plays the slice, the PM triages the notes, and Arthur brings options for pale
pattern colours that turn olive on light bodies (the 3:1 ink rule). Awake vs Resting stops being a real choice with
no water (for the PM and Desire). The huff, the currency and the first pollination still wait on KC.

**Checked 2026-12-10 (PM, main a4b61fa):** the Meadow start proof of concept (70f3293) and Desire's cute-first
proposal (fa55c3c) are in and moved to **Done**. KC's new vision is open question [#92](open-questions.md), a
plant-friend game ([brief](briefs/2026-12-10-plant-friends.md)). **#92 pauses #91's build and story B
([D178](open-questions.md); PM call, KC can override).** Correction (PM, 2026-12-10): the order at 5e42de7 ("Desire's
core-loop proposal, then KC decides #91, then B-1") is paused, not next.

**Checked 2026-12-10 (PM, main 7675616):** Desire's #92 proposal (ce23654) is in; KC picked first-week shape A
([D179](open-questions.md)) and endgame E1 with a visible lineage ([D180](open-questions.md)). KC's POC notes are
triaged in [D181](open-questions.md). Correction: the order below at a4b61fa ("Desire: #92 goals and activities",
"KC decides #92") is done for round 1; round 2 replaces it.

**Checked 2026-12-10 (PM, main 7ee5ae2):** the shorter POC waits (85d10b7, 259ca95), the red/yellow/blue start
(bd42eed), Desire's round 2 (c2f752d) and Arthur's art read (1179c51) are in and moved to **Done**. KC set the Looks
direction ([D182](open-questions.md)); pace and nursery spots are [D183](open-questions.md). Correction: the order at
7675616 ("shorter waits, round 2, KC decides round 2, then the PM cuts shape A's opening") is done through round 2;
the first slice is now the Looks slice, and shape A's opening moves to the first-friend slice (Next session).

**Order (PM calls, KC can override; 2026-12-11; history at 30f59b5, item 1 built 3bda3c0, item 3 now round 2 above):**
1. **Devin: the hide build** (built, 3bda3c0): hide the Awake / Resting switch (Desire's option A), gifts, honey and
   research in the Meadow builds. Hidden, not deleted (paused with the economy, D178). [D185](open-questions.md)
2. **Arthur: a quick spot-check** of the hide build (nothing orphaned or broken where the controls were). No art pass:
   colours and patterns are placeholders ([D184](open-questions.md)).
3. **The first-friend slice:** Desire designs it (shape A's opening, D179), with the first pollination R2.5 and the
   huff H1 ([D186](open-questions.md)); no currency (C3). Then Devin builds, Arthur spot-checks, KC plays.

**Order at 7ee5ae2 (history; built, see Done):**
1. **Arthur (small): the Looks slice's art spec**: 16 hue names spread across light and deep values, 6 pattern masks
   (dipped replaces speckles), the 3:1 pattern-lightness rule, the new and faded nursery spot. [Brief](briefs/2026-12-10-looks-slice.md)
2. **Devin: the Looks slice** on the Meadow POC ([brief](briefs/2026-12-10-looks-slice.md); D182, D183): a kept child
   can move to the Meadow at once; everyone in the Meadow awake; nursery spots 2 → 3 (after the 3rd pairing) → 4
   (after the 10th), each on its own ladder; colour names in words (blend unchanged); patterns and how they pass on;
   the look shown on the seed; the lineage line ("Child of Bramble and Moss") if cheap. One build.
3. **Arthur spot-checks, KC plays the slice**, PM triages. **Nothing else is queued for Devin.**

**Carries over into #92 (D178):** the Meadow, pairing, personalities and sayings, colour and "takes after", the bee,
the fast-then-slower ladder and offset tracks (#91), the water rule, names, bounces.

**Paused by #92 (D178):** each comes back only if #92's design reuses it.
- #91's build and the rest of its pass (the core loop as crops → coins → honey); Simon's water-rhythm run.
- Story B (D176) and B-1: "friends are the source" carries into #92, the acts don't.
- The Hive and the honey economy (H1 cash-out, Bees knobs), the Almanac / book and D29 slice 2, herbs, #82 (the Well).
- Manny's second pass (D172's waiting bugs stay in [bugs.md](bugs.md)) and the play build rebuild (port 4173 retired).
- Design lane: #87 (hybrid rules), #55 (what care is for: now inside #92), D29 slice 2's questions (#50, #52).
- Bug #88 (the pot corner's hover tip): herbs.

**Waiting on KC:**
- **Whether breeding looks is the core hook** ([#92](open-questions.md)): after real days of play, not a demo. (Round
  2's picks are decided, D186; the 15 m hold is fine for now, D187 item 3.)
- **Review at the next playtest:** D182–D193, and D174–D181 (D174 changes D18's start water, D175 item 8 amends D16), with D170–D173.
- **Alpha** [#65–#68](open-questions.md) (then #69–#71): parked by KC ("ignore alpha launch action steps rn").
- Grown stage, colour and endless garden (history notes in [open-questions.md](open-questions.md)); the D88 looks on
  main (#174, #181, #185).

## Next session
- **B's left-outs** (D263, [slice brief](briefs/2026-12-11-first-session-slice.md)): the wish (in only if thirst
  doesn't fill the bud), the Meadow butterfly, the ladybug's read of hidden copies, the other pests (grubs, weeds,
  shade crowding, frost), stage art. Punted until KC plays the slice: his play decides which earn a place. C
  (watchers, D257) follows after that.
- **"Want to plant it now?" on taking a seedling, instead of jumping to the garden** (KC K10, 2026-12-11; [quick check](playtests/2026-12-11-first-friend-quick-check.md)). KC: future QOL. Comes back after D211 reshapes the garden.
- **The gardener dialogue system** (KC K3): built right after KC confirms batch C's goals ([#97](open-questions.md)); wait, not stretch.
- **Simon: soon, not yet** (KC, 2026-12-11, [D192](open-questions.md)). Likely question: the pace of one-at-a-time
  raising against the pairing ladder. Comes in when KC says.
- **Actions with your friends outside breeding** (KC wants them; full design delayed, [D193](open-questions.md),
  [#95](open-questions.md)). Desire, after the first-friend slice.
- **The first-friend slice** moved to Now (2026-12-11: KC played the Looks slice; R2.5 and H1 picked, D186).
- **Final tutorial: too many choices at the start** (KC, 2026-12-11: "overwhelmed with too many choices at the start.
  Fine for demo, note for final tutorial."). Punted (PM call, KC can override): the first-friend slice reshapes the
  start. Comes back when the final tutorial is designed. [D187](open-questions.md) item 2
- **Blossoms (C2)** only if a trigger fires in play: a flood of seedlings in active play, or a flat return after a day.
  [D186](open-questions.md) item 2
- **The lineage line's full form and a family tree** (D180). The bare line is in the Looks slice if cheap; the
  family book and final wording ("Pip's g-g-grandchild") are Desire's and Arthur's. Comes back after KC plays it.
- **The leaves dial** (Arthur: medium, ~12 shared tufts; D182). After KC has felt colour and patterns. Artist, then
  developer.

**Note (PM, 2026-12-10, D178):** items below about herbs, the Hive, honey, the Almanac, D29 slice 2 or the Well's water are paused by [#92](open-questions.md); they come back only if #92's design keeps that system.
- **Plot location means nothing** (KC; no change, [D175](open-questions.md) item 7). Nothing uses adjacency while
  herbs are hidden. Comes back with herbs or any neighbour effect; then the plot picker nudges. Game designer, artist.
- **The chapter mark in error toasts** (spec places 9–15: `research.ts`, `seeds.ts`, `plotUnlocks.ts`, `boxes.ts`,
  `friends.ts`, `potBuilds.ts`; PM call, KC can override, [D173](open-questions.md) item 3). Punted: rule strings
  for brief, mostly hard-to-reach toasts, and #88 / #89 may reword them. Comes back after the play build, or sooner if
  KC hits one. Developer chooses structured errors or a UI mapping. [Spec](ui/2026-12-10-phase4-visual.md) §2
- **[#196](bugs.md) accessibility labels sweep** (currency labels contain the visible text, `1 Coin`, no emoji in
  labels, tabs / friends / ready plots named; PM call, KC can override, 2026-12-10). Punted: no screen-reader players
  before alpha, and D170 item 6 and #88 move the labels it touches. Comes back before alpha wave 1. Developer, artist
  for words.
- **Bug-verification of the herb-only fixes [#190, #92](bugs.md)** (parked 2026-12-10): comes back with herbs (D167).
- **"Just doing peas for a while" after the Hive** (playtest phase 4; punted, [D170](open-questions.md) item 3). KC:
  "unsure if good or bad". Simon's #89 runs: peas are simply the best crop for one 5 💧 batch (no crop over 60% of
  hour 1), so the lever is #82's batch size, now inside #91 (D177). *(2026-12-10: KC chose story B, D176; this is an
  input to #91's water loop.)* Comes back if KC calls it dull in a later session.
- **Simon's 📖 cost lever for Soil 4 / Water 4** (the 📖 pile for kinds-first players; punted, [D171](open-questions.md)).
  Story B makes notes come only from gifts, which reshapes the pile. Comes back if KC passes on story B. Simulator.
- **A casual player's full hive before Boxes** (cheapest order: full from day 2, Boxes ~day 12; accepted cost of
  [D171](open-questions.md)). KC's "bee boxes seem pointless early" (D175 item 6) was on the pre-gate build; the
  rebuild has D171's gate. Comes back if KC or a sim finds the full hive reads as waste, not a goal. Game designer,
  simulator (the research order is the real lever).
- **The 5-tab desktop fit** (Veggies, Flowers, Fruits, Herbs, Hybrids on the desktop seed panel; PM call, D167, KC can
  override). Moot while herbs are hidden: at most four tabs show. Comes back when herbs return or any fifth tab
  appears. Artist, then developer.
- **F7, the "Soil 2: going to seed" preset sends a flower to the Hive first** (dev only; phase-3 spot-check). Punted:
  KC is playing the build with no dev tools, and B changes what that preset shows. Comes back the next time someone needs
  to check going to seed's New line from a preset. Developer, tiny.
- **The hybrid-seedling card gap** (the developer's note on the Hybrids tab, eedc46d). Punted: in real time the
  first hybrid seedling lands around day 22 (D129), past KC's test, and C or slice 2 reshapes what seedlings are for
  (as D155 punted the discard button). Comes back with slice 2's seedling design, or sooner if the card shows
  something *wrong* (then it's a bug and joins the next fix batch). Developer.
- **KC's dev-tools-busy nit.** Moot for the playtest: the play build (8705373) has no dev tools. Comes back if KC
  raises it again while testing on the dev server. Developer.
- Seedling discard button (playtest phase 3; punted, D155): nothing is lost by waiting, and D29 slice 2 reshapes what seedlings are for. Comes back with slice 2's design, or if an unwanted seedling ever blocks play. (Was "with #186's design"; #186 is built, 8532bdb, PM 2026-12-10.) Game designer. [Brief](briefs/2026-12-10-playtest-phase3.md)
- Words explained in More info (Eager / Rooted / Awake; playtest phase 3; punted, D155): the kind shows in full (dd83c3e), Eager's perk line ships in the phase-2 batch (D147 item 1), Awake / Resting is on the switch. Comes back if KC still stalls on a word after playing the phase-2 build. [Brief](briefs/2026-12-10-playtest-phase3.md)
- A "keep resting" pin for a plant resting for the Well (phase-2 build note; punted, [D161](open-questions.md) item 1): they wake on their own when there's room, and the swap covers choosing someone else. Comes back if KC wants to pick who gets the next free seat; then tiny (the rules' `resting` flag exists). Developer.
- Browser tab title `Place · Garden name` (a plain play-build title is being set now by the main session, D175 item 9; playtest 2026-12-10; approved, [D142](open-questions.md), KC can override; [brief §d](briefs/2026-12-10-playtest-consistency.md)). Artist sets the exact format, then developer, tiny, next to `usePlaceHash`.
- ~~Step 7, Grown influence~~: dropped (D136). "Raised by Pip" family badges are liked; colour drift waits on the colour analysis.
- **Alpha launch** (KC, 2026-12-10): free static hosting, client-side only, two waves (friends and family, then LinkedIn). The tutorial is built and played; starts when KC answers #65–#68; then small (deploy, `?dev` flag, feedback link, alpha notice) plus analytics (medium). Next session, PM, KC can override ([D125](open-questions.md)). [Brief](briefs/2026-12-10-alpha-launch.md)
- #105 Where a link lands, its glow has the same padding on every target. Artist, then developer. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- Crop-mix pacing review (D27), the later stages, with T4 (crop jobs; first test the Well L0 refill rate) and #44 (the step down after the pumpkin). Simulator, then game designer, **after KC plays the tutorial**. [Brief](briefs/2026-12-10-crop-mix-pacing-review.md)
- #116 A flower sent to the Hive: a small arrival moment on the Hive's rail entry, no navigation. Artist, then developer. [D72](open-questions.md)
- D29 slice 2 (Soil, Water, Herbs; Field building; categories), scoped after KC has played slice 1 on purpose (Now, Waiting on KC). *(PM 2026-12-10: its design pass now starts from C, #88, and KC's real-time play, D166. Correction 2026-12-10: KC chose story B (D176), and it waits on #91, the core loop.)* Big, and needs a design pass first (the questions below). Builds into the Almanac shelf (D158). [D75](open-questions.md)
- The other hand-made hybrids move up the ladder like radish × pumpkin did in D129 (more cost, more reward, one clear weakness, sim solved-pick check). Punted (D157): only radish × pumpkin is built, and D29 slice 2 / the pairing leg's placement sets where hybrids sit. Comes back when a second hybrid is scoped. Game designer, then simulator. [First hybrids](proposals/2026-12-09-first-hybrids.md)
- D29 slice 2 design questions: the five-button ready popover ([#50](open-questions.md), designer's default B), Heirloom vs line seeds, lettuce's parent, Boxes' late prices beside #38's R ([#52](open-questions.md)).
- Relative pairings as botanical families where possible, and whether the step is framed as bees cross-pollinating or seeds traded with a neighbour (KC, 2026-12-10; [#86](open-questions.md), [D159](open-questions.md) part 2). Punted to D29 slice 2's design pass: re-pairing moves the unlock order, which slice 2 sets. Game designer; input from the simulator's [seeding choice](sim/2026-12-10-seeding-choice.md) run (in progress). [Tech tree §3](progression/tech-tree.md)
- #63 Where each kind's new seeds come from: the seed-track part moved to Now (phase-3 batch item 7, [D163](open-questions.md)). Left here: research-locked ghosts (marigold, tulip, rose…) and announcing a kind with no seeds yet (fruit, herbs). Punted because D29 slice 2 moves where research sources sit (D42); comes back with slice 2's design. Game designer, then artist. [#34](open-questions.md)
- #39 Pot price cap: one sim run with #38's prices. **Parked while herbs are hidden** (D167). [#39](open-questions.md)

## Stretch
- **C: friends raise friends** (a grown friend watches each sprout): the next layer after B (KC, [D257](open-questions.md)); comes back once B's slice is played. [proposal](proposals/2026-12-11-first-session-and-care.md)
- **Tools that make things faster, paid with game currency** (KC, [D262](open-questions.md)): after the first session; needs a successor currency first (#111; none exists, D211, D217). Not a monetization item.
- **Brainstorm, not a decision: cascading pests** (KC, 2026-12-11, [D259](open-questions.md)): a parent's infection means the child needs extra care early; a pest at pollination nudges the child's colour ("each pest nudges it somewhere"). KC's concern: a colour nudge becomes a min-max lever, which is unwanted. Comes back with the long game.
- **#205** the bees' flight pauses when a Meadow menu opens (KC P3, low): with the UI/UX pass (D215).
- **Full UI/UX pass, phone and desktop** (KC, [D215](open-questions.md)): "when mechanics feel solid and stable". Holds Arthur's polish list (spot-check 2026-12-11: corn readability, card padding, desktop captions), #202 and the #196 sweep's layout parts, the Meadow's size (K9) and the pollinate-mode UI. **Wording lesson (KC, 2026-12-11, #207):** the pod outcome line under a partner's name reads as describing the partner, not the seed ("Plain, looks like Old Rowan" on Old Rowan's card); make it read as a result, e.g. "→ a plain red seed, like Rowan".
- **Meadow / garden visual redesign** (KC K9, 2026-12-11): the Meadow is where the fun is but is drawn smaller than the garden; "once design has become more stable". Pollinate-mode UI (K13) waits for it.
- **Brainstorm, not a decision: G3, "a colour that remembers"** (KC, 2026-12-11: "I like G3 as later. Players can
  nudge the percents through various items or actions. Table it for now."; [D206](open-questions.md)). A visible
  keepsake of a grandparent's colour; two friends keeping the same one can throw back to it, pure; items or actions
  nudge the chance. Risks to raise: chance must stay visible and earned, never bought; no player maths. Comes back if
  families need more surprise, or with #94. [Round 4 §3](proposals/2026-12-11-first-friend-slice.md)
- **Brainstorm, not a decision: needs / happiness bars per plant** (KC, 2026-12-11: "Maybe later we build a social bar
  or happiness for the plants. A slimmed down version of The Sims for each plant having a few needs/bars. Table that
  for now just brainstorming"). Tabled by KC. A candidate for the "larger game" after breeding ([#95](open-questions.md),
  D197); Chat's stored pairs ([D195](open-questions.md)) could feed a social bar. Risks to raise when it comes back:
  the no-punishment promise (bars that drop while you're away) and per-plant upkeep. Comes back when KC asks or #95
  is designed.
- **Brainstorm, not a decision: inbreeding vigour** (main session to KC, 2026-12-11, after he allowed parent pairing,
  [D196](open-questions.md)): long inbreeding weakens outcrossers like squash and corn; a possible later mechanic
  (e.g. a reason to bring in new blood). Must stay gentle (no punishment). Desire, when breeding depth is designed
  ([#94](open-questions.md)).
- **The full art pass, with sprites** (KC, 2026-12-11, [D184](open-questions.md)): colours and patterns are
  placeholders until then; a11y misses and looks on light bodies are accepted for now. Picks up Arthur's parked
  [pale-pattern options](ui/2026-12-11-pale-pattern-options.md) and his direction bug (3:1 picks by body, not the short way).
- **Faces and animations on plants** (KC: "plants v zombies art sequence with our own take. Mostly just how they have
  faces and animations"; direction only, nothing to do yet). Expressive faces and idle motion, our own look; borrow the
  idea, not PvZ's characters or style. Shared layers, not per-friend sprites (D182). Arthur, with the sprite pass. [D184](open-questions.md) item 4
- **Folk forms** (unique-sprite named friends like the pup gourd; KC, [D182](open-questions.md) item 3: generative
  first, unique sprites later, not rejected). Comes back as a rare layer once the generative dials are felt.
- **The shape dial** (Arthur: expensive, multiplies every later art job; after faces exist) and **L2 chimeras** (a
  part rig; big). [Proposal](proposals/2026-12-10-plant-friends.md) R2.2
- **Showing off bred friends to neighbours** (KC, 2026-12-10: textures "could give a reason to visit/show off to
  neighbors"). Neighbours stay Stretch until KC says otherwise. [D181](open-questions.md) item 6.
- **Bird animation for going to seed** (KC, [D162](open-questions.md): "eventually id like a bird animation like the bee polinating. can wait on it though"). Birds visit the seed head and leave the new seed, like the bee's route (#186). Artist, then developer.
- **A `researcher` agent (KC, 2026-12-10: "add it to the todo list, don't build it").** One agent, two jobs, folding in the alpha brief's `player-insights` idea ([#71](open-questions.md)):
  - **Outside: prior art.** On request, or as an optional step before the game designer proposes a new system. Searches the web (the game designer has no web tools, so its "Resembles / Different" notes are from memory) and writes a short note in `design/research/`: who already does this and how, what players say about it, what to borrow or avoid, and whether we're too close to an existing game. First candidates: the research tree, terrain zones (endgame idea #1).
  - **Inside: players.** Starts with the alpha: owns the analytics event list, reads the data, triages written feedback into the backlog for the PM, compares real pacing with the simulator's. Before the alpha, maybe a short survey or interview script for the friends-and-family wave.
  - Rules: reports facts with sources, never designs or decides; not a required step in every flow. Could trial the outside job once with a general agent before writing the agent file.
- A ready count in the browser tab title (`(2) Hive · …`): a pull signal, so it goes with web push, not before. [Brief §d](briefs/2026-12-10-playtest-consistency.md)
- "Tell me when it's ready" (opt-in) during the tutorial pumpkin's 5 minutes. Needs web push. [Proposal](proposals/2026-12-09-first-session-choices.md)
- Lettuce back with a job of its own (a D29 seed-track Relative or later stage). [D61](open-questions.md)
- Speaking plants option B: they speak in the garden. KC has played A; whether it comes back (PM lean: next session, Meadow first) is [#57](open-questions.md). [D51](open-questions.md) · [UI](ui/2026-12-11-speaking-plants.md)
- The 17 nice-to-have voice lines. After KC hears the essential 13. [Script](proposals/2026-12-11-friends-words.md)
- Monetization pass, when KC says it's time. [Ideas](monetization-ideas.md)
- #44 The walking builder NPC: eventually, possibly (KC, 2026-12-11); needs a character and art. [Brief](briefs/2026-12-11-builder-visibility.md)
- #52 Revisit the "New" tags when the master gardener tutorial is designed (keep them until then).
- #80 Moderation for anything players name or make, once others can see it. PM scopes it then. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- "I've played before" setting that hides helper text (KC #108: "down the road, nothing now"). [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- Background animals, emoji only, no mechanics (KC, 2026-12-10): one animal passes every 2–4 min; CSS overlay, clicks pass through, off with reduced motion. Artist specs, developer builds. [Idea #4](progression/endgame-ideas.md)

- **`chore:` code cleanup of obsolete words** (KC request, [D152](open-questions.md); low priority). Nothing on screen changes. **Saves must not break:** the save's `mothers` field (`GameState.mothers`, `src/game/state.ts:56`) and the `garden.tab` localStorage value `'mothers'` (`Place`, `src/ui/uiState.ts:8`; `storage.ts`) need a save migration or must keep their stored names behind renamed code; the herb's `picks` field likewise. Found in `src/` (2026-12-10):
  - **mother** (~100 files): the place id `'mothers'`; types `Mother`, `MotherState`, `WellMothers`; files `game/mothers.ts`, `game/wellMothers.ts`, `ui/mothers/` (`MothersTab`, `MotherDetails`, `MotherBody`, `MotherFace`, `MotherSpot`, `WellMothersRow`), `ui/actions/motherActions.ts`; functions such as `restMother`, `wakeMother`, `collectMotherGift`, `motherStates`, `withMothers`, `motherGifts`, `motherVoice`, `MOTHERS`; "mother garden" in comments.
  - **she / her** in comments (~150 lines in ~47 files, e.g. `PlantFace.tsx`, `recipe.ts`, `seedsStatus.ts`, `mothers.ts`; `style.css` "Her details"; a `her` props variable in `FriendDetails.tsx`) → they/them.
  - **napping** (~120, computed, not saved): `napping`, `Napping`, `nappingNote`, 😴, once D148 is built (the build itself may retire most).
  - **Pick for herbs** (after D150): `pickHerb`, `herbToPick`/`pickedHerb` where they mean snipping (not seed picks), the `picks` count, `Nothing ready to pick there`.
  - **graduate** (`graduate`, `graduatedAt`, `graduateSubline`): the old word for Move to the Meadow; `graduatedAt` is saved.
  - Leave alone: `hatch` (still the moment's name in specs) and `clearing` (the code name for the Nursery is fine).
- A text-size setting (KC #150: "my parents … bad eyes"): after the inline-icon floor; not a substitute for it. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)

## Rejected
- **L1's "take after a parent, matching parents step" for colour**: KC likes the paint-mix blend, and mixing paint is a
  rule players already know; the step rule goes to patterns. See [D182](open-questions.md) item 4. PM, KC can override.
- **Nursery spots bought with coins, or 3–4 spots from the start** (the starters can't fill them; coins reopen the
  currency question). See [D183](open-questions.md). PM, KC can override.
- ~~**Building breeding depth into the Meadow POC now**~~ (D181; superseded 2026-12-10 by KC's D182: the Looks slice
  builds it).
- **B item 4/6, the repeated harvest choice** (paused by D169 for #88): story B removes the notes route it fixed. Comes back if B's design leaves a repeated harvest choice. See [D177](open-questions.md) item 4. PM, KC can override.
- **#82 and the upgrade homes as their own pass** (D175 item 3): folded into #91 (the Well is the water loop's depth) and B's pass (the Bees knobs). See [D177](open-questions.md) item 2. PM, KC can override.
- Gift odds on a seedling's popup or packet (playtest phase 3, D155): a seedling gives no gifts until it's kept, and then its More info shows them. Revisit if keeping seedlings becomes common (D29 slice 2).
- A slower dev default for pairing (playtest phase 3, D155): pairing and gifts share one design length (12 h), so both stay ÷720; the dev panel offers ÷60.
- #60 Dig up a fruit plant (was Stretch): solved by S1 (d0dd4bc). After every pick a fruit waits for its drink, and tapping it then opens its details with Dig up (`WaitingDetails`). PM, KC can override.
- #64 as written (virtually every mechanic word a link): a paragraph of underlines stops meaning "tap me", and words with nowhere to go would be dead links. Replaced by D40 (anything with a place behind it, first mention only). PM, KC can override.
- Replacing every Almanac chapter in D29 slice 1: it's D29's whole build, and Water lore → Slow spring would change the Meadow mothers' water. Bees corner only. See D75. PM, KC can override.
- A honey cost to go to seed (S2): the first honey would be pulled three ways on the busiest return. See D76. PM, KC can override.
- Gating Go to seed on the first Bees study: the plant track would wait on research (D29's mix-up in reverse). See D76. PM, KC can override.
- The seed track inside the Keep cycle (option D) for slice 1: lavender would arrive days later, not minutes. Recorded under #50 for slice 2. See D76. PM, KC can override.
- B3 (study Bees from the Hive's panel) in slice 1: a layout change; goes with #35's researcher chip instead. See D77. PM, KC can override.
- Patching Almanac v2 to drop Roomy hive and lavender before the D29 slice (#68): a rebuild of the same chapters on a guess. See D42. PM, KC can override.
- #55 as written (refuse to select a seed when water is short): water refills by itself, so the refusal would be for a reason that goes away, and it hides the seed's info. Replaced by D36 (select it, show what's short). PM, KC can override.
- #60's obvious fix (a ready fruit always opens its details): adds a tap to every pick for a rare action. See D38. PM, KC can override.
- #70's link on the harvest choice's New line (KC's suggestion): the button under it is the action; a link would send you away from the harvest to read about it. See D44. PM, KC can override.
- #71 alternatives: a free builder chip that can't be tapped (a dead control in the bar), or a full build menu screen (the jobs already live in their places). See D45. PM, KC can override.
- #72 monospace for the water timer: the digits are already tabular; the jump is the text's length changing. Fixed width instead. PM, KC can override.
- #91 planting a guessed herb on the first tap of an empty pot: it would spend 40 🪙 and 10 💧 on a seed the player never chose. See D48. PM, KC can override.
- #92 keeping the pot's price on the herb seed card under a clearer word: planting never charges for a pot. A need line instead. See D49. PM, KC can override.
- #93 listing every coin source on the need line: turns a one-line hint into a lookup table. Superseded by D57 (no source at all). PM, KC can override.
- #108 hiding the Almanac's chapter buttons when you can't afford them: hides each chapter's price, which is the choice. See D58. PM, KC can override.
- #103 first-person rows in "What to build": four sentences where a scannable list was. See D60. PM, KC can override.
- #96 revealing the Meadow only at the first graduation: the Next step link would have nowhere to go the first time. See D56. PM, KC can override.
- #116 opening the Hive when a flower goes there, or a Hive link in the toast (KC's two ideas): pulls you out of the bed mid-harvest / a second control in a short toast that holds Undo. The rail entry shows the arrival instead. See D72. PM, KC can override.
- #117 closing details on Undo: Undo already returns you to the screen you were on (the ready crop's choices, after Let it stay). No change. See D74. PM, KC can override.
- #113 "every 15m" on the fruit row (KC's suggestion): the regrow starts only after each drink, so it isn't true; a label that names the regrow instead. PM, KC can override.
- Reverting the fruit drink (S1) after KC's #127: the free-fill problem returns for all six fruits. Only the second tap goes (D83). PM, KC can override.
- A fruit that drinks on its own whenever the well has water (#127): spends water saved for a crop, unseen. See D83. PM, KC can override.
- #132 a wider desktop rail for `Send it flowers`: moves D47's layout for one string; shorter words instead. See D85. PM, KC can override.
- #134 a busy builder chip that can't be pressed: a dead control in the bar's most visible spot; it glows its job instead. See D86. PM, KC can override.
- #131 dropping every Seeds rail detail: on desktop the rail is the only place that says why a plot tap won't plant. Only the price goes. See D84. PM, KC can override.
- #130 a dev state editor or saved custom presets: a tool project, not what KC needs to feel test 2. See D87. PM, KC can override.

- Making every kind keepable before test 2 (#137): art and numbers for ~20 kinds ahead of D29 slice 2, which plans it. Show which kinds can stay instead. See D94. PM, KC can override.
- A disabled `Keep` on the ready popover of kinds that can't stay (#137): a dead button on every harvest. See D94. PM, KC can override.
- `80/160 · 5/7 ☀️` on the Well's rail (#147): still the Meadow's news on the Well's entry. See D90. PM, KC can override.
- Verbs on every rooted-plant state (#143): a plant's state isn't a command; only `Wake Bean now` stays a verb. See D89. PM, KC can override.
- Keeping the Meadow's middle-column stagger and making it read as intentional (#153): a look project for a feel the field already has. See D100. PM, KC can override.
- Toasts that stay until tapped (#154): they pile up as chores on a busy harvest. See D101. PM, KC can override.
- Showing the 💛 keep mark before keeping opens (#162): a promise for a verb a new player can't use yet. See D103. PM, KC can override.
- #95 green stripes on 🪨 plots (was Next session): KC moved on (#164); still reads as grass. Superseded by D110. PM, KC can override.
- `…allows a new plant here` (#168, KC's suggestion): rules-speak; each place gets words for its own job. See D108. PM, KC can override.
- Gray 🪨 plots (#164): gray reads as disabled, and a 🪨 plot is the most tappable thing early. See D110. PM, KC can override.
- `Transplant to the Meadow` (#166): a technical verb on the friendship moment. See D107. PM, KC can override.
- `Let me show you what I can build` (#177, KC's suggestion): +71px on the top bar's builder chip; `What should I build?` keeps the invitation. See D118. PM, KC can override.
- Words on the ripening gift chip (#173): with care hidden they repeat the personality note. See D113. PM, KC can override.
- One dev preset per research level (#179): 18 buttons that wipe the save; a `Learn` row instead. See D117. PM, KC can override.
- Removing Undo from Keep to stop the personality re-roll (#175): D31 keeps Undo; the roll moves to the plant instead. See D115. PM, KC can override.
- Building the phone tab bar before test 2 (#180): delays the hatch and collides with its merge. See D119. PM, KC can override.
- A "What's this?" toggle on every place (playtest 2026-12-10, KC's first idea): new players don't open toggles, it's a second disclosure beside `More info ▸`, and D23 asks for state shown. KC conceded it for the about line. See D139.
- Links on wallet popovers only to open places (#73 B): the links come and go, which is what KC noticed. See D141. PM, KC can override.
- A better care number (#139): the care sim found none that isn't a solved pick; #55 asks what care is for instead. PM, KC can override.
- Renaming the Meadow to the Nursery (playtest phase 2, KC's idea): backwards for grown, rooted friends, and it reopens four word decisions; the clearing is the Nursery instead. See D149 (KC).
- Two rest words (`Dormant` / `Resting`, or `Napping` / `Tucked in`): two states for one effect. See D148 (KC).
- Wake and pollinate in one tap: stacks two choices; a later shortcut if the blocked button feels slow. See D147 (KC).
- The seed always comes back on Dig up: reopens D16 and the fruit economy. See D150 (KC).
- Moving stripes on progress bars: stripes already mean "going to seed". See D151 (KC).

## Done
- ~~Desire: pests that slow, not pause~~ (d46327c) · ~~Simon: first-session run~~ (c52b851) · ~~Paige: B's slice scoped~~ (D263; uncommitted at writing)
- ~~First session and care proposal~~ (7b319ff; Desire; KC picked B with C next, D257–D262)
Struck from the lists above on 2026-12-10, each checked against git. Newest first.
- ~~Option A opening: numbers + bloom on its own, "Who should they visit?"~~ (9e8d53a, 3c90115; D253, D254) · ~~early activities proposal~~ (a7edc69; withdrawn into the [first-session brief](briefs/2026-12-11-first-session-and-care.md), D256) · ~~opening moments proposal~~ (2348c76; D252–D255) · ~~#208, D251~~ (c8258e7, 55cfb9b) · ~~#207~~ (8337677) · ~~two cores + meadow-bloom modes~~ (fa9ecb9, d42c212; D247–D250) · ~~fast opening + leaves cut~~ (3d0e2dc; D245, D246)
- ~~Trimmed Meadow dev panel (P6)~~ (bf33757) · ~~KC's gift trigger and goals~~ (D243, D244)
- ~~One place: rules + UI~~ (245e675, e7ce968; D225, D227–D229, D232, #206) · ~~"looks like" mark + elder names~~ (cea4e83; D231, D237) · ~~earned gift revision + Simon's E1/E2~~ (4912d92, 91da950) · ~~rethink from play~~ (8f43cfd; D239–D242)
- ~~Two-copy patterns and the pod, parts 1–2~~ (7867e07; D221–D224) · ~~Simon's timing run~~ (e145e2c) · ~~one-place sketch~~ (a4762ef; D225) · ~~timing/flow proposal~~ (c0c8ec2; D226–D228)
- ~~Bees replace nursery spots, B4-1~~ (9061f91) · ~~KC's two-copy picks~~ (D221, D222; Paige D223)
- ~~#204 + B2-1's words~~ (e6420ef) · ~~two-copy patterns proposal (Desire)~~ (fd65f77; KC picks in Now) · ~~the stowaway, D216~~ (04c543d)
- ~~Batch B revised (Desire)~~ (a2fb07c); KC's picks D216–D220 · ~~#204 cause found~~ (7565ebd)
- ~~Pollination batch A: one at a time, call the bee back, wrapped seeds (D212–D214; fixes #203)~~ (95f36ce) · ~~Meadow builds hide shop, coins and water (D211); #201; elder More info; Sprout label~~ (0429a45) · ~~Arthur's pollinate-mode note~~ (88c4a32; pick pending) · ~~Desire's batch B~~ (0a604ee; revision in Now)
- ~~The first-friend slice build (Devin)~~ (5bbfac8; D189–D209; items 8 and 10 not built) · ~~Arthur's spot-check of the corn and the hide build~~ (2026-12-11) · ~~Simon: the spots minute~~ (2026-12-11) · ~~Paige's quick check, merged with KC's play notes~~ (2026-12-11) · ~~Desire's pollination batch A~~ (2026-12-11; D212–D214)
- ~~First-friend slice rounds 2–4 (Desire)~~ (3dfd93f, de6788d, 363e558); KC's picks D194–D209 · ~~slice brief (Paige)~~ (2026-12-11)
- ~~First-friend slice proposal, round 1 (Desire)~~ (86465b5); KC's forks D189–D193, round 2 in Now · ~~KC's hybrid note~~ (696d683; #94)
- ~~Hide the Awake switch, gifts, honey and research in the Meadow builds~~ (3bda3c0; D185)
- ~~KC plays the Meadow + Looks slice; notes recorded~~ (2026-12-11); decided D184–D188
- ~~Awake / Resting without water, options (Desire)~~ (03f36a8; KC picked A, D185) · ~~pale pattern options (Arthur)~~ (30f59b5; parked, D184)
- ~~Feel-test sheet, waiting picks and branch triage~~ (41c1527)
- ~~meadow-dev build: the Meadow start with the dev panel, port 4176~~ (467859c)
- ~~The Looks slice: art spec (cc3ed83), build (eb02506), Arthur's spot-check (24634a6), polish (6bfc30a)~~ (D182, D183)
- ~~KC's red/yellow/blue POC notes recorded~~ (7ee5ae2); decided D182, triaged D183
- ~~Meadow POC starts with red, yellow and blue pumpkins plus Pip~~ (bd42eed)
- ~~#92 round 2 (Desire)~~ (c2f752d) · ~~looks dials art read (Arthur)~~ (1179c51); KC's direction D182
- ~~Shorter Meadow POC waits: ladder 10 s → 15 m (85d10b7), a planted child grown in ≤ 2 min (259ca95)~~ (D181 item 1)
- ~~KC's #92 picks and Meadow POC notes recorded~~ (7675616); decided D179, D180, triaged D181
- ~~#92 plant-friends proposal, round 1~~ (ce23654); KC picked shape A and E1 (D179, D180); round 2 in Now
- ~~#92 brief: life with your plant friends~~ (cb70682; [brief](briefs/2026-12-10-plant-friends.md)); in design
- ~~Meadow start proof of concept (4 rooted friends, pairing ladder 20s/2m/10m/1h/4h, port 4175)~~ (70f3293)
- ~~Cute-first proposal, Desire's take on the hook~~ (fa55c3c); KC picked the Meadow start POC (bce01c0)
- ~~#88 story progression~~: proposal (c234798); KC chose story B, decided D176
- ~~**j. D175 second-batch fixes:** j1 keep-a-plant lock lines, j2 seed and Busy wings lines, j3 Undo on planting, Hive button words, bee flies off~~ (276d6b3); spot-check (a221ac0) and fixes J1–J4 (5e42de7)
- ~~#90 goals and ramp: targets and options (9ed812e, 23204ce), ramp sim (3a75d0c)~~; carried into #91
- ~~Arthur's phase-4 spot-check fixes P1, P2, focus ring on hover, #197 words~~ (5131c2f)
- ~~**h and i (D174):** the sunflower goes to a Hive being built, option E (gift 16 💧, start 30)~~ (edf37f2)
- ~~Play build tab reads "Garden · Play"~~ (6b23a1b) · ~~Manny on call, Devin keeps e2e green~~ (d3f44e9)
- ~~#89 dry well: proposal (5375ccf, 659036f), goals confirmed (0afbd2d), sims (52761f3, 2cee15d)~~; decided D174
- ~~**Play build batch b–g:** researcher badge, #199 rail emoji, water glint, signs take the next coin seed and one green (#198, #61), chapter mark (screen places), D171's Bees and Boxes gates~~ (743cd89)
- ~~**Play build batch a:** Manny's #193 focus back to the plot, #195 focus rings, #197 Clear plot blocked look, #194 no lift on a locked book~~ (23a3845)
- ~~Arthur's phase-4 visual spec (D170 items 4–9)~~ (66ff886); decided D173
- ~~The play build shows how long the save has been going (playtest notes)~~ (1f080e5)
- ~~D172 triage of the first pass; bugs #198, #199 logged~~ (3002881)
- ~~**Tester: first full pass** (D70, D169 item 3f): `npm run e2e`, 19 flows plus axe~~ (ddd3700); bugs #193–#197 triaged, #62 and #191 verified Fixed
- ~~KC's phase-4 playtest notes recorded~~ (6900cde); triaged D170
- ~~**D138 calendar rerun after B part 1, plus the Bees / Boxes gate checks**~~ (8149894); decided D171
- ~~Artist spot-check: the Almanac shelf and B's screens~~ (e3085ad) · ~~its must-fixes S1–S3 (3-line result, lock link tap area, ring-only glow) and touch-safe link hover~~ (0eeb0c8)
- ~~Bees knob and Boxes timing proposal (B item 5)~~ (faa2e7b); decided D171
- ~~**Phase-3 spot-check fixes F1–F6** (sign on look, sign margin, hidden emoji, link label, glyph token, toast at plot)~~ (4ae9f7d). F7 in Next session.
- ~~D168, D169, bug #192~~ (8f3b01e) · ~~agents named~~ (2a59174)
- ~~**B, part 1: herbs behind a flag, going to seed gives lavender only, the Bees / Boxes gate hook** (D166, D167)~~ (c5e89da). Edge cases: D168. Tester in the first pass.
- ~~#88 story-led progression proposal~~ (c234798); waits on KC
- ~~`npm run play`: a build with no dev tools on port 4173, for KC's real-time play~~ (8705373)
- ~~PM review of mechanic density~~ (da39244); decided D166, D167
- ~~Phase-3 artist spot-check and its fix list F1–F7~~ (3ea953a); fixes in Now item 2 (F7 Next session)
- ~~**D165 the Hybrids seed tab**~~ (eedc46d; name and icon are placeholders). Tester in the first pass.
- ~~**The Almanac shelf** (D132, D144 item 6)~~ (dd820e8). Artist spot-check in Now item 3; tester in the first pass.
- ~~A seed tab's More sign goes once you have every seed of that kind (hybrids and parked plants don't count)~~ (dec0200)
- ~~**Playtest phase 3 batch** (D155's four items, D159, D160, D162, D164 one sign per seed tab with the faded next flower, the Nursery sign, #191 seed heads in the stuck guard)~~ (ebc5f1e; words c82970b). Artist spot-check not on record (Now, item 1); tester in the first pass.
- ~~Phase-2 artist spot-check and its fixes~~ (ded2dfc)
- ~~**Playtest phase 2 batch** (D147–D151, D153, D154): one Resting state, Pollinate blocked unless awake with one partner box, the Nursery, moving to the Meadow, herb pot placing and Snip with Undo, perk lines and the rose keep heart, desktop panel scroll, bar glint, the D154 calls~~ (dc5244e). Notes in [D161](open-questions.md). Spot-check fixes in ded2dfc; tester in the first pass.
- ~~D157 the hybrid crop at D129's numbers, 1 h · 💧 64 · sells 380~~ (d88284f; the superseded db91734 came first) · ~~D156 real time by default~~ (2a55cc2)
- ~~Bugs #187–#190 and the garden name at 360px~~ (a813d70) · ~~#188 one-line Meadow head, herb subline, Dig up line~~ (dd83c3e). Tester verifies in the first pass.
- ~~Playtest phase 1 batch: D139–D141, D143, D144 items 1–5, D146 (Soil 2 at 5 🍯 + 4 📖), artist spot-check fixes~~ (5e0d019; artist words 2984fe1)
- ~~**D29 slice 1** (D75–D77, D130, D131): v24 save and the Bees knobs (3360813), the Almanac's two Bees rows (0215292), going to seed rules and UI with #51's seed puff (9fb02da, 354c25c), 📦 Boxes (ced522e), copy sweep and dev tools (7e026e7); artist spot-check (a236da9) and its must-fixes (6c7aab7)~~. **No tester pass yet**: in the first full pass (Now, item 3).
- ~~#186 / D126 the bee flies between rooted parents; the clearing is a nursery~~ (8532bdb; spec a9c3c51)
- ~~#67 the researcher chip, option A~~ (a00976e; spot-check 71ae2de, fixes 5f4c48d)
- ~~#29 a hash URL per place~~ (dfa7dc4)
- ~~Tutorial follow-ups 2–6~~ (3239c63)
- ~~D130 reruns~~ (5b27818, c9896ee) · ~~D29 slice 1 build plan, D131~~ (06ecbb2)
- ~~Playtest 2026-12-10: `Adds 6 more plots to your garden`~~ (3b0fc7a). [Playtest](playtest-2026-12-10.md)
- ~~D127 `🌳 Rooted` on the rooted subline~~ (3ad5aba) · ~~D126 / #186 decided~~ (7356908; build in Next session)
- ~~Phone tab bar, D120 (#180, #62)~~: options (de933e2), spec (0b81c44), build (0b41d43, c338b2e, 11d1aeb), artist spot-check fix (14e904e), developer's calls (2c60ca9). Tester's tab steps in the first pass.
- ~~KC batch 19: #181 / D121 the coin bar goes, #182 / D122 `−1 🫜 seed`~~ (c81b1df) · ~~#185 = #178~~ (97f4e3a) · ~~#183 + #184 designer's pass~~ (41ac9ad; KC decides #64)
- ~~Glossary batch: D106–D109, D112–D114, D118 (#155–#158, #160 A, #166–#171, #172, #173, #174, #177)~~ (5615768)
- ~~KC batch 18: #175 / D115 re-roll fix~~ (3e988e6) · ~~#176 muted ripening 🎁~~ (62a1dca) · ~~#178 / D116 dev panel outside tap, #179 / D117 Learn row~~ (97f4e3a) · ~~#63 (a) a line plant shows whose personality it shares~~ (aa7251f)
- ~~KC batch 17 looks: #163 coin bar on the packet edge~~ (8b4eda3; then retired by D121) · ~~#164 / D110 rocky plots~~ (4a56f88, round 2 9191fc7) · ~~#165 / #60 keep mark Q2~~ (cab4928, 0f6f575)
- ~~KC batch 16: #153 / D100~~ (4835752) · ~~#154 / D101~~ (9c49fcb) · ~~#159 / D102~~ (61f6e5d) · ~~#161 + #162 / D103~~ (852482d)
- ~~Test 2 build: pairing and the hatch, D104, D105, D111~~ (df7786a, 4d73913, 07db597, d51360b; presets 29713b6); played and ended, D123
- ~~KC batch 15: #143 / D89 (c0941e6), #144 / D93 (a567460), #147 / D90 (b115cb0), #149 / D91 (d62be20), #152 / D92 (87f0e41), care hidden D95 (93d3498), #141 (6c23e90), #138 + #146 (91a766e), #148 (649e704), #137 / D94 (61be21e), #136 / D99 plot ladder (4d4aece), #150 (6bca899), #145 / D98 rename in place (7262492)~~ · ~~full copy sweep~~ (b1bb992, c74d36c, 3fdd348, 5079df3)
- ~~#56 Veggies label → kind tabs; spec batch #94, #101, #106 / #115, #99 / #114a~~ (2ac0dab) · ~~#38 mid-game coin runs, D80 prices~~ (ddf64a3, 7679210, ee4b39f)
- ~~KC batch 13 easy wins #118, #119, #122, #124~~ (af1b254) · ~~Meadow tweaks D78, D79, D82~~ (40b3ac0) · ~~Meadow look D81~~ (9f20a18)
- ~~KC batch 14: #131 / D84~~ (53229b9) · ~~#134 / D86~~ (f034d1d, glow fix 58921c8) · ~~#132 / D85~~ (ad05345) · ~~#130 / D87 dev presets~~ (8b3f0b2) · ~~#127 / D83~~ (bf6d799) · ~~#128~~ (0e23560) · ~~#133~~ (318b386) · ~~#135 / #54 case and punctuation~~ (2aca752)
- ~~#41 clear-plot tile timer gap~~ (fc230a5) · ~~#43, #57, #59 one tile anatomy~~ (2a7ffc9) · ~~#45 + #55 short seeds stay selectable, D36~~ (aae60fa) · ~~#53 start with 1 🪙, D35~~ (5bbd5d7) · ~~#54 callout durations~~ (22da881) · ~~#61 next seed only in its own tab, D39~~ (9d3fdfd)
- ~~#40 selected packet halo~~ (807c066) · ~~#44 builder chip, asleep / working~~ (48281ed) · ~~#46 clearing opens details, D37~~ (6e3b9a5) · ~~#47 popover pointer~~ (5715350, 8628c80) · ~~#48 plot hover~~ (c29427c) · ~~#58 random colours clear of the soil~~ (d1c2f09)
- ~~#50, #62, #64 one lock line per place, D40 links~~ (b17784a) · ~~#51 place links, Well/Almanac shortcuts~~ (9aec1be) · ~~#66 locked land opens details, D41~~ (7da9461) · ~~#69 clear tag by tile width~~ (b282642)
- ~~#70, #77, #78 Hive label, New pills, D44~~ (4662e6b) · ~~#71 What to build, D45~~ (2971323) · ~~#72 water word fixed width~~ (49fc8cc) · ~~#73, #74, #75 👷 on builder jobs, D46~~ (e458877) · ~~#81 name field~~ (3424b9d, a0050e4)
- ~~#76 research-opened seeds show at once, D43~~ (edbd142; tester still verifies)
- ~~#42 desktop fit B, D47~~ (72f174f, 78e85a2, c7b5191, 7a64c7c) · ~~#42 🫜 phone check~~ (moot: D66 kept radish)
- ~~#79, #82–#87 speaking plants A, D50~~ (ea564bb, 1878f7c, 30a181b, 7de0eeb; spot-check fixes 6dcc2d1, incl. #83 gift labels) · ~~#36 watering 5 → 2 💧~~ (22c693c)
- ~~#89 herb pots M3 lite, D52~~ (2b12cc9, 463bc0b, 6f984b3) · ~~#92 no pot price on the herb card, D49~~ (463bc0b)
- ~~#32 strawberry S1 and hive 90 🪙, D54~~ (d0dd4bc, d834a25) · ~~#32 first-hour option A, D55~~ (52134b9) · ~~#49 first-hour stage~~ (D55)
- ~~#96 Meadow on the rail from the start, D56~~ (4aded09) · ~~#98, #104, #110~~ (d14bdd9) · ~~#102 harvest buttons, D59~~ (857df19) · ~~#107, #108, #109, D58~~ (2ee9285) · ~~requirement link hit area (artist spot-check)~~ (c24266f)
- ~~#97 Seeds rail detail line~~ (986a835) · ~~#100 no "sell a harvest", D57~~ (63359eb; one leftover is #114b) · ~~#103 What I can build, D60~~ (d75e957)
- ~~Tutorial: artist spec~~ (a284415) · ~~simulator check of D64~~ (1159b5c)
- ~~The three-crop tutorial, D61–D66~~ (13620e7; artist spot-check, no must-fix, e0f0211) · ~~#111 Meadow lock line, D68 · #112 rail order, D67~~ (13620e7) · ~~#114b callout drops "Sell a harvest"~~ (a88efed) · ~~#113 `Regrow`~~ (ab62e7f) · ~~artist specs #94, #101, #106, #99~~ (0601a47; build in Now)
- ~~#68 / D42 D29 brief waits for test 1~~: test 1 ended (D69); the brief moved to Now
- ~~**Play test 1**~~ ended 2026-12-10 (KC: "worth continuing", D69)
