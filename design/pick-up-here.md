# ▶ Pick up here

The one current handoff note: what's built, what's next, and KC's open questions. **Read this, not the whole
decision log.** Kept by Paige. **Replace it each run; never stack old notes below** (git history keeps them; notes up to
885d85d are in [archive/pick-up-history.md](archive/pick-up-history.md)). Keep it under about 60 lines.

## Pick up here (2026-12-13)

**Built, now on the branch:** elder voices, gardener flavour lines, lens lines (save v41), treat errand (save v42), the four small playtest fixes (238a299). Detail and loose ends: [archive/pick-up-history.md](archive/pick-up-history.md). Stale tests wait until before the alpha; Quinn hasn't tested.

**KC's #132 (is the garden game worth pursuing?) is still open.** It pauses comparison steps 2-3, zones part 2, errand sizing and polish ([backlog](backlog.md)). KC's other playtest points (timers a pointless gate, friends not feeling like friends, tutorial, show-don't-tell) wait on it.

**Walk-and-tend ([D308-D311](open-questions.md)) is built (30ecd04) and played.** KC's findings are logged under D311: walking had no toll and was quaint; fun enough for a slice, unsure it scales; friends still "just a picture on a grid"; wants felt like invitations then a possible to-do list; waiting was boring once learned; keys not worth doing now (pathing worry); no bugs. For #132: walking eased "something to do", not "friends". KC's new idea, an energy/time budget, is [#136](open-questions.md) (touches timers and the no-punishment rule; not decided). Brief: [walk-and-tend-test](briefs/2026-12-13-walk-and-tend-test.md).

**Option E slice played and closed (c51ac6c; findings under [D314](open-questions.md)).** No triage (every need solved in time), boring after 4-5 needs, personalities read as flavour, consequences never showed, breeding undiscoverable (six steps; KC needs about two), cannot redirect while walking. KC likes the speech bubbles; wants to keep plants-as-friends with breeding and personalities combined; his idea: judge consequences at day end (~2 min) with a grace rule.

**Juggle batches 1-2 built (e5f5f80), fixed (b27630f), played twice ([D316](open-questions.md), D317).** KC chose Option F for why-breed ([D318](open-questions.md)): ghost preview + meeting book + history and small want. His feedback after the fixes is [D319](open-questions.md): day-end text a wall of nothing, picks up things when walking past, breeding felt accidental and like a chore, arrow keys stutter. D319's fixes are built (ab98460); Desire's F spec is done (0cd8a43). **Now:** Devin builds F batch 1 plus two [D320](open-questions.md) fixes (reserve the "Space to act" hint's space; tools hold several uses as small icons). KC's finding: he took pollen to a bee and nothing happened; he expects the bee involved, the build goes friend to friend. He floated a nursery of carried cuttings, [#138](open-questions.md) (Desire to option it; KC decides; E's six steps were too many). **First next:** play F batch 1; Desire does #138; batches 3-4 wait.

**Reminders:** push with KC's personal token (`GH_TOKEN=$(gh auth token --user kcdrez)`; never `gh auth switch`).

**KC's open questions** (current copy, in KC's format)

1. **#132: is the garden game worth pursuing?** Still open; pauses the items listed above.
2. **#138: where does breeding happen?** Not committed by KC; Desire options it.
   - **a.** gift/pollen as in F (ghost card may fix the confusion)
   - **b.** nursery with carried cuttings (nothing uprooted)
   - **c.** hybrid: a bee carries pollen, the nursery grows the seedling (lean, only if about two steps)

(Also waiting on KC's feel: lens lines, the treat errand.)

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
