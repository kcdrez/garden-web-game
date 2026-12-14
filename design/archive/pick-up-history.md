# Pick-up notes (history)

Superseded handoff notes, moved from `open-questions.md` on 2026-12-12. Newest first. Read only when tracing how a call was made.

### Pick-up notes at c52b851 (history; superseded by the note above)

**Correction (PM, 2026-12-11, at 885d85d):** #112 is closed by D264 (pests by stage, away or here); batches 3–4 below
wait on #114–#116. Batch 1 is in build, not committed.

**Correction (PM, 2026-12-11, at c52b851):** nothing built since 80de51d. Since 7b319ff: Desmond revised B's pests
(d46327c), Simon ran the first session (c52b851), Paige scoped B's slice into four Devin batches (D263,
[slice brief](../briefs/2026-12-11-first-session-slice.md)). The note below's items 1–3 are done.

**What's first next (PM calls, KC can override; the [backlog](../backlog.md) Now order):**
1. **Devin, batch 1:** the stage ladder (sprout → leaves → bud → bloom, counted from the sprout, nothing before the
   name, friend 1 blooms 6 s after the name) + the elder's pick opens at once + flights 10 s / 2:30 / 3 min. Medium.
2. **Devin, batch 2:** sun or shade at leaves; "what they love" at the bud. Small.
3. **Devin, batch 3:** the slowdown (10 / 22 / 36%, cap 3) + aphids with the ladybug. Medium.
4. **Devin, batch 4:** thirst at 20 s into the bud, a fact. Small. **Then KC plays** (fresh save, either core).
5. **Held:** the real-day core comparison (D240), until the slice is played.

**KC's open questions** (current copy, in KC's format):

1. **Can pests land while you're away? (#112)**
   - **a.** No, only while the game is open: a returner never finds a slowed friend (recommended; built this way)
   - **b.** Yes, any time, up to the cap of 3

