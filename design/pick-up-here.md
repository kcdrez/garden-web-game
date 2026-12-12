# ▶ Pick up here

The one current handoff note: what's built, what's next, and KC's open questions. **Read this, not the whole
decision log.** Kept by Paige. **Replace it each run; never stack old notes below** (git history keeps them; notes up to
885d85d are in [archive/pick-up-history.md](archive/pick-up-history.md)). Keep it under about 60 lines.

## Pick up here (2026-12-12, end of batch, PM, branch claude/intelligent-cori-wc665h; KC merges to main)

**Built (not yet on main):** bee batch 2 (e37010d), zones part 1 (eb1ac00), pests Nursery-only (6c9e29e), D267 copy (02fca93), dock + bubble (d7619bf), can state (0e6594d), Arthur's spot-check fixes (208452c, eb0e77c: one bubble tail, centred on desktop, opens below the plant from row 2, assumes 3 columns), bee voices (1d3fb44, plus a mood line on the bee card the proposal didn't spell out; KC can drop it), D276 rename sweep (66cd3d8: 11 strings, 8 files; dev preset "Meadow (mixed)" and tab titles kept; the old non-Meadow build now shows two "Garden" places, harmless). Calls: [D290-D292](open-questions.md).

**What's first next: nothing is KC-free and worth building.** Everything left waits on KC's answers below (backlog Now has the order). Proposals ready: [gardener overlay](proposals/2026-12-12-gardener-overlay.md), [bee task 2](proposals/2026-12-12-bee-task-2-forage.md), [the lens](proposals/2026-12-12-the-lens.md). Timings stay placeholder (D266). Dev servers: `npm run meadow:dev` (4176), `meadow:bloom:dev` (4178).

**Known loose ends:**
- **Stale tests:** auto-bloom / bloomDue, `rowView.test.ts`, `golden.test.ts`, old wording and old bee says. Wait until tests come back, before the alpha (no tests in the idea phase, KC 2026-12-11). Quinn hasn't tested.
- **Arthur didn't check:** pan-clear at column 3, long-run pest/dew copy, deselect on a phone. Old copy remains in "The gardener's" fragment and a "Nursery panel" line.
- **Watch in play:** a pest can land before the friend is named; the phone layout is clunky (not a priority).

**Reminders:** push with KC's personal token (`GH_TOKEN=$(gh auth token --user kcdrez)`; never `gh auth switch`).

**KC's open questions** (current copy, in KC's format)

1. **Do bloomed friends waiting in the Nursery count as friends for unlocks (jars, lean, bee 2)? ([#120](open-questions.md))**
   - **a.** Yes, count at bloom (recommended: a missed Move tap shouldn't hold back the jar or bee 2)
   - **b.** Only once moved (Move becomes a gate)

2. **A bloomed friend nobody moves? ([#121](open-questions.md))**
   - **a.** They simply wait, no auto-move (recommended: no surprises, no punishment)
   - **b.** Auto-move to the first free spot after a while

3. **Gardener overlay ([#123](open-questions.md), [proposal](proposals/2026-12-12-gardener-overlay.md))**
   - **a.** Quiet gardener: flavour fades in ~6 s, tutorial stays until done or dismissed, always dismissable (recommended)
   - **b.** Ask-first: a face with a dot, opens only on tap (weak for onboarding)
   - **c.** The gardener only points; plants and bees do the talking (bold, changes D12)

4. **Bee task 2 ([#124](open-questions.md), [proposal](proposals/2026-12-12-bee-task-2-forage.md))**
   - **a.** Treat errand: pay a little nectar, the bee forages, brings a find (recommended)
   - **b.** Wander free, no nectar
   - **c.** The bee brings back a postcard and a wild seed (bold, bigger)

5. **The lens ([#125](open-questions.md), [proposal](proposals/2026-12-12-the-lens.md))**
   - **a.** One look, one dew price; the ladybug reads one hidden copy for good (recommended); first look free, read lasts
   - **b.** A pod preview (strong planning, removes the surprise)
   - **c.** No tool: friends tell you in their own voice (cheap, dew keeps one sink)

Decided for you, override if you want

6. **A spent or empty can: disabled or hidden? ([#122](open-questions.md), D290)**
   - **a.** Disabled with the reason shown ("used this stage", "nothing left"), like the jar and dish
   - **b.** Other options considered: hidden once used: it pops in and out, and looks like a bug

7. **Bee mood line on the bee card (D291)**
   - **a.** Keep it: the bee's voice shows for its current state
   - **b.** Other options considered: drop it, as the proposal never asked for it

8. **Can pests land while you're away? (#112, D264)**
   - **a.** Yes, by stage, the same away or here: your "ideally b"
   - **b.** Other options considered: only while open (rewards closing the game)

9. **Is the second sprout 10 s or 15 s? (#113)**
   - **a.** 15 s, as built `[PLACEHOLDER: #113]`: felt ~5 s, so "growth isn't linear" lands
   - **b.** Other options considered: 10 s (felt for 0 s)

(Earlier decided calls on pest pace, tending and tools: D264, D265. Waiting on KC's feel from play: a glance that the bee flies, 80de51d.)
