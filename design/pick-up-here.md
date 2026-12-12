# ▶ Pick up here

The one current handoff note: what's built, what's next, and KC's open questions. **Read this, not the whole
decision log.** Kept by Paige. **Replace it each run; never stack old notes below** (git history keeps them; notes up to
885d85d are in [archive/pick-up-history.md](archive/pick-up-history.md)). Keep it under about 60 lines.

## Pick up here (2026-12-12, after KC's answers, branch claude/intelligent-cori-wc665h; KC merges to main)

**Built after KC's answers (not yet on main):** zone follow-ups (c5098b2, 1086c88: a bloomed friend waiting in the Nursery counts for the jars and bee 2 at bloom, D293; an unmoved bloomed friend auto-moves to the first free Garden spot after 30 s, `[PLACEHOLDER: #126]`, a full Garden keeps them waiting, D294) and the quiet gardener overlay (6bae050: the tutorial lines in a bottom-centre card with a Dismiss button, never blocking; **no flavour kind yet and no re-offer after a dismiss**, a dismissed line stays gone for the visit and isn't saved; D295). Checked at desktop size only, never on a phone.

**Built earlier (not yet on main):** bee batch 2 (e37010d), zones part 1 (eb1ac00), pests Nursery-only (6c9e29e), D267 copy (02fca93), dock + bubble (d7619bf), can state (0e6594d), Arthur's spot-check fixes (208452c, eb0e77c), bee voices (1d3fb44), D276 rename sweep (66cd3d8). Calls: [D290-D292](open-questions.md).

**KC answered #120-#125 (D293-D297):** waiting friends count at bloom; an unmoved bloomed friend auto-moves after a while; gardener overlay starts as Option 1, the quiet gardener (Option 3 is KC's ideal, back as polish); bee task 2 is A, the treat errand; the lens is C, friends tell you in their own voice (A is the fallback).

**What's first next** ([backlog Now](backlog.md)): the lens as friends' lines (D297; Desire writes them first), then the treat errand (D296; after KC's glance that the bee flies, 80de51d). Open call: KC asked whether to polish the UI, especially on a phone; recommendation is one bounded phone audit (Arthur proposes only, Devin fixes only what blocks an action, the rest waits for the UI/UX pass, D215), run after the next batch. Timings stay placeholder (D266). Dev servers: `npm run meadow:dev` (4176), `meadow:bloom:dev` (4178).

**Known loose ends:**
- **Stale tests:** auto-bloom / bloomDue, `rowView.test.ts`, `golden.test.ts`, old wording and old bee says. Wait until tests come back, before the alpha (no tests in the idea phase, KC 2026-12-11). Quinn hasn't tested.
- **Arthur didn't check:** the gardener overlay's look and its phone layout (the mockup specifies one), pan-clear at column 3, long-run pest/dew copy, deselect on a phone. Old copy remains in "The gardener's" fragment and a "Nursery panel" line.
- **Watch in play:** a pest can land before the friend is named; the phone layout is clunky (not a priority).

**Reminders:** push with KC's personal token (`GH_TOKEN=$(gh auth token --user kcdrez)`; never `gh auth switch`).

**KC's open questions** (current copy, in KC's format)

Decided for you, override if you want

1. **How long before an unmoved bloomed friend is auto-moved, and with a full Garden? ([#126](open-questions.md), D294)**
   - **a.** A short wait set by Desire `[PLACEHOLDER: #126]`; with all 12 spots full they keep waiting until one frees
   - **b.** Other options considered: none yet

2. **A spent or empty can: disabled or hidden? ([#122](open-questions.md), D290)**
   - **a.** Disabled with the reason shown ("used this stage", "nothing left"), like the jar and dish
   - **b.** Other options considered: hidden once used: it pops in and out, and looks like a bug

3. **Bee mood line on the bee card (D291)**
   - **a.** Keep it: the bee's voice shows for its current state
   - **b.** Other options considered: drop it, as the proposal never asked for it

4. **Can pests land while you're away? (#112, D264)**
   - **a.** Yes, by stage, the same away or here: your "ideally b"
   - **b.** Other options considered: only while open (rewards closing the game)

5. **Is the second sprout 10 s or 15 s? (#113)**
   - **a.** 15 s, as built `[PLACEHOLDER: #113]`: felt ~5 s, so "growth isn't linear" lands
   - **b.** Other options considered: 10 s (felt for 0 s)

(Waiting on KC's feel from play: a glance that the bee flies, 80de51d.)
