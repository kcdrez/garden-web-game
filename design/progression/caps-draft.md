# Caps draft: which knobs stop, which keep going

**OPEN — revisit when the end game is designed (KC, 2026-12-09).** Not a decision. No sim yet.
**Date:** 2026-12-09 · **By:** game designer · **Source:** KC's OGame question; split from the main session · **Numbers:** none new (multipliers below are the ones already in [tech-tree.md](tech-tree.md))

**The split.** *Uncapped* (OGame-style, cost and time keep growing): knobs that add a flat amount.
*Capped*: knobs with a natural limit (space, slots), and % boosts (they'd reach 0 or infinity).
The 36h time cap comes off **only** on uncapped knobs, and only once something else fills visits.

**"Uncapped shape"** below means: today's `cost_x` / `time_x`, no max level, and the value per level
grows a little each level (not flat), so level 40 is still worth buying.

## Buildings
| knob | split | why (one line) | growth shape if uncapped |
|---|---|---|---|
| field (plots) | capped | a phone screen holds only so many plots | - |
| wide_mouth (well size) | uncapped | flat water held; more is always a bit better | uncapped shape; pace it with deep_shaft |
| deep_shaft (water/hr) | uncapped | flat income, the classic OGame "mine" | uncapped shape; value grows faster than wide_mouth's |
| overflow_pond | capped | a second bucket; uncapping it duplicates wide_mouth | - (or fold into wide_mouth) |
| slow_spring | capped | a 3-step trade (rarer, bigger batches); a batch can't get rarer forever | - |
| compost_heap (scoops) | capped | scoops past "one per plot per visit" do nothing; limit = plots | - |
| seed_tray (seedlings) | capped | same: useful up to the plot count | - |
| hive | one-off | a single build | - |
| boxes (flowers held) | uncapped (weak) | flat storage, but only matters if flower supply also grows | uncapped shape, slow; first to recap if levels feel empty |
| frames (flowers at once) | capped | a physical hive limit; also a throughput multiplier | - |
| pot_corners (herb pots) | capped | a garden has only so many corners | - |
| wildflower_verge (honey/hr) | uncapped | flat trickle, no flowers needed | uncapped shape, **slower than flower honey** so flowers never go pointless |

## Research (all capped for now)
| knob | split | why |
|---|---|---|
| quick_roots, thrift, busy_wings, pollinators, quick_regrow, bargain_seeds | capped | reductions: uncapped they reach 0 (free, instant) |
| second_picking | capped | a chance: 100% is a hard wall |
| keen_eye, rich_comb, mulch, fair_prices, strong_scent | capped (candidate) | bonuses could grow forever, but the sim already shows coins running away |
| herb_pots | one-off | a milestone, not a knob |

Option for later, if the end game needs a research sink: let the 5 bonus knobs go uncapped as
small linear % with exponential cost (OGame-like). Diminishing returns ("each level closes part of
the gap") is the other route, but it's hidden math and still effectively a cap; I'd avoid it.

## Conflicts and risks
- **One builder slot vs days-long levels.** A 3-day build blocks every other build for 3 days.
  Fix direction: more parallel things to tend (seed track, end-game track), not more builder slots.
  Until then, keep the 36h cap.
- **Uncapped water outruns everything else.** Water is the binding limit today; endless deep_shaft
  removes it, so planting cost stops mattering. The end game must give water (or coins) a use.
- **% boosts.** Capped is the honest answer; uncapping any of them needs the runaway check (sim Q5).
- **Solved order.** If deep_shaft is both uncapped and the best income, "always deep_shaft" wins.
  Each uncapped knob needs its own reason to buy, not one dominant line.
- **UI at high levels.** "Level 47" means nothing; show the resulting number ("80 water/hr") and the
  wait, per KC's no-math rule. Very long timers need a friendly wait label (UI designer).
- **Cozy check.** Days-long builds are anticipation only if visits stay rewarding; otherwise they
  read as "nothing to do," which is the opposite of the game.

## What a real end game must give for this to work
1. **Something to do every visit** while a long build runs (plants, seeds, neighbors, a new track).
2. **A use for surplus water and coins** that grows with them (so uncapped income matters).
3. **A visible goal past the last capped level** (pride, not a points total).
4. **Social pull** (neighbors) so the long tail isn't solo grinding.
Until those exist, the current hard caps stay as they are in tech-tree.md.
