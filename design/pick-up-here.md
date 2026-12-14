# ▶ Pick up here

The one current handoff note: what's built, what's next, and KC's open questions. **Read this, not the whole
decision log.** Kept by Paige. **Replace it each run; never stack old notes below** (git history keeps them; notes up to
885d85d are in [archive/pick-up-history.md](archive/pick-up-history.md)). Keep it under about 60 lines.

## Pick up here (2026-12-13)

**Playtested 2026-12-14: fixes first (selection/deselect, persistent shelf, random names; [D327](open-questions.md)), then retest.** KC chose a small discovery/breeding test next ([D326](open-questions.md), Option A of [the proposal](proposals/2026-12-13-discovery-first.md)).** A test, not a direction change: #132 and #140 stay open, D324 (lean: a different game) stands, CLAUDE.md unchanged. Brief: [discovery test](briefs/2026-12-13-discovery-test.md). Best-moment finding: [D325](open-questions.md); summary: [what we learned](proposals/2026-12-13-what-we-learned.md).

**First next:** Desmond writes the trait and voice spec (continuous colour, a few shapes, one mutation, mixed lines, parent reactions, three-stage reveal). Then Devin adds one prototype row to the bloom dev build (`src/ui/dev/DevPanel.tsx`, `src/ui/prototypes/`, own save key; no new mode), typecheck only. Then KC plays and answers the brief's five questions.

**Built, on the branch:** the juggle slice with its retune and F batch 2 (f2c78ec), fixes (94a8d82), elder voices, lens lines, treat errand. Detail: [archive/pick-up-history.md](archive/pick-up-history.md). Quinn hasn't tested; stale tests wait until before the alpha.

**Paused:** juggle batches 3-4, the D322 ghost card and book grid (for this test), comparison steps 2-3, zones part 2, polish ([backlog](backlog.md)).

**KC's open questions** (current copy, in KC's format)

0. **#141 answered (D328, KC corrected to a):** Desmond proposes an expanded parent-voice system next (Now, 1b); walkable "child of X and Y" line in the slice; full tree later (only if the retest shows players walking the chain by hand). Random child-names fix stays with Devin.
1. **#132 and #140: which direction?** Still open; the discovery test (D326) feeds it. KC leans "a different game" (D324).
   - **a.** Decide after the test is played (recommended)
   - **b.** Decide now: board game, pause, or something else
2. **Which build was the first hybrid in?** I think the Meadow pairing / Looks slice; confirm if it matters.

Answered 2026-12-13: breeding place = c ([D322](open-questions.md): carried pollen plus a nursery/dedicated area, about two steps); free movement = b as a lean, later ([D323](open-questions.md)).

Decided for you, override if you want

3. **Walk slice next step and budget ([D312-D314](open-questions.md))**
   - **a.** KC's calls: E built and played as a throwaway; pacing-only budget "for now"; D315's revision is done and KC chose Option A (D316)
   - **b.** Other options: A, B, C, aphid nudge, keys, a budget that costs progress: not now

4. **Errand finds: a daily cap? ([#127](open-questions.md), D296)**
   - **a.** No cap, as built
   - **b.** Other options considered: a daily cap, as the proposal had: protects pacing, but adds a limit to explain

5. **Errand finds: when the jar is full, is the overflow lost or kept? ([#128](open-questions.md))**
   - **a.** Lost, as built: simple, no extra state
   - **b.** Other options considered: kept for later: needs storage and a reason to return

6. **How long before an unmoved bloomed friend is auto-moved? ([#126](open-questions.md), D294)**
   - **a.** 30 s, `[PLACEHOLDER: #126]`; with all 12 spots full they keep waiting
   - **b.** Other options considered: none yet

7. **A spent or empty can: disabled or hidden? ([#122](open-questions.md), D290)**
   - **a.** Disabled with the reason shown, like the jar and dish
   - **b.** Other options considered: hidden once used: it pops in and out, and looks like a bug

8. **Bee mood line on the bee card (D291)**
   - **a.** Keep it
   - **b.** Other options considered: drop it, as the proposal never asked for it

9. **Can pests land while you're away? (#112, D264)**
   - **a.** Yes, by stage, the same away or here
   - **b.** Other options considered: only while open (rewards closing the game)

10. **Is the second sprout 10 s or 15 s? (#113)**
   - **a.** 15 s, as built `[PLACEHOLDER: #113]`
   - **b.** Other options considered: 10 s (felt for 0 s)
