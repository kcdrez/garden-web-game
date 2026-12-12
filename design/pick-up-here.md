# ▶ Pick up here

The one current handoff note: what's built, what's next, and KC's open questions. **Read this, not the whole
decision log.** Kept by Paige. **Replace it each run; never stack old notes below** (git history keeps them; notes up to
885d85d are in [archive/pick-up-history.md](archive/pick-up-history.md)). Keep it under about 60 lines.

## Pick up here (2026-12-12, end of batch, PM, branch claude/intelligent-cori-wc665h; KC merges to main)

**Built this batch (not yet on main):** bee batch 2 (D289, e37010d: meet the bee at first seed take, bees tappable, pop-over); Simon's bite-gap sim (c470a33: keep D282 and the 3 vs 2 gap; fallback lean 5 / Open-handed 3 if early days feel thin; no jars for elders); **zones part 1** (eb1ac00: titled Nursery over Garden, bloomed friends wait with "Ready: move", Move goes to the first free of 12 spots, Garden grid is 3 columns not the mockup's 6x2; elder gifts and the gift clock start at Move); batch 1b (6c9e29e: pests and dew bites are Nursery-only, never on a bloomed friend); D267 copy (02fca93: "Next seed opens in 3s", "ready to name"; "Sprout" stays the stage noun). Earlier today: stage words, dew jar, pest card, can, nectar table, button states, Open-handed, B2 layout, unlock gating (D281), bee slice 1 (3c84646), dock/bubble (d7619bf).

**Not built from zones (on purpose):** locked / "Take a seed" empty Nursery places and the per-spot 6-step ladder. Back only if KC's play asks.

**What's first next** (full list with owners, sizes and file overlaps in [backlog Now](backlog.md); dock + bubble is already built, d7619bf; ranked by Paige while KC is away, PM call, KC can override):
1. Arthur spot-checks the built batch. 2. Devin: button-state leftovers. 3. Desire: bee voices. 4. Desire: bee task 2 options (proposal only). 5. Devin: rename sweep (D276) plus Arthur's fixes. 6. Devin: bee lines built. 7. Desire: gardener overlay rules (proposal only). 8. Desire: the lens options (proposal only). 9. Paige: playbook refresh.
**Held for KC, no builds:** #120, #121, zones part 2, gardener overlay, lens, bee task 2. Timings stay placeholder (D266). Dev servers: `npm run meadow:dev` (4176), `meadow:bloom:dev` (4178).

**Known loose ends:**
- **Stale tests:** auto-bloom / bloomDue tests, `rowView.test.ts` and `golden.test.ts` fail or are out of date. Devin edited a test file; the main session reverted it (no tests in the idea phase, KC 2026-12-11). Nobody has run the UI for batches 2-4 or zones in a browser; Quinn hasn't tested.
- **Small Devin calls, accepted (PM, KC can override):** one shared helper busy timer (10 s); one pest active at a time; "seen" means the card was open while the pest was there; words and icons are placeholders.
- **Watch in play:** a pest can land before the friend is named and stretch that stage; the phone layout is clunky (not a priority).

**Reminders:** push with KC's personal token (`GH_TOKEN=$(gh auth token --user kcdrez)`; never `gh auth switch`).

**KC's open questions** (current copy, in KC's format; [#120, #121](open-questions.md))

1. **Do bloomed friends waiting in the Nursery count as friends for unlocks (jars, lean, bee 2)?**
   - **a.** Yes, count at bloom (recommended: a missed Move tap shouldn't hold back the jar or bee 2)
   - **b.** Only once moved (Move becomes a gate)

2. **A bloomed friend nobody moves?**
   - **a.** They simply wait, no auto-move (recommended: no surprises, no punishment)
   - **b.** Auto-move to the first free spot after a while

Decided for you, override if you want

1. **Can pests land while you're away? (#112, D264)**
   - **a.** Yes, by stage, the same away or here: your "ideally b"
   - **b.** Other options considered: only while open (rewards closing the game)

2. **How often, and how long does tending take? (D264)**
   - **a.** One pest per stage at most, on one stage in two, cap 3; one helper, 10-15 s early; tending only restores normal pace
   - **b.** Other options considered: every stage (whack-a-mole); a 30 s tend (queues on return); two helpers

3. **When does an untended pest go? (D264)**
   - **a.** When its stage ends: a return only ever has the current stage's pest
   - **b.** Other options considered: at the bloom (a backlog on return)

4. **Tools paid with game currency? (D264, #111)**
   - **a.** Wait for the long game: they bring a currency back
   - **b.** Other options considered: as the helper's upgrade now (a currency before the loop needs one)

5. **Is the second sprout 10 s or 15 s? (#113)**
   - **a.** 15 s, as built `[PLACEHOLDER: #113]`: felt ~5 s, so "growth isn't linear" lands
   - **b.** Other options considered: 10 s (felt for 0 s)

**Waiting on KC's feel from play:** B's slice. A glance that the bee flies (80de51d).
