# ▶ Pick up here

The one current handoff note: what's built, what's next, and KC's open questions. **Read this, not the whole
decision log.** Kept by Paige. **Replace it each run; never stack old notes below** (git history keeps them; notes up to
885d85d are in [archive/pick-up-history.md](archive/pick-up-history.md)). Keep it under about 60 lines.

## Pick up here (2026-12-13)

**Built, now on the branch:** elder voices, gardener flavour lines, lens lines (save v41), treat errand (save v42), the four small playtest fixes (238a299). Detail and loose ends: [archive/pick-up-history.md](archive/pick-up-history.md). Stale tests wait until before the alpha; Quinn hasn't tested.

**KC's #132 (is the garden game worth pursuing?) is still open.** It pauses comparison steps 2-3, zones part 2, errand sizing and polish ([backlog](backlog.md)). KC's other playtest points (timers a pointless gate, friends not feeling like friends, tutorial, show-don't-tell) wait on it.

**Walk-and-tend ([D308-D311](open-questions.md)) is built (30ecd04) and played.** KC's findings are logged under D311: walking had no toll and was quaint; fun enough for a slice, unsure it scales; friends still "just a picture on a grid"; wants felt like invitations then a possible to-do list; waiting was boring once learned; keys not worth doing now (pathing worry); no bugs. For #132: walking eased "something to do", not "friends". KC's new idea, an energy/time budget, is [#136](open-questions.md) (touches timers and the no-punishment rule; not decided). Brief: [walk-and-tend-test](briefs/2026-12-13-walk-and-tend-test.md).

**What's first next:** nothing builds until KC picks the next step ([#135](open-questions.md)). Comparison step 1 is built (5c1ba1c); steps 2-3 wait on #132.

**Reminders:** push with KC's personal token (`GH_TOKEN=$(gh auth token --user kcdrez)`; never `gh auth switch`).

**KC's open questions** (current copy, in KC's format)

1. **What next after the walk slice? ([#135](open-questions.md))**
   - **a.** Scale the slice up: more plants and things to do, a pacing budget (waiting boring, fun unsure to scale; recommended)
   - **b.** Step two now, the aphid neglect nudge (D311)
   - **c.** Make plants feel like friends inside the slice (the unanswered half)
   - **d.** Keys and pathing (later; KC said not now)

2. **Energy/time budget: pacing only, or may it cost? ([#136](open-questions.md))**
   - **a.** Pacing only: you rest, nothing lost (fits D311 b; recommended)
   - **b.** May cost progress: that is D311 c, a core-direction rewrite

(Also waiting on KC's feel: lens lines, the treat errand.)

Decided for you, override if you want

3. **Errand finds: a daily cap? ([#127](open-questions.md), D296)**
   - **a.** No cap, as built
   - **b.** Other options considered: a daily cap, as the proposal had: protects pacing, but adds a limit to explain

4. **Errand finds: when the jar is full, is the overflow lost or kept? ([#128](open-questions.md))**
   - **a.** Lost, as built: simple, no extra state
   - **b.** Other options considered: kept for later: needs storage and a reason to return

5. **How long before an unmoved bloomed friend is auto-moved? ([#126](open-questions.md), D294)**
   - **a.** 30 s, `[PLACEHOLDER: #126]`; with all 12 spots full they keep waiting
   - **b.** Other options considered: none yet

6. **A spent or empty can: disabled or hidden? ([#122](open-questions.md), D290)**
   - **a.** Disabled with the reason shown, like the jar and dish
   - **b.** Other options considered: hidden once used: it pops in and out, and looks like a bug

7. **Bee mood line on the bee card (D291)**
   - **a.** Keep it
   - **b.** Other options considered: drop it, as the proposal never asked for it

8. **Can pests land while you're away? (#112, D264)**
   - **a.** Yes, by stage, the same away or here
   - **b.** Other options considered: only while open (rewards closing the game)

9. **Is the second sprout 10 s or 15 s? (#113)**
   - **a.** 15 s, as built `[PLACEHOLDER: #113]`
   - **b.** Other options considered: 10 s (felt for 0 s)
