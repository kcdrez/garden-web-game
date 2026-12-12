# ▶ Pick up here

The one current handoff note: what's built, what's next, and KC's open questions. **Read this, not the whole
decision log.** Kept by Paige. **Replace it each run; never stack old notes below** (git history keeps them; notes up to
885d85d are in [archive/pick-up-history.md](archive/pick-up-history.md)). Keep it under about 60 lines.

## Pick up here (2026-12-11, PM, main at 1dcce27)

**Where things stand (for a fresh session):** **batch 1 is committed (1dcce27)**: the stage ladder and the opening's
pace (D263). KC answered #114-#116 ([D265](open-questions.md)): tending sends one helper, an untended pest seen and
left leaves a mark, the cascade is later as story (with a Stretch item for a mechanical cascade). Items 4-8 below stand
(D264). The [slice brief](briefs/2026-12-11-first-session-slice.md) batches 3-4 are rewritten.

**What's first next (PM calls, KC can override; the [backlog](backlog.md) Now order):**
1. **Devin, batch 2:** sun or shade at leaves; "what they love" at the bud. Small. **Unblocked.**
2. **Devin, batch 3:** pests, the helper, the slowdown, marks. **Medium-large** (grew from medium because of the marks;
   split off 3b if needed).
3. **Devin, batch 4:** thirst. **Then KC plays** (fresh save, either core).
4. **Held:** the real-day core comparison (D240), until the slice is played.

**Reminders:** the Meadow dev servers are build-and-preview, so restart them after every change: `npm run meadow:dev`
(port 4176, slow core) and `npm run meadow:bloom:dev` (port 4178, bloom core). Never touch KC's 5173. Push with KC's
personal token (CLAUDE.md, Git: `GH_TOKEN=$(gh auth token --user kcdrez)`; never `gh auth switch`).

**KC's open questions** (current copy, in KC's format): none waiting on KC.

Decided for you, override if you want

1. **Can pests land while you're away? (#112, D264)**
   - **a.** Yes, by stage, the same away or here: your "ideally b"; Desire withdrew "only while open"
   - **b.** Other options considered: only while open (rewards closing the game, your point)

2. **How often, and how long does tending take? (D264)**
   - **a.** One pest per stage at most, on one stage in two (~every 70 s early), cap 3; one helper, 10-15 s early, then a tenth of the stage; 10 / 22 / 36%; tending only restores normal pace
   - **b.** Other options considered: every stage (~35 s, whack-a-mole); a 30 s tend (queues on return); two helpers (only helps hourly players)

3. **When does an untended pest go? (D264)**
   - **a.** When its stage ends: a return only ever has the current stage's pest
   - **b.** Other options considered: at the bloom (a backlog on return)

4. **Tools paid with game currency? (D264, #111)**
   - **a.** Wait for the long game: they bring a currency back
   - **b.** Other options considered: as the helper's upgrade now (a currency before the loop needs one)

5. **Is the second sprout 10 s or 15 s? (#113)**
   - **a.** 15 s, as built in batch 1 `[PLACEHOLDER: #113]`: felt ~5 s, so "growth isn't linear" lands
   - **b.** Other options considered: your rough 10 s (felt for 0 s)

**Waiting on KC's feel from play:** B's slice, after batch 4. A glance that the bee flies (80de51d).