2. **Is the second sprout 10 s or 15 s? (#113)**
   - **a.** 15 s: a typical player feels ~5 s of it, so "growth isn't linear" lands (recommended; built this way)
   - **b.** 10 s, your rough number: felt for 0 s, Plum's later stages teach it instead

Decided for you, override if you want

3. **How B's slice is built (D263)?**
   - **a.** Four small batches: stage ladder + pace; stage moments; aphids + slowdown; thirst. Then you play
   - **b.** Other options considered: one big build (no checkpoints if the slowdown math grows)

4. **Which mid-bud moment fills Plum's 40 s bud (D263)?**
   - **a.** Thirst at 20 s in: Simon's run needs one, and it reuses the pest engine
   - **b.** Other options considered: the wish (new writing per personality before you've felt care); both (more than a thin slice)

5. **Do stages count from the sprout or the name (D263)?**
   - **a.** From the sprout, as Simon modelled; nothing lands before the name
   - **b.** Other options considered: from the name (every friend ~8 s later; the 3rd bloom slips past 5:00)

6. **Earlier calls still standing:** pest guardrails (floor, cap, tending never faster, friend 1 pest-free); the tools
   monetization row removed (D262); cascades in Stretch (D259).

**Waiting on KC's feel from play:** B's slice, after batch 4. A glance that the bee flies (80de51d).

### Pick-up notes at 7b319ff (history; superseded by the note above)

**Correction (PM, 2026-12-11, at 7b319ff):** nothing built since 80de51d. Designed: Desmond's first session and care
(7b319ff). KC answered it: **B, tend them while they grow, with C next** (D257); bloomed friends count (D258); **pests
slow, never pause** (D259, KC's call, bends F4 softly); F1–F6 stand (D260); Desmond's decided-for-you items stand
(D261); tools are paid with game currency, not money (D262, corrects D256 item 4). #109 and #110 are closed. The note
below's item 2 is done; its KC questions are answered.

**What's first next (PM calls, KC can override; the [backlog](../backlog.md) Now order):**
1. **Desmond:** revise B's pests in the [proposal](../proposals/2026-12-11-first-session-and-care.md) for D259: kinds
   (weeds, grubs, aphids, one or two non-bug ones), the slowdown curve (slightly more than linear, with a floor), a cap
   per raise, when pests arrive, what tending gives (the keepsake stays). Small.
2. **Simon:** already modelling a slowdown variant (`tools/progression/firstSession.ts`); runs B with Desmond's
   numbers, steps-away profile included (a returner must find a slower friend, never a stalled one).
3. **Paige:** scope the thin slice of B for Devin (Desmond's slice: the stage ladder for friends 2–4 with name, shape
   and "what they love", the instant elder's seed, name-then-bloom, flights 10 s / 2:30 / 3 min, one pest kind with
   the ladybug, slowdown per D259). Likely medium: split into 1–2 item builds.
4. **Held:** the real-day core comparison (D240), until B's slice is played.

**KC's open questions** (current copy, in KC's format):

1. None waiting on KC right now. Next to KC: Simon's run on B's pests, if it shows a returner finds a friend that
   feels stalled.

Decided for you, override if you want

2. **Pest guardrails under D259?**
   - **a.** A floor on the slowdown, a cap on pests per raise, tending restores the normal pace (never faster), friend 1 pest-free (keeps "slows, never pauses" true for players who step away)
   - **b.** Other options considered: no cap (a day away could pile pests into a near-pause, which D259 rules out)

3. **The monetization row for tools?**
   - **a.** Removed: it came from reading tools as paid with money; paid speed-ups keep their own row (D262)
   - **b.** Other options considered: keep it (misattributes KC's idea)

4. **Cascading pest effects (a parent's infection, a colour nudge)?**
   - **a.** Stretch, as KC's idea with his min-max concern; back with the long game (D259)
   - **b.** Other options considered: in B's slice (too big; the colour nudge is the min-max lever KC doesn't want)

**Waiting on KC's feel from play:** B's thin slice, once built. A glance that the bee flies (80de51d).

### Pick-up notes at 80de51d (history; superseded by the note above)

**Correction (PM, 2026-12-11, at 80de51d):** since bf33757, built: the fast opening and leaves cut (3d0e2dc), both
cores and the `meadow-bloom` modes (fa9ecb9, d42c212), #207, #208, D251 (8337677, c8258e7, 55cfb9b), and option A's
opening (9e8d53a, 3c90115). KC played option A: a rough step framework for the first session (#109, not decided), bug #209, "why do I care"
(#110). The older note's "after KC feels A, the real-day comparison" is replaced: the comparison waits on #110 (D256 item 6).

**What's first next (PM calls, KC can override; the [backlog](../backlog.md) Now order):**
1. ~~**Devin:** #209 (the bee stuck in the top-left corner)~~ → fixed (80de51d). No build queued until item 2 lands.
2. **Desmond:** [the first session and care](../briefs/2026-12-11-first-session-and-care.md) (#109 + #110 as one design):
   goals F1–F6 sharpened, then 2–4 options, each a whole timeline from step 0 to ~5 min in KC's format (his steps
   0–5 weighed, adjusted if needed). **Then Simon sims each timeline before anything is built** (KC, 2026-12-11):
   friends at 1, 3, 5 min and at the session's end, idle waiting, whether each step's lesson lands at its time. Then
   KC decides; Paige scopes a thin slice for Devin.
3. **Held:** the real-day core comparison (D240), until #110's direction is picked.

**KC's open questions** (current copy, in KC's format):

1. **Can a pest or neglect ever slow or pause a friend's growth?** (#110; the no-punishment promise)
   - **a.** No: care only adds, neglect costs nothing you had (recommended: keeps the promise; Desmond finds the stakes in what care gives)
   - **b.** Yes, softly: a pest pauses growth until tended, never harms (stakes, but a wait the game made)

2. **The brief's goals F1–F6 (each step teaches one thing; longer waits with more in them; growing up is a story; care, never punishment; fewer and each matters; breeding stays the game): do they stand?** ([brief](../briefs/2026-12-11-first-session-and-care.md))
   - **a.** Confirm, and Desmond designs inside them (recommended)
   - **b.** Change some (say which)

3. ~~**Pixel art in the late game (#106)?**~~ KC already answered (2026-12-11): "pixel art can wait". Later, with the long-game design; colour names for now.

Decided for you, override if you want

4. **Desmond's four early-activities picks (wildflowers lead, wildflower as a bee partner, shape next, drift on)?**
   - **a.** Withdrawn and folded into the new brief: shape the sprout fits "each stage something special"; visitors are the base for care (D256)
   - **b.** Other options considered: ask them as written (wildflowers as partners add pairings where you said "too many too fast")

5. **Tools that upgrade to make things faster?**
   - **a.** One option inside the design, not built; paying for speed stays with the monetization pass (D256)
   - **b.** Other options considered: build now (a speed lever while the timeline is still being set)

6. **The real-day comparison of the two cores (D240)?**
   - **a.** Waits until #110's direction is picked: a longer growth phase moves where the wait sits (D256)
   - **b.** Other options considered: play it now (tests a pacing likely to change)

7. **Until #109 is decided?**
   - **a.** Today's option A numbers stay; only the bee was fixed (80de51d; D256)

**Waiting on KC's feel from play:** nothing new until #109/#110's slice; a glance that the bee flies (80de51d).

### Pick-up notes at bf33757 (history; superseded by the note above)

**Correction (PM, 2026-12-11, at bf33757):** the trimmed Meadow dev panel is built (bf33757). KC picked the gift
trigger, **E1, a child blooms (D243)**, with Paige's picker line and loyal-player nudge, and confirmed the goals
N1–N6 (D244). Item 4 of the note below is half built (the dev panel); the gift is now ready to build.

**Update (PM, 2026-12-11):** KC played at 1×: the opening is too slow and the leaves are a fake timer. D245 (opening
numbers) and D246 (cut the leaves) go first.

**What's first next (PM calls, KC can override; the [backlog](../backlog.md) Now order):**
0. **Devin, one item, first:** the opening numbers and the leaves cut (D245, D246), in a worktree.
1. ~~**Simon:** slow clock vs bloom clock~~ → done (d12b4b6); test numbers D247 (Cbee) and D248 (A); D249 next-ready time.
2. ~~**Devin, small:** the earned gift (D243)~~ → built (469fcef).
3. **Devin, two small builds:** the core flag with A (D248) and Cbee (D247) plus the next-ready line (D249); then the
   `meadow-bloom` build mode with its own port, title and save keys (backlog item 2).
4. **KC plays one real day at 1× on each core**, side by side; Paige merges his notes; D239 comes back for a final pick.
5. **After the comparison:** batch C options (personality effects D234, the send-off D235), #102, #103; new kinds.

**KC's open questions** (current copy, in KC's format):

1. **Pixel art in the late game (#106): is it the late game, and does "looks like" compare names or exact colours?**
   - **a.** Later, with the long-game design (D241); names for now (recommended: not blocking)
   - **b.** Decide now

Decided for you, override if you want

2. **Can a loyal player (only ever pairing with their picked elder) miss the other gifts?**
   - **a.** After the 3rd pairing with a gift unearned, the gardener points at that elder once; no forced gift (D243)
   - **b.** Other options considered: a gift that arrives anyway after N pairings (back to waiting, your concern); no nudge (a quiet dead end)

3. **How does a player know a pairing counts toward a gift?**
   - **a.** The picker says "Counts for Linden's gift" before the bee flies (D243)
   - **b.** Other options considered: only the bundle's text (easy to miss at the moment of choosing)

4. **The bloom clock for your real day: where does the wait sit?**
   - **a.** On the hive: each bee rests after a flight (0, 0, 0, then 5 min, 30 min, 1 h, 4 h); friends don't rest (D247). Simon: friends resting alone can't hold, since new friends arrive rested
   - **b.** Other options considered: friends rest, as first written (the Meadow grows without limit); both rest (two waits stacked). Whether a resting bee feels like an energy system is yours to judge on the day

5. **The slow clock for your real day?**
   - **a.** Today's build with the fast opening, and each bee's ladder going on to 30 min, 1 h, 2 h, 4 h (D248)
   - **b.** Other options considered: today's 15-min top (not really a slow clock)

6. **Knowing when to come back?**
   - **a.** The row's summary line shows the next thing ready, as a countdown or a clock time ("next bee home at 14:20"), under both cores (D249)
   - **b.** Other options considered: a push notification (later, with web push)

**Update (PM, 2026-12-11, at 2348c76):** #208 and D251 are built (c8258e7, 55cfb9b). KC answered #108 (D252–D255):
targets to play (he leans 2–3 friends at 5 min), the open tap only where it reveals, the bloom on its own, no cap,
Introduce after A. **Now:** Devin builds option A's numbers + the tap changes (D253); Desmond drafts transient early
activities (KC: crops gave flow because they came and went). The real-day comparison (D240) follows KC's feel of A.

**Waiting on KC's feel from play:** option A's opening; then one real day on each core (D240).

### Pick-up notes at 8f43cfd (history; superseded by the note above)

**Correction (PM, 2026-12-11, at 8f43cfd):** since e3fe8ae, built: one place (245e675 rules, e7ce968 UI) and the
"looks like" mark + elder names (cea4e83); designed: the earned-gift revision (4912d92) with Simon's E1 vs E2 (91da950)
and Desmond's [rethink from play](../proposals/2026-12-11-rethink-from-play.md) (8f43cfd). KC answered the rethink:
**the bloom clock, provisionally (D239)**, decided after a model and a real day on each core (D240); discovery and
family lead (D241); neighbours late (D242). D233 is reworded and provisional. Items 1–2 of the note below are built.

**What's first next (PM calls, KC can override; the [backlog](../backlog.md) Now order):**
1. **Simon:** model the slow clock vs the bloom clock for all profiles (running); his output sets the bloom clock's
   numbers (rest length, pairing and raise times).
2. **Devin:** the bloom clock as a second Meadow core, switchable per build with its own save (see the backlog).
3. **KC plays one real day at 1× on each core**, side by side (two tabs, two saves); Paige merges his notes.
4. **Devin, small, in parallel with 1:** the earned gift (once KC picks the trigger) + the trimmed dev panel (P6).
5. **After the comparison:** batch C options (personality effects D234, the send-off D235), #102, #103, #106; new kinds.

**KC's open questions** (current copy, in KC's format):

1. **The elders' gift (D238): what earns it?**
   - **a.** A child of theirs blooms (E1; recommended: Simon shows a grandchild only spreads the gifts for slow players, so the simpler rule wins)
   - **b.** A grandchild of theirs blooms (E2)
   - **c.** You ask for it, in the pod, when you pair with them (E3)

2. **The rethink's goals N1–N6 (replacing batch C's G1, G2 and G8): do they stand?** ([link](../proposals/2026-12-11-rethink-from-play.md))
   - **a.** Confirm as drafted (recommended; they match your answers)
   - **b.** Change some (say which)

3. **Pixel art in the late game (#106): is it the late game, and does "looks like" compare names or exact colours?**
   - **a.** Later, with the long-game design; names for now (recommended: not blocking)
   - **b.** Decide now

Decided for you, override if you want

4. **How do you play both cores for a real day?**
   - **a.** Two Meadow builds side by side, each with its own save and tab title (slow clock as today; bloom clock new), played the same day
   - **b.** Other options considered: a dev toggle in one save (switching mid-save muddies the feel); one core after the other (doubles the calendar)

5. **Pollination time by generation (#107)?**
   - **a.** Folded into the core comparison (D240); today's per-bee ladder until then
   - **b.** Other options considered: by generation alone (Simon: more than doubles near-twins)

**Waiting on KC's feel from play:** one real day on each core.

### Pick-up notes at e3fe8ae (history; superseded by the note above)

**Correction (PM, 2026-12-11, at e3fe8ae):** KC answered his open questions: D233 rhythm, D234 personality, D235 a
friend leaves only by choice, D236 one-place calls confirmed, D237 elder names, **D238 the gift is earned (overrides
D230)**; #106 pixel art and #107 pollination by generation are new. Simon's one-place runs 0–2 are in (e3fe8ae). Devin
built one place, part 1 (3ecebe8, in a worktree; D232 rulings).

**What's first next (PM calls, KC can override; the [backlog](../backlog.md) Now order):**
1. **Devin: finish one place** (D225, D227–D229, D232, #206).
2. **Devin, next small build:** the "looks like" mark (D231) + the elder names (D237). D230's timer is dropped.
3. **Desmond, short revision:** the earned gift (D238): what earns it (a grandchild?), shown from the start; Simon checks
   it doesn't land all three primaries in the first sitting. Then Devin builds it.
4. **KC confirms batch C's goals** ([link](../proposals/2026-12-11-batch-c-goals.md)); then Desmond's options: personality
   effects (D234), the send-off (D235), #102, #103, #106.
5. **Desmond:** new plant kinds' unlock routes (D217 amendment, #94).
6. **Phone preview** only when KC tests on his phone. Alpha #65–#71 parked.

**KC's open questions** (current copy, in KC's format):

1. **Batch C goals: do the drafted goals, targets and non-goals stand?** ([link](../proposals/2026-12-11-batch-c-goals.md))
   - **a.** Confirm as drafted, now with your rhythm, personality and send-off answers folded in (recommended)
   - **b.** Change some (say which)

2. **Pollination time by generation (P8, #107): which rule?**
   - **a.** Keep today's per-bee ladder (recommended: Simon's run shows by-generation alone more than doubles near-twins)
   - **b.** The longer of the bee's and the generation's (safe, but barely different from today)
   - **c.** By generation only

3. **The elders' gift (D238): is this enough to solve your concerns?** (after Desmond's short revision)
   - **a.** Earned when a grandchild of that elder blooms, with each elder's bundle saying so from the start (recommended draft, pending Desmond and Simon)
   - **b.** Earned when one of their children blooms (faster; all three primaries likely in the first sitting)

4. **Pixel art in the late game (#106): is it the late game, and does "looks like" compare names or exact colours?**
   - **a.** Later, with batch C; names for now (recommended: not blocking)
   - **b.** Decide now

Decided for you, override if you want

5. **Elder names in the stock list?**
   - **a.** No tree names or titles join the stock names, so the elders always stand out (D237)
   - **b.** Other options considered: none

6. **One place, Part 1 details (D232)?**
   - **a.** The row keeps bee-departure order; drifting is offered on the pod card before planting, even for an all-alike pod (first friend and gifts excepted); the raise ladder counts friends as they're raised; the stowaway goes at the row's end
   - **b.** Other options considered: a ~10 s drift window after planting (too short to be a choice)

**Waiting on KC's feel from play:** real timers; one place once built.

### Pick-up notes at 2396f0a, after the pod-build notes (history; superseded by the note above)

**Correction (PM, 2026-12-11):** Desmond's [pod-build notes](../proposals/2026-12-11-pod-build-notes.md) are in; Paige
called P7 B (D230) and P5 A (D231); P8's variants are in Simon's run 1. Devin is building one place (D225 + D227–D229
+ #206); Simon runs run 0.

**What's first next (PM calls, KC can override; the [backlog](../backlog.md) Now order):**
1. **Devin: one place** (D225 + D227 + D228 + D229 + #206), in build.
2. **Simon:** run 0, then run 1 (A-flat vs A-early; P8 per bee / by generation / the longer).
3. **Devin, next small build:** the elders' gift ripens in view (D230) + the "looks like" mark (D231).
4. **Devin, small build after:** KC's elder names (P2, once picked) + a trimmed Meadow dev panel (P6).
5. **KC answers** the questions below; then Desmond's batch C options (#97, #101, #102, #103).
6. **Desmond:** new plant kinds' unlock routes (D217 amendment, #94), after the timing pass.

**KC's open questions** (current copy, in KC's format):

1. **Elder names (P2): which set?**
   - **a.** Old Rowan, Old Linden, Old Yew (recommended: old trees plus a title; garden-native, and clearly not stock)
   - **b.** Marlowe, Ellery, Winslow (old family names)
   - **c.** Rubra, Aurea, Caerulea (seed-packet Latin)
   - **d.** Hollis the Ninth, Ellery the Fourth, Ashby the Twelfth (the long line)

2. **Rhythm (batch C Q1, #97): after the first session, what's the game's pace?**
   - **a.** A few real decisions, then leave and look forward to coming back (recommended; the first hour stays dense, D227)
   - **b.** Stay active: many short timers, 30-minute-plus sessions

3. **Personality's job (batch C Q2, #97): what is personality for?**
   - **a.** Who they are, plus one small visible inherited effect each, so planners care too (recommended)
   - **b.** A full bred trait you plan around
   - **c.** Voice and story only

4. **Can a friend ever leave the Meadow (batch C Q3, #101, #102)?**
   - **a.** Only by your choice, as a happy send-off, after we see whether "let them all drift" and the "looks like" mark are enough (recommended)
   - **b.** Never; solve space and sameness by grouping

5. **Pollination time (P8): after Simon's run 1, which rule?**
   - **a.** The longer of the bee's rung and the generation's (Desmond's lean, pending the sim)
   - **b.** Per bee only (today)
   - **c.** By generation only (KC's idea; risks cheap first-generation twins)

Decided for you, override if you want

6. **The elders' 4-hour gift (P7): how does it arrive?**
   - **a.** It ripens in view in the row ("Linden's gift · ripe in 4 h") and opens like a pod (D230): open-tab players get it too
   - **b.** Other options considered: a present found on return (open-tab players never "return"); earned when one of theirs blooms (a real fork; say if you want it)

7. **Repeat pairings, "10 plain reds" (P5)?**
   - **a.** Mark them "looks like Thimble", never refuse; "let them all drift" is the brake (D231)
   - **b.** Other options considered: a currency (none until a successor earns one); "you already have that" (punishes curiosity); a wider colour wiggle (hides the cause)

8. **A second bee before you can use it (P1)?**
   - **a.** Bees come only when usable: the fewer of the schedule and your bloomed friends; you start with one (D229)
   - **b.** Other options considered: keep two at the start (the unusable slot you felt)

9. **Where seedlings grow (D219)?**
   - **a.** One place: the cradle row on the Meadow, leaves on their own, no tab bar (D225)
   - **b.** Other options considered: planted among the family (needs a drawn Meadow; kept for the UI pass); the bed moved over (a second fixed limit)

**Waiting on KC's feel from play:** real timers; one place once built. Alpha #65–#71 parked.

### Pick-up notes at 2396f0a, before the pod-build notes (history; superseded by the note above)

**Correction (PM, 2026-12-11, at 2396f0a):** the two-copy model and the pod are built (7867e07); D225–D229 decided;
KC played the pod build (P1–P9, [quick check](../playtests/2026-12-11-first-friend-quick-check.md)). Devin is building one
place (D225) in a worktree; Simon runs run 0 (D226) in parallel.

**What's first next (PM calls, KC can override; the [backlog](../backlog.md) Now order):**
1. **Devin: one place** (D225 + D227 raise ladder + D228 let them all drift + **D229 bees only when usable** +
   **#206 the pick plants the stowaway too**); [brief](../briefs/2026-12-11-one-place.md).
2. **Simon:** run 0 (with D229), then run 1 (A-flat vs A-early; generation-based pairing time as a variant, P8).
3. **Desmond, small:** three formal elder names (P2); the G1 seed as a foreshadowed present (P7).
4. **Devin, small (after 1):** the elder names; trim the Meadow builds' dev panel (P6).
5. **KC answers batch C's goals** (below); then Desmond's options for #97, #101, #102 (with P5), #103.
6. **Desmond:** new plant kinds' unlock routes and second-kind rules (D217 amendment, #94), after the timing pass.

**KC's open questions, each with Paige's recommendation** (current copy for the main session):
1. **Rhythm (batch C Q1, #97):** after the first session, "a few real decisions, then leave and look forward to coming
   back", or stay active? **Recommend:** the leave-and-return rhythm (the brainstorm's OGame-style timers, no
   punishment), with the first hour dense and watchable (D227). It also sets the raise ladder's top and the pairing
   ladder's top.
2. **Personality's job (batch C Q2, #97, K17, K21):** a trait you breed for, or who they are? **Recommend:** who they
   are first (voice, story), plus one small visible, inherited effect per personality so planners care too; options
   from Desmond after you confirm the goal. Real fork: personality as a full bred trait (more min-max, more design).
3. **Can a friend ever leave (batch C Q3, #101, #102, P5):** **Recommend:** only by your choice, as a happy send-off
   (never taken, never sold), and only after we see whether D228 (let a pod drift) and an "already in your Meadow" mark
   are enough. Real fork: no one ever leaves, and space is solved by grouping.
4. **Pollination time by generation (P8):** **Recommend:** wait for Simon's variant; by itself it makes
   first-generation pairings cheap forever and adds near-twins, so likely combined with the per-bee ladder.
5. **New plant kinds' unlock routes (D217 amendment):** later, after the timing pass; Desmond brings options.

**Waiting on KC's feel from play:** real timers; one place once built. Alpha #65–#71 parked.

### Pick-up notes at 9061f91 (history; superseded by the note above)

**Correction (PM, 2026-12-11, at 9061f91):** bees are built (B4-1, 9061f91); KC picked the pod and plain hides
patterns (D221, D222); Paige's pod calls are D223 (#105 settled). Items 1–2 of the note below are done or in build.
**Devin is building part 1 (the two-copy model, unit tests) now; Simon is running the timing pass.**

**What's first next (PM calls, KC can override; the [backlog](../backlog.md) Now order):**
1. ~~**Devin:** two-copy model, parts 1–2~~ → built (7867e07).
2. **Simon:** run 0 (D226) in parallel with Devin's D225 build; then run 1 (A-flat vs A-early).
3. **One place:** in build (D225 + D227 raise ladder + D228 let them all drift); (D225, the cradle row, leaves on their own, no tab bar); [brief](../briefs/2026-12-11-one-place.md)
   written; Devin builds it after the two-copy parts.
4. **Desmond:** new plant kinds' unlock routes and the second-kind rules (D217 amendment, #94), after the timing pass.
5. **Desmond, later round:** batch C (#97), #101, #102, #103.

**Waiting on KC (decisions):** the unlock routes (later), #97, #101, #102. Review of D170–D255 at the next real
playtest.
**Waiting on KC's feel from play:** real timers; the pod. Alpha #65–#71 parked.

### Pick-up notes at 04c543d (history; superseded by the note above)

**Correction (PM, 2026-12-11, at 04c543d):** since 7565ebd, built: **#204 + B2-1's words (e6420ef)** and **the
stowaway, D216 (04c543d)**; designed: **Desmond's two-copy patterns (fd65f77)**, KC's picks pending (C, the pod, vs B,
true odds; D1 vs D2, which copy shows). **Devin is building B4-1, bees, now.** KC amended D217: new plant kinds come
back high on the list as breeding stock. Items 1–3 of the note below are done or in build.

**What's first next (PM calls, KC can override; the [backlog](../backlog.md) Now order):**
1. **Devin:** finish B4-1, bees (D220).
2. **KC picks** from [two-copy patterns](../proposals/2026-12-11-two-copy-patterns.md): C vs B; D1 vs D2. Then Devin
   builds it in two parts (the model, then what shows).
3. **Desmond + Simon:** the timing and flow pass, starting once bees are built.
4. **Desmond + Arthur:** the one-place sketch (D219), then a brief.
5. **Desmond:** scope new plant kinds' unlock routes and the second-kind rules (D217 amendment, #94), after the timing
   pass; KC picks the routes.
6. **Desmond, later round:** batch C (#97), #101, #102, #103.

**Waiting on KC (decisions):** the two-copy picks (C/B, D1/D2); later the unlock routes, #97, #101, #102. Review of
D170–D220 at the next real playtest.
**Waiting on KC's feel from play:** real timers. Alpha #65–#71 parked.

### Pick-up notes at 7565ebd (history; superseded by the note above)

**Correction (PM, 2026-12-11, at 7565ebd):** Desmond revised batch B (a2fb07c) and KC answered it and the direction
check: **breeding is the game (D217)**, T2-a (D216), B1-3 explored with no B1-2 stepping stone (D218), one place
(D219), batch B's PM calls and #204 (D220). Items 2–3 of the note below are done; #204's cause is found (7565ebd).

**What's first next (PM calls, KC can override; the [backlog](../backlog.md) Now order):**
1. **Devin:** #204 (drop "New" on empty spots) + B2-1's words, one small batch.
2. **Devin:** T2-a, the stowaway (D216). Then B4-1, bees (D220).
3. **Desmond:** scope B1-3 (D218: the two-copy model; deterministic carriers vs true odds vs the pod as a Punnett
   square); #105 with it. Then one KC pick.
4. **Desmond + Simon:** timing and flow pass, once T2-a and bees are built.
5. **Desmond + Arthur:** a short sketch for one place (D219), then a brief.
6. **Desmond, later round:** batch C (#97), #101, #102, #103.

**Waiting on KC (decisions):** the B1-3 pick (after Desmond's scope); then #97, #101, #102. Review of D170–D220 at the
next real playtest.
**Waiting on KC's feel from play:** real timers. Alpha #65–#71 parked.

### Pick-up notes at 0a604ee (history; superseded by the note above)

**Correction (PM, 2026-12-11, at 0a604ee):** items 1–4 of the note below are built or written: D211 + #201 + More info
+ Sprout label (0429a45), batch A D212–D214 (95f36ce), Arthur's pollinate-mode note (88c4a32, pick pending), Desmond's
batch B (0a604ee, pending). KC played again (round 2, triage K21–K34 in the
[quick check](../playtests/2026-12-11-first-friend-quick-check.md)); his notes send batch B back to Desmond for a revision.

**What's first next (PM calls, KC can override; the [backlog](../backlog.md) Now order):**
1. **Devin:** #204, one item (the "New" tag after taking a seedling); check the stripe colour rule (K32).
2. **Desmond:** revise batch B (control without player math; honest expectations; T2 that never overrides a plan).
3. **KC, one round, at most three forks:** revised B1 / B2 (with T2's form), and the direction check: is breeding now
   the game, and do harvests come back (#95's leaning, #104)?
4. **Desmond + Simon:** the timing and flow pass, after KC's picks. KC plays the `meadow` build in real time meanwhile.
5. **Desmond, next round:** batch C (#97), #101, #102, #103.

**Waiting on KC (decisions):** item 3's round; then #97, #101, #102. Review of D170–D215 at the next real playtest.
**Waiting on KC's feel from play:** real timers (he has only fast-forwarded so far). Alpha #65–#71 parked.

### Pick-up notes at 5bbfac8, after KC's play (history; superseded by the note above)

**Correction (PM, 2026-12-11):** KC played the first-friend slice ([verbatim](../playtest-2026-12-10.md), "First-friend
slice play"), merged and triaged (K1–K17) in the [quick check](../playtests/2026-12-11-first-friend-quick-check.md). This
replaces my note an hour earlier: the staged opening is dropped and #200 is moot (D211), and T2's count stays 4 (D210
held). The slice is built (5bbfac8) without items 8 and 10. Arthur's spot-check and Simon's spots minute are in.

**What's first next (PM calls, KC can override; the [backlog](../backlog.md) Now order):**
1. **Devin:** the Meadow builds hide the seed shop, coins and water (D211).
2. **Devin, in build:** with D211, #201, an elder's empty More info, the "Sprout" label.
3. **Devin, next:** batch A (D212–D214, decided 2026-12-11): #203's partner check and busy shown, cancel a
   pollination, wrapped seeds you tap open. Doesn't wait for Arthur.
4. **Arthur:** pollinate-mode UX, cursory, no mocks (uses D212); later, the wrapped seed's ready look.
5. **Desmond, batch B** (fork for KC): patterns, #98.
6. **Desmond, batch C** (goals first, fork for KC): direction, #97.

**Waiting on KC (decisions):** #98 and #100 (after batch B's options), #97 (goals first, then options). Review of D170–D215
at the next real playtest.
**Waiting on KC's feel from play:** the slice after D211 and batch A; whether breeding looks is the core hook (#92);
what the larger game is (#95). Alpha #65–#71 parked.

### Pick-up notes at 5bbfac8, before KC's play (history; superseded by the note above)

**Correction (PM, 2026-12-11, at 5bbfac8):** the first-friend slice is built (5bbfac8) on the Meadow builds, without
item 8 (the staged opening) and item 10 (N1 Chat). Items 1, 2 and 4 of the note below are done: Paige's
[quick check](../playtests/2026-12-11-first-friend-quick-check.md), Arthur's
[spot-check](../ui/2026-12-11-first-friend-spotcheck.md) (corn + the hide build), Simon's
[spots minute](../sim/2026-12-11-spots-minute.md). T2's count → 5 (D210, unless KC's play says 4). KC is playing it now.

**What's first next (PM calls, KC can override; the [backlog](../backlog.md) Now order):**
1. **Merge KC's notes from today's play** with the quick check; Paige triages now vs punt.
2. **Devin: a small fix batch:** #200 (a friend's seedling priced as a crop), #201 (elders below the fold at the
   first choice), an elder's empty More info, the "Sprout" label, T2 count 5 (D210).
3. **Devin: the staged opening** (brief item 8), unless KC's notes say the open garden at the start didn't bother him.
4. **Phone preview for KC** from meadow-dev, with a fresh-save build note.

**Waiting on KC's feel from play:** the first-friend slice (does the first pick feel like yours; is the minute-4 cross
a plan; do the spots land, and at 4 or later); whether breeding looks is the core hook (#92); what the larger game is
(#95, D197).
**Waiting on KC (decisions):** none; review of D170–D210 at the next real playtest. Alpha #65–#71 parked.

### Pick-up notes at 363e558 (history; superseded by the note above)

**Correction (PM, 2026-12-11, at 363e558):** Desmond's round 4 is in (363e558) and KC answered it: D204–D209. F2 (pick
one elder; their own seed is your first friend), G1 for the other primaries (a tutorial-sake cost KC accepts), G3
tabled, T2 (the 4th pairing's seed brings spots), K4 with corn confirmed, plain × plain stays plain. Items 1–3's
"round 4 / KC picks / brief" below are done: the [slice brief](../briefs/2026-12-11-first-friend-slice.md) is written,
placeholders in #96. Nothing new is built since 3bda3c0.

**What's first next (PM calls, KC can override):**
1. **Devin builds the first-friend slice** ([brief](../briefs/2026-12-11-first-friend-slice.md)), Meadow builds only, in
   the brief's cut order; reports the minute the 4th pairing lands.
2. **Quick check:** Paige walks it at phone size; Arthur glances at the corn body. Paige adjusts T2's count if the
   spots land well under 10 min (brief, PM call 1).
3. **Phone preview for KC** (republish "Garden (preview)" from the meadow-dev build), with a build note (fresh save).
4. **Arthur: a quick spot-check of the hide build** (3bda3c0), not blocking.

**Waiting on KC's feel from play:** the first-friend slice (does the first pick feel like yours; is the minute-3 cross
a plan; do the spots land); whether breeding looks is the core hook (#92); what the larger game is (#95, D197).
**Waiting on KC (decisions):** none for this build; review of D170–D209 at the next real playtest. Simon: soon, not yet
(D192). Alpha #65–#71 parked.

### Pick-up notes at de6788d (history; superseded by the note above)

**Correction (PM, 2026-12-11, at de6788d):** Desmond's round 3 is in (de6788d) and KC answered it: D199–D203. KC
leans K4 (one kind in primaries, D199), wants the first friend to be a primary, not a blend (D200), leans PU2/PU3 at a
set time with a foreshadowing line (D202); primaries early stays open (D203). That needs **round 4** before the
brief. The order below replaces items 1–2 of the note that follows. Nothing new is built since 3bda3c0.

**What's first next (PM calls, KC can override):**
1. **Desmond: the first-friend slice, round 4** (in progress): K4 vs K1 (is the disconnect acceptable? D199); how the
   first friend is a primary while keeping the first choice (D200); all three primaries early without killing that
   choice (D203; PC2 worry, PC4 maybe); the spots moment at a set time with a foreshadowing line (D202).
2. **KC picks** from round 4.
3. **Paige writes the slice brief**, then **Devin builds**, Arthur spot-checks, KC plays.
4. **Arthur: a quick spot-check of the hide build** (3bda3c0), not blocking.

**Waiting on KC's feel from play:** whether breeding looks is the core hook (#92); what the larger game after breeding
is (#95, D197). **Waiting on KC (decisions):** round 4's picks; review of D170–D203 at the next real playtest.
Simon: soon, not yet (D192). Alpha #65–#71 parked.

### Pick-up notes at 3dfd93f (history; superseded by the note above)

**Correction (PM, 2026-12-11, at 3dfd93f):** Desmond's round 2 is in (3dfd93f) and KC answered it: D194–D198, #95
partly answered (D197). KC's start rethink (primaries, no patterns, maybe three kinds; D198) means **round 3** before
the brief. The order below replaces items 1–2 of the note that follows.

**What's first next (PM calls, KC can override):**
1. **Desmond: the first-friend slice, round 3**: the start per D198 (three primaries, no patterns, patterns a later
   unlock, primaries early and never locked; whether three kinds can work with O3 given the hybrid rule and #94), and
   whether round 2's ★ calls (Pip as late bloomer, spicy elder) still apply. S2 + S3 greetings (D194), Chat optional
   and cut first (D195), parent pairing allowed (D196) are settled.
2. **KC picks** from round 3.
3. **Paige writes the slice brief**, then **Devin builds**, Arthur spot-checks, KC plays.
4. **Arthur: a quick spot-check of the hide build** (3bda3c0), not blocking.

**Waiting on KC's feel from play:** whether breeding looks is the core hook (#92); what the larger game after breeding
is (#95, D197). **Waiting on KC (decisions):** round 3's picks; review of D170–D198 at the next real playtest.
Simon: soon, not yet (D192). Alpha #65–#71 parked.

### Pick-up notes at 696d683 (history; superseded by the note above)

**Correction (PM, 2026-12-11):** item 1 of the note below is built (the hide build, 3bda3c0), and Desmond's
first-friend proposal is in (86465b5). KC answered its forks: D189–D193; new open question #95.

**What's first next (PM calls, KC can override):**
1. **Desmond: the first-friend slice, round 2** (in progress): lead with O3 plus the hybrid fix and a "feel special"
   moment, O1 as fallback (D189); R2 raise as a placeholder (D190); P2 (D191); a smaller scope that keeps the door
   open to actions outside breeding (D193).
2. **KC confirms round 2.** Then Paige writes the slice brief, then Devin builds, Arthur spot-checks, KC plays.
3. **Arthur: a quick spot-check of the hide build** (3bda3c0), whenever convenient; not blocking.

**Waiting on KC's feel from play:** whether breeding looks is the core hook (#92) and whether breeding is the whole
game (#95), over real days. **Waiting on KC (decisions):** round 2's confirmation; review of D170–D193 at the next real
playtest. Simon: soon, not yet (D192). Alpha #65–#71 parked.

### Pick-up notes at 30f59b5 (history; superseded by the note above)

KC played the Meadow + Looks slice (meadow-dev, 467859c) and answered the
[feel-test sheet](../briefs/2026-12-11-feel-test-and-waiting-picks.md): D184–D188. **Correction (PM, 2026-12-11):** the
order at 7ee5ae2 below is done: the art spec (cc3ed83), the Looks slice (eb02506), Arthur's spot-check (24634a6, polish
6bfc30a) and KC's play.

**Built:** the Looks slice on the Meadow POC; the meadow-dev build with the dev panel (467859c).

**What's first next (PM calls, KC can override):**
1. **Devin: the hide build** (D185): hide the Awake switch, gifts, honey and research in the Meadow builds (in progress).
2. **Arthur: a quick spot-check** of the hide build (nothing left looks broken or orphaned). No art pass (D184).
3. **The first-friend slice:** Desmond designs it, with the first pollination (R2.5) and the huff (H1) (D186); then
   Devin builds.

**Waiting on KC's feel from play:** whether breeding looks is the core hook (#92), over real days. **Waiting on KC
(decisions):** review of D170–D188 at the next real playtest. Alpha #65–#71 parked.

### Pick-up notes at 7ee5ae2 (history; superseded by the note above)

The [backlog](../backlog.md) is the live list. **Correction (PM, 2026-12-10, at 7ee5ae2):** the order at 7675616 below
is done: the shorter waits are built (85d10b7, 259ca95; red/yellow/blue start bd42eed), round 2 is in (c2f752d,
Arthur's read 1179c51), and KC set the direction (D182). Pace and nursery spots: D183.

**Built:** the Meadow POC with the 10 s → 15 m ladder, a child grown in ≤ 2 min, the red/yellow/blue start.

**What's first next (PM calls, KC can override):**
1. **Arthur (small): the Looks slice's art spec**: 16 hue names, 6 pattern masks, the 3:1 lightness rule, the
   nursery spot looks ([brief](../briefs/2026-12-10-looks-slice.md)).
2. **Devin builds the Looks slice**: a kept child parents at once, everyone awake, 2→3→4 nursery spots on their own
   ladders, colour names, patterns and how they pass on, the look on the seed, the lineage line if cheap.
3. **Arthur spot-checks; KC plays it** (`npm run meadow`); the PM triages.

**Waiting on KC's feel from play:** whether breeding looks is the core hook; whether 15 m still feels too long with
more spots. **Waiting on KC (decisions):** #92's open round-2 picks (the huff, the currency, the first pollination);
review of D170–D183 at the next playtest.

### Pick-up notes at 7675616 (history; superseded by the note above)

**Correction (PM, 2026-12-10, at 7675616):** the order below at a4b61fa is
partly done: Desmond's goals and activities are in (ce23654), and KC picked first-week shape A (D179) and endgame E1
with a visible lineage (D180). KC's POC notes are triaged in D181.

**What's first next (PM calls, KC can override; replaces the list below):**
1. **In progress, Devin:** shorter POC waits (pairing ladder 10 s, 30 s, 1 m, 2 m, 5 m, 10 m, then 15 m repeating; the
   child's look shows quickly). Then KC keeps playing the POC.
2. **In progress, Desmond: #92 round 2:** breeding depth (colour, texture, dials, named hybrids), the reveal pacing, a
   spend currency, the "how rude, you left us" greeting checked against no-neglect. Breeding depth is a candidate core
   hook (KC hooked 3 minutes in); it widens the brief's scope.
3. **KC decides round 2**, including whether breeding depth is the core hook. Then the PM cuts the first #92 slice on
   the POC (shape A's opening, the lineage line) and Devin builds it.

**Waiting on KC:** round 2; review of D170–D181 at the next playtest.

### Pick-up notes at a4b61fa (history; partly superseded by the note above)

**Correction (PM, 2026-12-10, at a4b61fa):** the order at 5e42de7 below
(Desmond's core-loop proposal → KC decides #91 → B-1) is paused by #92 (D178), not next.

**KC's new vision is #92, a plant-friend game:** a master gardener offers three seeds, yours sprouts in minutes, gets a
name and talks; you feed it and do things with it; a second kind brings different activities; friends graduate to the
Meadow; then breeding, colours and personalities. [Brief](../briefs/2026-12-10-plant-friends.md). Core direction, so KC
decides. It pauses #91's build, story B (D176), the Hive and honey, the Almanac, herbs and #82 (D178).

**How KC works (2026-12-10):** KC reviews at the end or when a build is ready to test; the PM makes the team's calls
(logged, KC can override) and brings KC only core direction, monetization or a real disagreement.

**Built (on main):** everything in the backlog's Done, most recently the Meadow start POC (70f3293).

**KC's play build:** the Meadow start POC (`npm run meadow`, port 4175). Ports 4173/4174 are retired.

**What's first next (PM calls, KC can override):**
1. **KC plays the Meadow start POC** at real pace for 2–3 days; the PM triages notes (now vs punt).
2. **Desmond: #92 goals and activities** (goals first, then 2–4 options with one bold), side by side with step 1.
3. **KC decides #92**, then the PM cuts a thin slice on top of the POC and Devin builds it.
Nothing else is queued for Devin. Manny stays on call.

**Waiting on KC:** #92 (once Desmond's goals and activities are in); review of D170–D178 at the next playtest. Still
open from before: Grown stage, colour, endless garden; alpha #65–#68, parked by KC; the D88 looks on main.

### Pick-up notes at 5e42de7 (history; superseded by the note above)

The [backlog](../backlog.md) is the live list. **Correction (PM, 2026-12-10, at 5e42de7):** the "first next" list at
825dc53 is built through step 3 (h and i edf37f2; j 276d6b3; spot-check fixes 5131c2f, 5e42de7). Its steps 3–4
(Manny's second pass, the rebuild) now wait on #91 (D177).

**KC decided #88: story B (D176).** KC's concern with it is the core loop, now open question **#91**: a fast loop
from the first second that slows down progressively, in breadth and depth, tutorial included (this overturns #90's
restated R2). Story B's build waits on #91.

**How KC works (2026-12-10):** KC reviews at the end or when a build is ready to test; the PM makes the team's calls
(logged, KC can override) and brings KC only core direction, monetization or a real disagreement.

**Built (on main):** everything in the backlog's Done, most recently 5e42de7 (D175's j and its spot-check fixes).

**KC's play build:** still the one from c5e89da (port 4173); no rebuild until the core-loop slice (D177 item 3).

**What's first next (PM calls, KC can override):**
1. **Desmond: the core-loop proposal** ([brief](../briefs/2026-12-10-core-loop.md), goals first, then options). #82 folds
   into it (D177 item 2).
2. **Simon: the water-rhythm run finishes** as an input to that proposal, nothing built from it alone (D177 item 1).
3. **KC decides #91**, then Desmond scopes story B act 1 (B-1) on that loop, then Devin builds the core-loop slice
   and B-1, and the next play build is that slice.
No build is queued for Devin until #91 is decided. Manny's second pass waits for the rework to settle.

**Waiting on KC:** #91 (once Desmond's goals and options are in); review of D170–D177 at the next playtest (D174
changes D18's start water, D175 item 8 amends D16). Still open from before: Grown stage, colour, endless garden;
alpha #65–#68, parked by KC; the D88 looks on main (#174, #181, #185).

### Pick-up notes at 825dc53 (history; superseded by the note above)

The [backlog](../backlog.md) is the live list. **Correction (PM, 2026-12-10, at 2cee15d):** the batch's steps a–g are
built: Manny's bugs (23a3845) and Arthur's spec plus D171's gates (743cd89). #89 is decided as D174 (team pick).
Earlier: D172, the save age and Arthur's spec (3002881, 1f080e5, 66ff886); D169's order all done.

**How KC works now (2026-12-10):** "do whatever the group thinks best. so much iteration ill just review at the end or
when its ready to test". The PM makes the team's calls (logged, KC can override) and brings KC only core direction,
monetization or a real disagreement. KC reviews D170–D175 at the next playtest.

**Built (on main):** everything in the backlog's Done, most recently 743cd89 (phase-4 batch, steps b–g).

**KC is playing (D166, option D):** the play build (port 4173) from c5e89da, frozen until the rebuild below.

**What's first next (PM calls, KC can override):**
1. **Devin, in build now:** h, the sunflower goes to the Hive once it's started (D174 item 3), and i, option E: gift
   water 16, start water 30 (D174 items 1–2).
   **Added by D175 (2026-12-10, at 825dc53):** the flower button's 🍯 icon goes with h; batch j (j1 the Let it stay
   lock line, j2 corn's and the knob's words, j3 Undo on planting) comes after Arthur's fixes, before Manny's pass.
2. **Arthur's spot-check fixes** (his check of b–g is running), then of h's Hive slot, and words for j1–j3.
3. **Devin builds j**, then **Manny's second pass** (D172's list plus h, i and j), then the PM triages.
4. **Rebuild the play build for KC** (a fresh save: E changes the first session). The main session sets the tab title.
In parallel: Simon's D174 confirm run (E 16 / start 30 with the pick; the tapper's 0/16 explained), then #90's wait
ladder. Desmond: #90's targets (goals first). Not blocking.

**For KC's review at the next playtest (not blocking):** D174 changes D18's start water 24 → 30; D175 item 8 amends
D16 (Undo on planting); D170–D175 overall.

**Waiting on KC:**
- Feel, from the real-time play (D), and of E on the rebuilt play build.
- **#88 with #90, one decision, put to KC with the rebuild** (D175 item 1; question in #90). The story proposal
  recommends story B, act 1 as the next playtest. Core direction; it reopens D26,
  D32, D76, D160, D29's seeding and the built seeding code, and Grown's job (story B's trick vs G2's first seeds).
- Still open from before: Grown stage, colour, endless garden (history below, items 1–3); alpha #65–#68, parked by KC;
  the D88 looks on main (#174, #181, #185).

**Design lane:** #90 goals and the ramp (Desmond's targets, Simon's ladder; brief 2026-12-10-goals-and-ramp), #82 the
Well's ladder and batch size (reopened by D174, now with KC's "batches on the Well"; after KC plays E), #55 care,
D29 slice 2's questions (#50, #52, #86, Heirloom vs line seeds, lettuce's parent), #87 when the second hybrid is scoped.

### Pick-up notes at 66ff886 (history; superseded by the note above)

**What was first next then:** the play build batch a–i (a–g now built, 23a3845, 743cd89; h and i in build), Arthur's
spot-check, Manny's second pass; #89 and the Hive wait in design (now D174). **Waiting on KC then:** whether #89 may
reopen #82 (KC: yes).

### Pick-up notes at dec0200 (history; superseded by the note above)

**In build then:** the Almanac shelf. **Order then (D158, D165):** finish the shelf and spot-check it and the phase-3
batch; D165 the Hybrids tab; the tester's first full pass. **Waiting on KC then:** play slice 1 on purpose (going to
seed, Boxes, the Bees knobs; became D166's real-time play); after the phase-2 build, whether Eager / Rooted / Awake
still stall, and the snip's worth (#85, now parked). Decisions: Grown stage, colour, endless garden, alpha (parked),
the Well #82 (parked).

### Pick-up notes at 3ad5aba (history; superseded by the note above)

Everything is committed; work since 3ad5aba is on branch `claude/focused-wright-wx1os2`, waiting on KC to merge it to `main`. The [backlog](../backlog.md) is the live list; this is the summary.

**Waiting on KC at session end (2026-12-10, branch ahead of main by 4 design commits, nothing running):**
1. Grown stage ([proposal](../proposals/2026-12-10-grown-stage.md)): option "First seeds" (recommended), G1, G3 or G4; then
   the name, Mature 🌿 (recommended) or Flowering 🌼 (D136).
2. Colour ([analysis](../proposals/2026-12-10-colour-system.md)): identity or breeding goal; cosmetic or worth something;
   how many things may change a plant's colour. Plus: blendColour avoids the soil colour vs #58, and one name for the
   care "hue nudge" (it changes shade).
3. Endless garden ([sim](../sim/2026-12-10-endless-garden.md), D135): ×1.3 per plot only works if water grows with land;
   designer to pick Well levels past 12 with refill vs water per fenced area, then rerun ×1.2 / ×1.25 / ×1.3.
4. Merge the branch to main.
5. Play test 2026-12-10, phase 1 (D137). **All answered 2026-12-10:** the spread target is C (D138; the simulator
   now tests number levers against it); the about line, not a toggle (D139); lock lines, wallet popovers and the tab
   title as recommended (D140–D142); `Need N 🪙` leaves the Seeds rail (D143); the artist's audit as recommended
   (D144, incl. the Almanac shelf, the same layout D132 picked for the research tree). **Build now (D145, KC):** the
   playtest batch before D29 slice 1; the Almanac shelf after slice 1; the tab title Next session. The Well's first
   upgrade is parked by KC (#82, waits on D138's sim runs).
6. Play test 2026-12-10, phase 2 (triaged 2026-12-10, [backlog](../backlog.md)): bugs #187 / #188 go to the developer's
   next batch; the PM's five calls are #83 ([brief](../briefs/2026-12-10-playtest-phase2.md)). **KC answered the
   designer's and the artist's options (2026-12-10):** D147–D151, all as recommended except one rest state (D148, its
   word `Resting`, D153), the Nursery is the clearing (D149), and the herb's Snip (D150, its value open as #85, sim
   running). Bugs #189 (desktop sticky offset) and #190 (pot tap targets) are fixed in the working tree. The PM's calls
   #83 are all accepted (D154). Phase 3 triaged (D155, PM call): one small batch after D29 slice 1, two items
   punted. Low-priority chore: the code cleanup
   of "mother" and other old words (D152, Stretch).
7. KC's "hybrids should be more cost, more reward" (2026-12-10): already KC's D129; the built crop goes to D129's
   1 h · 💧 64 · 380 now, other hybrids follow when built (D157, PM call).

**KC is reviewing the open questions one by one (2026-12-10).** Built or decided questions were struck through first (PM audit). Today's fresh items for KC: the research tree layout (A/B/C), "counts not chances", D130's S3 change (it amends text KC approved in D129), the artist's seed puff and the bee's route, and merging the branch.

**Alpha launch (KC intent, 2026-12-10): brief written; parked by KC (2026-12-10: "ignore alpha launch action steps rn").**
[Brief](../briefs/2026-12-10-alpha-launch.md). KC decides #65 (repo is public on GitHub), #66 (the URL is
permanent for saves), #67 (save policy), #68 (analytics), then #69–#71 (dev flag, feedback link,
player-insights agent). PM call D125: after KC settles #65–#68, in two waves (the tutorial is built and played); backlog Next session.

**Built since the last pick-up (the old notes here had fallen behind):** test 2 (played and ended, D123), all of KC
batches 16–19's build lists, the glossary batch (5615768), #181 / #182 (c81b1df), #178 / #179 (97f4e3a), the phone tab
bar (D120; 0b41d43, c338b2e, 11d1aeb, spot-check 14e904e) and D127 (3ad5aba). Commits in the backlog's Done.
- **What's next (D124, D128):** D29 slice 1 is next in the build lane but waits on the simulator's Run 1 (D77) and the
  artist's seed head (#51), then the PM's build scope. Meanwhile the developer takes the ready items in backlog Now
  (tutorial follow-ups 2–6, #29 hash URLs, #67 researcher chip); the tester runs the first full pass now.
  *(Update 2026-12-10: Run 1 and #51 landed, #29 and #67 are built, D131 scoped slice 1 and its step 4 is built, 354c25c.)*
- **For KC:** ~~#64~~ (decided, D129; D130's S3 change is for KC to see), ~~#65–#68~~ (parked), and the
  D88 looks on main (#174 switch, #181 packets and job box, #185 dev panel).
- **Design lane:** #55 care (game designer), #186 / D126 the bee's path (artist, then Next session's build).

### Earlier pick-up notes (history; superseded by the backlog)

**KC feedback batch 14 (2026-12-10, laptop, a89a852): triaged as #127–#135** (end of
`design/ui/2026-12-09-kc-feedback-l3.md`). New: D83 (a fruit's pick pours its drink in the same tap; designer
confirms first), D84 (Seeds rail drops the price), D85 (`Send flowers`), D86 (a busy builder chip glows its job),
D87 (dev presets), D88 (a twice-reported fix closes only with a screenshot KC has seen); questions #53 (**for KC**:
which part of What I can build isn't centred) and #54 (writing rules, artist).
- **Easy wins (developer, Now):** #131, #134 now; #132 and #130's presets right after the D78/D79/D82 merge
  (`places.ts` overlap; the Meadow preset needs D78/D79). Exact changes in the feedback log's build list.
- **Artist, after Meadow B's spec:** one-liners #128 (👷 at button height) and #133 (the short packet's bar on the
  bottom edge), then #54's rules and audit. **Game designer:** D83's quick confirm (with the artist on the 💧 words).
- **For KC:** nothing open from batch 14 (#53 closed 2026-12-10).

**Play test 1 is over (KC, 2026-12-10, D69):** "meadow is good. Needs some tweaking but worth continuing."
The tutorial (D61–D66) is built (13620e7) and spot-checked with no must-fix (e0f0211); batch 12's #111–#114b
and #113 are built (13620e7, a88efed, ab62e7f). The [plan](../plans/2026-12-09-bplus-playable-test.md) is updated.
- **What's next (D70):** build lane: easy wins and specced Now items → the Meadow tweaks (#120–#126) → test 2
  (pairing and the hatch) → play test 2 → the D29 slice. Design lane, in parallel: the D29 slice
  [brief](../briefs/2026-12-10-d29-progression-slice.md) is written (Draft). Slice 1 = lavender and clover from Go
  to seed, 📦 Boxes on the Hive, the Bees chapter as % knobs; Soil, Water and Herbs wait (D75, PM). The game
  designer reconciles it after the #45–#47 pass (Go to seed vs Let it stay vs line seeds, #50; the seeding cost;
  when Go to seed opens after the tutorial). Built after play test 2. No Almanac v2 polish (D42).
  **Slice 1 scoped (PM, 2026-12-10):** the designer's [proposal](../proposals/2026-12-10-d29-slice-1.md) is taken as
  D76 (two verbs, result-first button with no 🌾, opens at the first honey, costs the harvest and plot time) and
  D77 (Bees L1 front-loaded, pending the simulator's Run 1, which also checks Boxes' hold). Open: #51 (seed head
  look, artist), #52 (slice 2 flags), #50 now a slice 2 question. Nothing for KC in slice 1. Still design only;
  the build stays after play test 2.
- **The tester's first full pass runs now** on main (test 1 flow + tutorial); its bugs are triaged before test 2 starts.
- **KC feedback batch 13 (#116–#126)**, triaged at the end of `design/ui/2026-12-09-kc-feedback-l3.md`. New:
  D71 (no not-allowed cursor), D72 (a hive harvest doesn't open the Hive; the rail entry shows the arrival),
  D73 (a rooted plant's state line always shows), D74 (Undo unchanged); questions #45 ("drinking"), #46 (care
  as a choice), #47 (the near-full pouch), #48 (test 2 scope, **for KC**), #49 (the Meadow's look).
  - **Easy wins (developer, Now):** #118, #119, #122, #124, exact changes in the feedback log's build list.
  - **Game designer, one pass (Now, design):** #45, #46, #47. **Artist (Now, design):** #49 (with #121), before test 2.
  - **Next session:** #116's arrival moment on the Hive rail entry (artist).
- **For KC:** #48 (does test 2 include Grown influence, or pairing and the hatch only? PM lean: hatch only).
- **Still uncommitted on main:** the simulator's mid-game coin runs (`design/sim/2026-12-09-midgame-coins.md`,
  `tools/progression/midgame-coins.ts`); check they finished, then commit.
- **Waiting on KC's feel from play:** the tutorial (three lessons? the gift's 💧 on the sunflower? the bee? Hive
  first or plots first?). After slice 1's build: whether peas losing their one-tap sell until clover (D76) grates.

**KC feedback batch 12 (2026-12-10): triaged as #111–#115** (end of
`design/ui/2026-12-09-kc-feedback-l3.md`). New: D67 (rail in unlock order, Meadow last), D68 (Meadow
lock line in everyday words). Easy wins for the developer: #111, #112, #114b (drop the callout's "Sell a
harvest" sub), on the tutorial branch or right after it (same `places.ts`). Artist: #113 (fruit row label,
lean `Regrow`), #114a = #99 (now unblocked from #34), #115 = #106.

**Backlog audited against git (PM, 2026-12-10).** It was stale: most of batches 5–11 were built. Built
items moved to backlog **Done** with commits. Found never built though approved: **#56** (Veggies label
that becomes tabs, KC settled) and **#88** (hover tip vs callout); both in Now after the tutorial.
**#67** researcher chip (KC picked A) is next session. #60 dropped: S1 made Dig up reachable. The tester
has never run: one full pass after the tutorial.

**Tutorial spec done (artist, 2026-12-10, a284415):** `design/ui/2026-12-10-tutorial.md` with mockups;
4 new tokens listed in the guide, not yet in `theme.css`; developer must hide `↩ Return` on the gift seed.
The gardener's line is a placeholder for the PM. Next: the developer builds it.

**Still running at the end of the session:** the simulator's mid-game coin runs R1–R4 (`design/sim/2026-12-09-midgame-coins.md`,
`tools/progression/midgame-coins.ts`). Commit whatever they left, then check whether they finished.

**The three-crop tutorial (KC, 2026-12-10; built 13620e7, spot-checked e0f0211).** D61 (lettuce out), D62 (radish → carrot →
pumpkin, veggies only; the gardener's gift 🌻 + 1 💧; the Hive opens on its bloom; D6 restored, D8
superseded, D14 amended, D20 reworded), and PM calls D63 (peas on the 2-min row), D64 (plots 3–4
open at the tutorial's end), D65 (the Hive shown coming; the first bloom never sells in one tap).
[Brief](../briefs/2026-12-10-tutorial.md).
- **First next:** the artist specs the gardener's moment, gift, bloom bee, first-bloom tap, Hive
  lock line + price and the held plots; then the developer builds (order in backlog Now).
- **Decided:** D66, KC keeps radish, carrot and pumpkin, with the gift line about bees (#42).
  #43 placeholders, judged in play. D64 confirmed by the sim (no pumpkin stall).
- **Later:** #44, KC's worry that seeds after the pumpkin feel like a step down (with crop-mix).
- **Waiting on KC's feel from play:** does it read as three lessons; does the gift's 💧 go on the
  sunflower; does the bee land; do you keep the Hive's coins.
- **Later:** T4 (crop jobs, the early refill rate) runs with the crop-mix stage, after KC has
  played the tutorial.

**KC feedback batch 11 (2026-12-09, main d834a25):** #94–#110, triaged in
`design/ui/2026-12-09-kc-feedback-l3.md`. New: D56 (Meadow in the rail from the start, locked),
D57 (KC: need lines drop "sell a harvest"; supersedes #93), D58 (Almanac buttons stay and say why,
one Hive link), D59 (KC: harvest buttons drop the leading icon), D60 ("What to build" head in the
builder's voice); questions #40 (build details say each fact once) and #41 (one look for coin-short
seeds, with #34). KC: "merge in the easy wins right away."
- **Easy wins now** (no collision with the pot branch): #96, #98, #102, #104, #107–#110.
- **Right after the pot branch merges:** #97, #100, #103 (developer); #94, #101 (D48), #106
  (artist spec first, then developer).
- **Next session:** #95 boulder stripes, #105 link-glow padding (artist); #99 with #34.

**Latest (2026-12-09, KC's calls on pots, coins and fruit)**
- **Built:** first-hour option A numbers (D55, 52134b9): onion 14 💧, lettuce sells 7, carrot 20.
- **First next (Now, in order):** finish speaking plants option A (D50); then the pots build, M3
  lite (D52): the builder makes pots, loose pots wait by the bed, pick up / set down, the free
  first pot with Herbs 1, prices 150 → 1,200 🪙 (cap is a placeholder, #39), times 5 → 15 → 30 min.
  The developer builds; the UI designer specs the loose-pot spot first.
- **In progress:** the strawberry sim (D54: S1, a drink per berry, and the hive at 95 🪙; builds
  without another KC call if the sim supports it) and the mid-game coins question (D53, #38:
  designer proposes sink prices, simulator tests them; numbers first). Target (KC, 2026-12-09):
  after week 1 coins and builder time both bind and alternate by play style; horizon about day 30–35.
- **Waiting on KC's feel from play:** speaking plants A and the free pot, once built.

**Where things stand**
- **B+ playable test 1** (`design/plans/2026-12-09-bplus-playable-test.md`): every build step is
  done (0–6, plus the Undo toast). 186 tests pass. **Save version 20** (fresh start). Phone
  preview: the private page "Garden (preview)" is current as of the Undo toast + clover commit;
  rebuild with `npx vite build --base=./ --outDir <scratch>` and republish after each change.
- **Built 2026-12-10:**
  - D32 (R16): 📖 notes and 💛 Let it stay open with the first Soil/Water level; Soil 1 / Water 1
    take 1 h; sunflower 2 🍯.
  - D33: clover's hive time 45 s → 20 s (the stay-and-watch flower).
  - Seed card **B** (Plant / Get, a minus on every cost, repicks "free", no "have N" when short,
    "well too small").
  - Step 6 line seeds (take 3 seeds instead of a ripe gift, pouch 5, personality bonus + colour).
  - #39 option A: the Meadow's ripe gifts as a "🎁 N ready" chip inside its rail entry.
  - Undo toast tightened (it was already built; these notes had been stale): short copy, two bugs.
- **Sims 2026-12-10:** R16 currency timing (`design/sim/2026-12-09-bplus-currency-timing.md`, with
  an erratum) and sunflower vs lavender (`design/sim/2026-12-10-sunflower-vs-lavender.md`):
  lavender is not dominated (it wins per hive slot for quick leavers); no change for test 1.
- The style guide was synced to the build (seed card B, the minus rule, no Harvest-to bar, name
  pill, Meadow rail chip).

**Ready for KC**
1. ~~**Phone toast placement**~~ → decided (KC, 2026-12-11: B), built, see commit cc21519. Originally (UI designer, done): `design/ui/2026-12-10-toast-placement.md`; start
   with `design/ui/mockups/toast-placement-board.png`. Options: A pinned under the top bar (fails:
   covers the plot just acted on), B just under the acted-on plot (needs JS, moves around), **C a
   52px seam between the bed and the dock (recommended)**, CSS-only, with the exact CSS in the doc.
   C uses CSS anchor positioning (Chromium and Safari 26+; Firefox unconfirmed; falls back to
   today's bottom position). **KC rejected C** (2026-12-10: no permanent white space for an
   occasional toast; a gap that opens only on demand would make the UI jump). A fails too.
   Next: KC chooses B, or asks the UI designer for a no-reserved-space option (e.g. Undo on the
   plot or pot itself for 4 s).

**KC's calls (2026-12-11)**
- Toast placement: **B** (just under the acted-on plot) for now; KC will judge it in play.
- Line-seed defaults (below) stand for now; KC will judge them in play.
- Hybrid questions: delegated to the game designer to work through.
- #29 routing: **(b)**, hash URL per place, built after play test 1 as the PM recommended.
- Older threads: parked, to come back to.

**KC feedback batch 5 (2026-12-11, on the test 1 build d2b98eb):** #40–#56, triaged by the PM in
`design/ui/2026-12-09-kc-feedback-l3.md`; buckets in [backlog.md](../backlog.md). New: D35 (start
with 1 🪙, KC), D36 and D37 (PM, KC can override), questions #30–#32. D35–D37 settled by KC 2026-12-11.

**KC's answers (2026-12-11):** D35 was KC's own idea (no confirm needed). D36 stands for now; KC
will think on it more. D37 yes. D38 yes, one tap; KC found Dig up, so #60 drops to Stretch (PM
may still send it to the UI designer). D39 stands (not disputed). #58: narrow only the *random*
colour ranges (wild plants, the personality roll); colours a player deliberately breeds for
(line seeds, hybrid blends) must stay reachable, even close to the soil.

**KC's calls on the mocks (2026-12-11):** #42 desktop fit: **option B** (seeds become a place),
over the UI designer's A; KC: you never use a place and the seeds at the same time. UI designer
asked to list which earlier decisions B breaks and test that assumption. #44: the walking builder
is "eventually, possibly" (Stretch). This iteration: a hybrid chip, a builder emoji asleep when
idle and visibly working (a simple bounce) during a build; real sprite later. Who the builder is
(probably a new character) is not decided yet.

**KC's calls (2026-12-11, later):** researcher chip **option A** (a second hanging tag on phone,
a second chip on desktop; `design/ui/2026-12-11-researcher-chip.md`). Researcher identity stays
open for art polish; lean master gardener. For now any emoji person distinct from the builder's 👷.
#56: KC, PM and UI designer agree: a plain "🥕 Veggies" heading from the start that turns into
kind tabs when a second kind arrives (KC had meant this all along).

**KC's answers (2026-12-11, batch 8 round):** #70 plain (D44 stands). #71 popover (D45 stands).
#42 option B with the UI designer's softening list (picked seed in the Seeds entry, line seeds pick
their line, desktop opens on Seeds, Seeds first, no auto-jump back, copy tweaks). #49 run the
first-hour economy sim now. #36 friends words: KC isn't sure about "friend" language in the game
at all (neither K1 nor K2); likes the bold V2 (the friend speaks) but wants mocks first; petals P2
(💧 Water, after the first friend's first gift); stages Young → Grown → Rooted for now (KC will try
it; "friend" vocabulary overall still in question); simulator checks whether watering is worth its
water. #75: the UI designer's "Then you can plant here".
Recorded (PM): D44 and D45 marked KC-confirmed; #42 B with its softening list is **D47** (KC
decision; #30 struck); #36 marked partly answered. Backlog: #42 B, the #49 sim, #36's decided parts
(P2, Young/Grown/Rooted), the V2 mocks and the watering sim move to Now.

**#37 pot time (KC, 2026-12-11):** KC leans **B** (a pot is a 👷 builder job), for consistency:
coins buy built things everywhere else, so an instant pot is the odd exception. Before deciding:
the simulator compares rising prices, builder job times and the designer's concerns; then the game
designer picks the best fit with KC's consistency point in mind.

**KC's calls (2026-12-11, speaking plants and more):** #36 V2 speaking plants: KC loves option B
(they speak in the garden) but it can be a stretch goal if too much; option A (voice in their
details) is the base. Naming in two beats. The softer napping line ("A nap in the sun. Your gift is
safe with me."). W1 wording with no "friend" on screen: yes. Watering 5 → 2 💧 (simulator): go
ahead if the game designer agrees. Pot time: KC asks whether 2 min is flat for every pot (it seems
negligible) or rises per pot; designer to answer.
Recorded (PM): **D50** (KC decision: A, two beats, softer napping, W1) and **D51** (PM, KC can
override: B goes to Stretch; A ships alone, its voice toast is the taste of B). #36 struck. Build
order in [backlog.md](../backlog.md) Now: the UI designer adds A to the style guide first, then the
developer builds W1 words + stages, P2 watering, the voice bubble with the 13 essential lines and
the napping line, then the voice toast.

**KC feedback batch 10 (2026-12-11, main 7f11aa4):** #93 (the coins need line names only
harvests), triaged in the same file: a copy tweak for the UI designer, polish batch (Next session).
One line, at most two sources, no seed refunds.

**#37 pot time (KC, 2026-12-11, after the sim):** pots are a 👷 builder job with **rising times
(2 → 5 → 15 → 30 min, capped) and rising costs** (a flat 50 🪙 becomes negligible). Pots must be
removable/rebuildable or movable (herbs too) if that isn't possible already. The free first pot with
Herbs 1 makes sense, but the simulator should confirm whether it matters.

**KC feedback batch 6 (2026-12-11):** #57–#61, triaged in the same file. New: D38 (a ready fruit
picks in one tap, Dig up made findable) and D39 (the "next" seed only in its own tab), both PM, KC
can override. Now: #57 + #59 (one tile anatomy for empty and ready plots, with #43) and #61 (next
seed). Next session: #58 (plant colours clear of the soil) and #60 (Dig up on fruits).

**KC feedback batch 7 (2026-12-11, build 48281ed):** #62–#69 (#69 is a PM review find), triaged in
`design/ui/2026-12-09-kc-feedback-l3.md`. New: D40 (links for anything you can go and get, first
mention only), D41 (taps on the bed open details; callouts only for failed taps), D42 (Almanac v2 is a
known placeholder until the D29 slice; KC's #68 memory is right), all PM, KC can override. Questions
#33 (Almanac lock line, GD + UI), #34 (where each kind's seeds come from, GD then UI), #35 (researcher
chip, UI + GD). #62, #64, #65, #66, #69 fold into the polish batch
(`design/ui/2026-12-11-polish-batch.md`).

**KC feedback batch 8 (2026-12-11, main 6a479b4):** #70–#87, triaged in the same file. New: D43
(research-opened seeds show at once; fixes "Herbs 1 researched, no Herbs tab", a bug from D39), D44
(the harvest choice says Hive; its New line stays unlinked), D45 (a free builder chip lists what the
builder can do; copy doesn't name the gesture), D46 (👷 marks anything that books the builder), all
PM, KC can override. Question #36 (friend copy and teaching, GD + UI, one pass for #79, #82–#87).
Now: D43 (developer) and #36 (design only). The rest folds into the polish batch (Next session).
Names moderation (#80) waits for anything players name being visible to others (Stretch).

**KC feedback batch 9 (2026-12-11, main 2b38663, herb pots):** #88–#92, triaged in the same file.
New: D48 (pots answer taps like the rest of the bed: details popover for growing/full pots; an
empty pot with no herb picked picks one, spends nothing) and D49 (an herb's seed card shows no pot
price; a missing pot is a need line, since planting never charges for one), both PM, KC can
override. Question #37 (should a pot take the builder's time? PM leans yes; KC picks after the game
designer's options). #88 (hover tip stacks on the callout) is a bug. All of it goes to the polish
batch (Next session); pots stay instant until #37 is decided.

**Next, in order**
1. ~~Toast placement B~~ built (cc21519), style guide synced (d2b98eb).
2. ~~**Test-1 friction fixes (Now, small):**~~ → built and spot-checked (b1ad522); #30 → D47, #31 built (48281ed). UI designer specs D36's short seed card and the callout
   time (#54) and one tile anatomy for empty and ready plots (#57/#59); developer builds #41, #43
   with #57/#59, D35 (#53), D36 (#45/#55), #54, D39 (#61); UI designer spot-checks.
   In parallel, design only: UI designer on #30 (desktop fit) and #31 (builder mock).
2b. ~~**Batch 8 (Now):**~~ → built (D43 edbd142; D50 speaking plants A, 7de0eeb, 6dcc2d1). ~~developer builds D43~~ built (edbd142); tester verifies it in step 3.
   #36: decided (D50, D51). UI designer adds A's spec to the style guide; then the developer
   builds W1 + stages, P2 watering, the voice bubble with its lines, the voice toast (order in
   backlog Now). Then the #49 first-hour sim (KC: now).
2c. ~~**#42 B (D47, Now, big):**~~ → built, see commits 72f174f, 78e85a2, c7b5191. UI designer writes B and its softening list into style guide §7 and
   `theme.css`; developer builds it after the #36 words. Say so if it grows past the desktop
   layout (phone must not change).
3. **Tester pass** (still not run as of 2026-12-10; lives in backlog Now, Tester) (now, per D70; one full Playwright pass, `e2e/`, bugs to `design/bugs.md`; PM triages), after
   step 2 so it tests the flow KC will play.
4. ~~**Play test 1 continues.**~~ Ended 2026-12-10 (D69). Was watching for: do you queue lavender before leaving (if never, try its
   hive time 4 → 3 min); do you use clover while waiting; does the no-flower honey path via friends
   feel too strong (fallback H2b, half honey gifts); first-friend delay after the hive; and (#49)
   which early crops you skip.
5. ~~After test 1: the D27 crop-mix pacing review~~ → first-hour stage done (D55); the later stages are in backlog Next session (after KC plays the tutorial). Originally: After test 1: the D27 crop-mix pacing review, now starting with the first hour (#32,
   [brief](../briefs/2026-12-10-crop-mix-pacing-review.md)).

**Open calls for KC (from line seeds; defaults are built)**
- A line crop asked to stay keeps her mother's personality (not the 50/50 roll). OK?
- A full pouch greys out the seed tap and her gift stays. A dug-up line seed returns to her pouch.
- A growing line crop shows only "Pumpkin", not whose line it is (small to add).
- Generous reads "bigger harvest" but means "sells for more"; reword?
- Placeholders: `LINE_SEEDS` (3 per tap, pouch 5, shift ±4° hue / ±3 sat and brightness,
  brightness bounded 25–90).

**Approved, queued**
- ~~#29 routing (b): a hash URL per place, after test 1 (KC, 2026-12-11).~~ Built (dfa7dc4).
- Hybrids: decided, D34 (KC, 2026-12-11). Test 2 builds radish × pumpkin only.

**UI designer leftovers**
- Line seeds in the style guide (still `[PLACEHOLDER: line seeds UI]`), and a spot-check of the
  built line packet, the "Or take 3 🎃 seeds" copy and the small face on the seed card.
- Spot-check seed card B as built.
- Dock mockups after the Harvest-to bar was removed (the style guide itself is synced).
- Tokens for raw rgb and px values (proposed names in style guide §3), and the text-field style.
- Pencil look, taller Meadow tile, 🌳 icon, and where ↩ Return sits.
- Hatched-plot look; colour contrast for pumpkins and sprouts.
- Flowers' hive time is no longer shown anywhere.
- Garden name is hidden on phone; a "New" tag for newly appeared seeds.

**PM leftovers**
- Record the D23/D25 revisions.
- ~~Queue the D27 crop-mix pacing review.~~ Queued 2026-12-10: [brief](../briefs/2026-12-10-crop-mix-pacing-review.md),
  backlog Next session, simulator runs it after play test 1.
- Later: late-game friend value (0.1–0.2× a plot) and casual players' honey share. These depend
  on the D29 well and hive; the built well upgrades capacity, but D29 upgrades flow.

**Older threads still open**
- Garden size long term (#12).
- D16 cancel for builds and research.
- Herbs weak early (#26).
- The built-game sim doesn't model fruits, herbs or notes (#25).

## Trimmed from pick-up-here.md 2026-12-13 (Paige)
Built-stretch detail (not yet on main then): elder voices bea6f45 (D301); gardener flavour lines ee7e6c2 (D300; placeholders in content/gardenerFlavour.ts: 90 s cooldown, 4 a visit, idle 60 s, toast up to 10 s); lens lines 289907f (D298, save v41; line after 3rd watering, plain friends with no pattern data stay quiet); treat errand 7d72355 (D296, save v42; cost 3 nectar, 60 s, 20 s nap, odds 50/35/15, dew find 3, nectar find 2; bee flies, 80de51d); blocking fix b73bd2f (overlay click-through, Dismiss in Tip row). Earlier: zone follow-ups c5098b2, 1086c88; quiet overlay 6bae050 (D295); bee batch 2; zones part 1; pests Nursery-only; D267 copy; dock + bubble; can state; bee voices; D276 sweep. Loose ends: stale tests (auto-bloom/bloomDue, rowView, golden, old wording/bee says, migrate, snapshots) wait until before alpha; Arthur didn't check pan-clear at column 3, long-run pest/dew copy, phone deselect, old "The gardener's" and "Nursery panel" copy; watch dock clipped at 1280, pest before friend named, clunky phone layout. Dev servers: meadow:dev 4176, meadow:bloom:dev 4178.
