# ▶ Pick up here

The one current handoff note: what's built, what's next, and KC's open questions. **Read this, not the whole
decision log.** Kept by Paige. **Replace it each run; never stack old notes below** (git history keeps them; notes up to
885d85d are in [archive/pick-up-history.md](archive/pick-up-history.md)). Keep it under about 60 lines.

## Pick up here (2026-12-13, branch claude/intelligent-cori-wc665h; KC merges to main)

**Built this stretch (not yet on main):**
- **Elder voices** (bea6f45, [D301](open-questions.md); no save change): R3, the tier from your history (old friends at `[PLACEHOLDER: 2]` bloomed children), the visit picks the line; reactions to a child's bloom, your return, a family pattern (10 min `[PLACEHOLDER]`). They/them, garden only, visitors from another garden; the gardener lines got the same fix (97f4647). Reactions checked by script, not yet seen in play.
- **Gardener flavour lines** (ee7e6c2, [D300](open-questions.md); no save change): Option B, the gardener notices a moment now and then (sprout, bloom, pest, bee home, errand done, pairing, lens, idle), fades after 6 s, any tap clears it. Placeholders in `content/gardenerFlavour.ts`: 90 s cooldown, 4 a visit, idle 60 s, a toast holds a moment up to 10 s. Two build changes from the proposal are in D300. Arthur hasn't spot-checked the look.
- **Lens lines** (289907f, D298; save v41): a friend says their pattern once, after the 3rd watering `[PLACEHOLDER: 3]`; plain friends speak too; the line stays as a quote on the card `[PLACEHOLDER: Arthur's look]`. Old saves: plain friends with no pattern data stay quiet.
- **Treat errand** (7d72355, D296; save v42): placeholders in `content/errand.ts`: cost 3 nectar, 60 s, 20 s nap, odds 50/35/15, dew find 3, nectar find 2; the wild seed is a random existing seed. KC confirmed the bee flies (80de51d).
- **Blocking fix** (b73bd2f): the gardener overlay is click-through; Dismiss sits in the Tip row; safe-area bottom (heights not measured). From [Arthur's spot-check 2](ui/2026-12-12-spot-check-2.md).
- Earlier: zone follow-ups (c5098b2, 1086c88), quiet gardener overlay (6bae050, D295), bee batch 2, zones part 1, pests Nursery-only, D267 copy, dock + bubble, can state, bee voices, D276 sweep. Calls: [D290-D299](open-questions.md). The phone preview artifact is current.

**KC's desktop playtest (2026-12-13, triaged under [#132](open-questions.md)):** **Devin first fixes four small things** (scroll with a selected plant, tip/Undo overlap, seed-tile overflow, tips auto-dismiss; [backlog Now](backlog.md)). Everything else (timers feel like a pointless gate, plants not feeling like friends, lost interest before spots, bees' purpose/personality, tutorial, show-don't-tell) waits on KC's #132 answer; it widens #132 to cover timers and the friends heart.

**Walk-and-tend (KC, 2026-12-13, [D308-D310](open-questions.md)):** KC chose Option A "for now" (tap-to-walk on the grid, throwaway); walking is a gate on purpose (D309); platform is a lean away from phone (D310, nothing changes yet). Brief: [walk-and-tend-test](briefs/2026-12-13-walk-and-tend-test.md); Devin builds it after the four small fixes. Neglect shaping personality is KC's open call ([#134](open-questions.md)).

**What's first next** ([backlog Now](backlog.md)): **Devin builds the comparison, step 1 (the three dew modes + the bucket-landing fix), [brief](briefs/2026-12-13-comparison-build.md)**; it tests whether skill earns its place. **Paused (D303, PM call):** zones part 2, errand sizing, stale tests, polish. Dev servers: `npm run meadow:dev` (4176), `meadow:bloom:dev` (4178).

**Known loose ends:**
- **Stale tests:** auto-bloom / bloomDue, `rowView.test.ts`, `golden.test.ts`, old wording, old bee says, bees, migrate, state snapshots. Wait until tests come back, before the alpha (KC 2026-12-11). Quinn hasn't tested.
- **Arthur didn't check:** pan-clear at column 3, long-run pest/dew copy, phone deselect. Old copy remains in "The gardener's" fragment and a "Nursery panel" line.
- **Watch in play:** dock clipped at 1280 (Arthur saw it, Devin couldn't reproduce); a pest can land before the friend is named; the phone layout is clunky (not a priority).

**Reminders:** push with KC's personal token (`GH_TOKEN=$(gh auth token --user kcdrez)`; never `gh auth switch`).

**KC's action items: review when ready** (updated 2026-12-13)

- **PAUSED (KC, 2026-12-13, [#132](open-questions.md)): is the garden game worth pursuing, and where do we backtrack to?** KC found the dew comparison "a fancy menu" and Kitchen Rush "a random thought, not an inspiration". Comparison steps 2-3, Desire's and Paige's follow-ups and D304-D307 build work wait for KC. Nothing to do until KC says.
- **Play, if you want:** lens lines, the treat errand, the gardener's flavour lines, the elders' new lines. They may change with the direction.

**KC's open questions** (current copy, in KC's format)

0. **Should neglect shape a plant's personality, and re-evaluate no-punishment? ([#134](open-questions.md))**
   - **a.** Keep the rule strict
   - **b.** Soft consequences that shape traits, never remove anything (recommended to test)
   - **c.** Full consequence system

Decided for you, override if you want

1. **Errand finds: a daily cap? ([#127](open-questions.md), D296)**
   - **a.** No cap, as built
   - **b.** Other options considered: a daily cap, as the proposal had: protects pacing, but adds a limit to explain

2. **Errand finds: when the jar is full, is the overflow lost or kept? ([#128](open-questions.md))**
   - **a.** Lost, as built: simple, no extra state
   - **b.** Other options considered: kept for later: needs storage and a reason to return

3. **How long before an unmoved bloomed friend is auto-moved? ([#126](open-questions.md), D294)**
   - **a.** 30 s, `[PLACEHOLDER: #126]`; with all 12 spots full they keep waiting
   - **b.** Other options considered: none yet

4. **A spent or empty can: disabled or hidden? ([#122](open-questions.md), D290)**
   - **a.** Disabled with the reason shown, like the jar and dish
   - **b.** Other options considered: hidden once used: it pops in and out, and looks like a bug

5. **Bee mood line on the bee card (D291)**
   - **a.** Keep it
   - **b.** Other options considered: drop it, as the proposal never asked for it

6. **Can pests land while you're away? (#112, D264)**
   - **a.** Yes, by stage, the same away or here
   - **b.** Other options considered: only while open (rewards closing the game)

7. **Is the second sprout 10 s or 15 s? (#113)**
   - **a.** 15 s, as built `[PLACEHOLDER: #113]`
   - **b.** Other options considered: 10 s (felt for 0 s)

(Waiting on KC's feel from play: the lens lines and the treat errand.)
