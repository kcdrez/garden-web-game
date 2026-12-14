# ▶ Pick up here

The one current handoff note: what's built, what's next, and KC's open questions. **Read this, not the whole
decision log.** Kept by Paige. **Replace it each run; never stack old notes below** (git history keeps them; notes up to
885d85d are in [archive/pick-up-history.md](archive/pick-up-history.md)). Keep it under about 60 lines.

## Pick up here (2026-12-13)

**#132 (is the garden game worth pursuing?) and #140 are open, and KC's lean is "a different game" ([D324](open-questions.md); not final, CLAUDE.md unchanged).** KC: a timed game like this can't carry the emotion he wants, and no version so far has felt complete. **Key finding ([D325](open-questions.md)):** his best moment was breeding his first hybrid (new colour and shape, plants talking, the bee animation) and he wanted more experiments. The peak was a reveal from experimenting, not tending under pressure. Likely the Meadow pairing / Looks slice (not certain). Summary: [what we learned](proposals/2026-12-13-what-we-learned.md). Desire's proposal is in progress.

**Built, on the branch:** the juggle slice with its retune and F batch 2 (f2c78ec), fixes (94a8d82), elder voices, lens lines, treat errand, small fixes. Detail: [archive/pick-up-history.md](archive/pick-up-history.md). Stale tests wait until before the alpha; Quinn hasn't tested.

**Paused until KC decides:** juggle batches 3-4, the D322 breeding rework, comparison steps 2-3, zones part 2, errand sizing, polish ([backlog](backlog.md)). **First next:** read Desire's proposal, then KC picks the direction (a. discovery/breeding-first with no pressure clock; b. back to the board game; c. pause; d. other).

**KC's open questions** (current copy, in KC's format)

1. **#132 and #140: which direction?** KC leans "a different game" (D324).
   - **a.** Discovery/breeding-first, no pressure clock (fits his best moment)
   - **b.** Step back to the board game
   - **c.** Pause the web game
   - **d.** Something else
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
