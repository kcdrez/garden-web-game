# Target audit: are the pacing targets right? (2026-12-09)

**By:** game designer · **For:** KC · **Audits:** §0 of [tech-tree.md](tech-tree.md) against [the sim](../sim/2026-12-09-progression-pacing.md) · **Status:** proposal, KC decides. No tree numbers changed.

**In 3 lines**
- Only 3 targets were actually chosen: session 1 (D8), hive on first return (D20/D26), seed track ≈ 2 months (KC, tech-tree Discussion). The rest are my guesses from the draft, including "4–12 h by week 1", which §0 credits to D27 but D27 has no numbers.
- The sim found **visits set the pace, not timers**. So targets should be about *what a visit feels like*, per player type, not level lengths.
- KC already chose a spread once: D19 (active ≈ 1.3–1.5×, every-8h ≈ 0.6× of hourly). The sim shows 2.6× (racer vs planner), and casuals can't finish. Fix that spread before tuning anything.

## Target table
| target | now | source | verdict | proposed | why |
|---|---|---|---|---|---|
| Session 1 | D8 path, ~5–7 min | KC (D6, D8, D9) | keep | same | Built, tested, liked |
| First return | hive, Almanac, first Relative "within minutes" | hive/Almanac: KC (D20, D26). Relative: my guess | change | Relative **on** the first return: seeding opens when the hive is built, not at first honey | Sim: the Relative comes one visit later (16 h at 3/day). The first return's "oh!" is lost |
| End of day 1 | ~6 plots, levels 30–60 min, ~6 steps | my guess (D4 named the band, no numbers; D19 said 5–30 min builds) | change | "Every day-1 return finds something done, something new, and something to start." Levels minutes → ~1 h | The player feels new things, not step counts. Real day-1 players check in more than 3× (novelty) |
| Level length, week 1 | 4–12 h | **nobody** (credited to D27; D27 only says "get longer") | change | A **mix** on offer at each visit: ~1 h, ~4 h, overnight. Player picks by when they'll be back | No one length fits 3 h (5/day), 5 h (3/day) and 24 h (1/day) gaps |
| Level length, month 1+ | up to 36 h cap | my guess | keep (soft) | Mostly 4 h–overnight; 36 h only on last levels | A level longer than a night skips a morning reward |
| Milestones | Bushes 3, Water 6, Herb pots 7, Trees 15, Wide reach 25 | my guess (herbs ≈ wk 1 from #26, a Claude note) | change | Bushes 3, Water 5, Herb pots 8, Trees 14, Wide reach ~25 | Water and herbs on days 6 and 7 waste a moment. Space them every 2–3 days |
| Seed steps 6/25/45/75 | per day 1/7/14/30 | my guess (Follow-up 2) | drop as a target | Keep as a sim check. Target: **a new plant about every day** through month 1 | Players feel new plants, not step counts |
| Plots | 12 by week 1 | my guess | keep | same, pending #12 | Fine |
| Seed track done | day 55–65 | **KC** ("a couple of months of regular play") | keep | Regular (planner) 55–65; active ≥ ~40; casual reaches it, but not by day 90 | KC chose it. Racers at 21–33 are off D19's spread |
| Builds/research done | day 70–85 | my guess ("a bit past") | drop for now | "No cliff": something worth starting at every visit through day 90 | The end-game tracks don't exist yet. Tuning a finish line toward nothing is wasted work |
| Casual (1/day) | none | nobody | add | All milestones by ~day 30; all 37 plants by ~day 60; seed track ~day 90–100 (D19's 0.6×) | Today: Trees day 58, never finishes. A casual should see every *kind* of play |
| Profile spread | none for the tree | KC's D19 (day 1 only) | add | Active 1.3–1.5×, casual ~0.6× of regular, **all game** | One dial for every pacing call below |
| Coins | bind ~2–4 days | KC (D19: time, not coins, binds builds) | change | Coins **always buy something you want**. They don't have to gate builds | Once coins are worthless (with honey and 📖 piling up from month 2), the per-plot harvest choice (D24) goes dead |
| Morning visit | none | nobody | add | After a night away, everything is done, the garden is full of ready plants, and there's one thing new to see | It's the visit everyone makes. It should be the best one |
| Check-in length | 5 min (sim, Follow-up 3) | PM brief (KC approved) | keep, state it | ~5 min, 2 min possible | The sim says 2 vs 10 min changes ≤ 1 day |
| Visits per day | fixed 1/3/5/12 | sim and my guess | add | Assume visits **taper**: e.g. 5/day in week 1 → 2–3/day by month 2 | Real visit rates drop off. A fixed rate flatters month 2 |

## The 4 re-evaluations that matter most
1. **Set the spread first (D19, all game).** It decides how much to slow racers and what casuals get. Without it, every lever is tuned to one imaginary player.
2. **Target the visit, not the level length.** "A level ≈ one gap between visits" can't hold for 3 h, 5 h and 24 h gaps at once. Two fixes:
   - offer a mix of lengths, so the choice is "what fits before I'm back" (D25's pattern, a choice, not a curve)
   - and/or a one-deep "up next" queue per slot (#8), so a slot never waits on a visit
3. **The first return and week 1 are about new *kinds* of play** (the brief's success line). Milestones and the first Relative matter more than timer lengths. Fix those first.
4. **Coins are about the harvest choice, not runaway.** Runaway is harmless on its own. A dead choice on every plot isn't.

## How this changes the sim's three recommendations
1. **Halve milestone thresholds:** **keep, retargeted.**
   - Tune to the new days (3/5/8/14) and the spread band, not to the 3/day racer. ×0.5 puts 12/day at day 1–4: too early. Try ×0.6.
   - Make Herb pots cheap (~60/60) regardless.
   - Note: faster milestones also speed up racers (racer finish ≈ Trees + 11 days). Test this together with rec 2.
2. **Slow racers (max 2–3 heads, or heads ×1.5):** **soften.**
   - Racers at 33 days (3/day) are ~1.7× the planner: only a bit over the band.
   - **Reject max 2 heads:** the 1/day player then *never* finishes. That's punishment for playing less.
   - Prefer longer heads on Heirlooms and tree steps only, where racers bunch up. Or accept racing: it costs them coins and honey, which makes it a real choice.
3. **Fewer, longer levels + a boost cap:** **replace.**
   - Longer levels take away the active player's chaining (D19 A) and fit only one profile.
   - Halving the levels also weakens KC's "after level 10 I can't imagine life without it."
   - Test instead: (a) an "up next" queue, (b) mixed level lengths.
   - Keep a fair prices + mulch cap only as a cheap stopgap until coins have a lasting want.

## Recommendation
Don't tune yet. Have KC answer the 3 questions below. Then one sim rerun with:
- seeding opens at the hive
- milestones at 3/5/8/14
- Herb pots cheap
- tapering visit profiles
- "up next" queue vs. mixed level lengths, side by side
- checks against the spread band and the casual targets

Only then change the tree's numbers.

## Questions for KC
1. Should D19's spread (active ≈ 1.3–1.5×, every-8h ≈ 0.6× of a regular player) be the target for the **whole game**, not only day 1?
2. Is a one-deep "up next" queue for the builder and the research slot on the table now (#8)? It removes idle slots without making levels longer.
3. Should coins stay worth wanting after week 1 (e.g. decorations later)? Or is it fine that by month 2 the harvest choice is mostly 📖 / 🍯?

## Discussion
*(KC's pushback and replies go here.)*

## Decision
Pending.

## KC's answers (2026-12-09)
1. **Spread (D19 for the whole game):** seems right, but negotiable; no strong preference. Use it
   as the sim's target band for now.
2. **One-deep "up next" queue:** on the table, but it's powerful (OGame puts it behind a paywall;
   we don't have to). It must be **very precise and intentional** before it's adopted.
3. **Currencies:** all three (🪙 coins, 🍯 honey, 📖 notes) should stay relevant for the whole game.
   Tapering now is fine, but they must matter in the end game too. Placeholder mechanics may be
   needed soon to answer this.
