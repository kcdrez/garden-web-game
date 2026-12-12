# ▶ Pick up here

The one current handoff note: what's built, what's next, and KC's open questions. **Read this, not the whole
decision log.** Kept by Paige. **Replace it each run; never stack old notes below** (git history keeps them; notes up to
885d85d are in [archive/pick-up-history.md](archive/pick-up-history.md)). Keep it under about 60 lines.

## Pick up here (2026-12-11, PM, at 885d85d)

**Where things stand (for a fresh session):** last build on main is 80de51d. **Devin is building batch 1** of B's
slice (the stage ladder + the opening's pace, D263) in `src/`; it is **not committed yet** (check `git status`: if
`src/game/stages.ts` and the raise/cradle changes are there, batch 1 is in progress or awaiting review/commit). Since
c52b851, designed only: Desire's "Tending that isn't a chore" (f2cd162, in the
[proposal](proposals/2026-12-11-first-session-and-care.md)) answering KC's pest notes
([his words](playtest-2026-12-10.md), "Pests and tending"), and Simon's [pest tending run](sim/2026-12-11-pest-tending.md)
(885d85d). D264 records "pests by stage, away or here" and Simon's numbers; #112 is closed. The
[slice brief](briefs/2026-12-11-first-session-slice.md)'s batches 3–4 are out of date until KC answers 1–3 below.

**What's first next (PM calls, KC can override; the [backlog](backlog.md) Now order):**
1. **Devin, batch 1 (in progress):** finish, unit + e2e green; read the diff for SRP; main session commits and pushes.
2. **Devin, batch 2:** sun or shade at leaves; "what they love" at the bud. Small. Not blocked.
3. **Paige, once KC answers 1–3 below:** rewrite batches 3–4 in the slice brief (tending per #114, marks per #115, D264's
   by-stage pests, pests leave at their stage's end, the helper). Size likely grows from medium if T3's marks are in:
   say so before it starts.
4. **Devin, batches 3–4:** pests + the slowdown + the helper; thirst. **Then KC plays** (fresh save, either core).
5. **Held:** the real-day core comparison (D240), until the slice is played.

**Reminders:** the Meadow dev servers are build-and-preview, so restart them after every change: `npm run meadow:dev`
(port 4176, slow core) and `npm run meadow:bloom:dev` (port 4178, bloom core). Never touch KC's 5173. Push with KC's
personal token (CLAUDE.md, Git: `GH_TOKEN=$(gh auth token --user kcdrez)`; never `gh auth switch`).

**KC's open questions** (current copy, in KC's format):

1. **How is a pest tended? (#114)**
   - **a.** Let it be or tend it; tending sends one helper, busy for a while; untended leaves a mark (recommended)
   - **b.** The helper only; pests are just a problem
   - **c.** One walk-round per visit

2. **Does an untended pest leave anything after its stage? (#115)**
   - **a.** A mark of what they lived through, only for a pest you saw and left; seen, never inherited, never colour or odds (recommended)
   - **b.** Nothing; pests just leave

3. **The cascade: a parent's untended pest gives the child one extra care moment at the start? (#116)**
   - **a.** Later, as story, no slowdown (recommended)
   - **b.** With the pest batches
   - **c.** No

Decided for you, override if you want

4. **Can pests land while you're away? (#112, D264)**
   - **a.** Yes, by stage, the same away or here: your "ideally b"; Desire withdrew "only while open"
   - **b.** Other options considered: only while open (rewards closing the game, your point)

5. **How often, and how long does tending take? (D264)**
   - **a.** One pest per stage at most, on one stage in two (~every 70 s early), cap 3; one helper, 10–15 s early, then a tenth of the stage; 10 / 22 / 36%; tending only restores normal pace
   - **b.** Other options considered: every stage (~35 s, whack-a-mole); a 30 s tend (queues on return); two helpers (only helps hourly players)

6. **When does an untended pest go? (D264)**
   - **a.** When its stage ends: a return only ever has the current stage's pest (and yes, nothing lasts today, as you asked)
   - **b.** Other options considered: at the bloom (a backlog on return)

7. **Tools paid with game currency? (D264, #111)**
   - **a.** Wait for the long game: they bring a currency back
   - **b.** Other options considered: as the helper's upgrade now (a currency before the loop needs one)

8. **Is the second sprout 10 s or 15 s? (#113)**
   - **a.** 15 s, as built in batch 1 `[PLACEHOLDER: #113]`: felt ~5 s, so "growth isn't linear" lands
   - **b.** Other options considered: your rough 10 s (felt for 0 s)

**Waiting on KC's feel from play:** B's slice, after batch 4. A glance that the bee flies (80de51d).
