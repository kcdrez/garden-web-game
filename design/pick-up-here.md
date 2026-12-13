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

**What's first next** ([backlog Now](backlog.md)): **KC plays the lens and the errand.** Nothing is queued ahead of his feel. After that, by his play: Simon sizes the errand numbers (waits, D266 placeholders), zones part 2 (D283). The separate phone audit is dropped (D299): spot-check 2 covered it, the rest is UI/UX-pass polish (D215). Dev servers: `npm run meadow:dev` (4176), `meadow:bloom:dev` (4178).

**Known loose ends:**
- **Stale tests:** auto-bloom / bloomDue, `rowView.test.ts`, `golden.test.ts`, old wording, old bee says, bees, migrate, state snapshots. Wait until tests come back, before the alpha (KC 2026-12-11). Quinn hasn't tested.
- **Arthur didn't check:** pan-clear at column 3, long-run pest/dew copy, phone deselect. Old copy remains in "The gardener's" fragment and a "Nursery panel" line.
- **Watch in play:** dock clipped at 1280 (Arthur saw it, Devin couldn't reproduce); a pest can land before the friend is named; the phone layout is clunky (not a priority).

**Reminders:** push with KC's personal token (`GH_TOKEN=$(gh auth token --user kcdrez)`; never `gh auth switch`).

**KC's action items: review when ready** (added 2026-12-13)

- **Care and bond** ([proposal](proposals/2026-12-13-care-and-bond.md), [#129](open-questions.md)): KC picked **B1 bond moments, for now** (D302); idea on the table: each stage opens by doing, building on the last. Next: should the thin slice be built (one friend, a real day, a moment per stage opening the next, a new friend at the full set)?
- **Bond moments** ([draft](proposals/2026-12-13-bond-moments.md)): pick one moment per stage: sprout (**S1 name them**), leaves (**L1 sun or shade**), bud (**B1 guess what I love**), bloom (**W1 stay for the opening**), plus the gift back; pests and pairing on or off for the thin slice. Work on the current breeding build is paused until the direction settles (#129, #130).
- **Play:** lens lines, the treat errand, dialogue variety (9f9fcbd), the gardener's flavour lines (ee7e6c2), the elders' new lines (bea6f45).

**KC's open questions** (current copy, in KC's format)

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
