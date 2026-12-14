# Nursery and Garden: how two zones share one scene (desktop)

## Question
D280: the Nursery and the Garden are ONE scene with TWO zones, no tabs, no navigation. How do the zones share the scene?
Built today (`src/ui/Scene.tsx` > `garden/Garden.tsx`): one `.garden` section holding the bed (plot tiles, pots) and the
dock; the raising cradle is `cradle/CradleRow` + `CradleCell`. Kept as is: B2 dock column (right, 360px), top-bar chips
(only after the dew/nectar unlock, so early frames show none).

## KC's direction
One scene, two zones (D280). Dock card as already designed. Wireframes only, greyscale, desktop first.

## Wireframes
[nursery-layout-desktop.png](mockups/nursery-layout-desktop.png) / [html](mockups/nursery-layout-desktop.html).
Each option has an early frame (1 friend, no chips/can/lean) and a mid-game frame (Pip mid-stage with pest and lean open,
Rue bloomed, Ana new, one empty place).

Shared across options:
- **Stage ladder:** full spots show the 6 steps (Pod, Seed, Sprout, Leafling, Bud, Bloom) with done / now / to-come, plus a
  `noun · time` pill. Narrow spots drop to 6 pips plus the pill.
- **Spot badges:** `Needs you` (pest, lean ask, or naming) and `Ready: move` (bloomed), each with an icon and words;
  a pest also shows a corner tag. Garden friends show `Ready` (gather) or pest the same way.
- **Empty place:** dashed box, "Take a seed". Not-yet-open places read "locked", never "Take a seed".
- **Move to the Garden zone:** 2 taps (select the bloomed friend, then the dock's Move to Garden; it lands in the first free
  Garden spot). A bloomed spot also carries its own Move button where there is room (A, B): 1 tap.
  Move is disabled with the reason "after Bloom" until then.
- Tend a pest: 2 taps (select, Send the helper). Hidden early: lean, can, jars, pest (gardener overlay teaches).

## Options
**A - Nursery band on top, Garden below (stacked).** Size: medium.
Pros: the left-to-right reading order of the ladder matches a 4-across band; full ladder on each spot; 4 raising friends
fit with room; a bloom drops "down" into the Garden. Early game: one big spot, three locked, looks intentional.
Cons: the Nursery takes about 40% of the height even when mostly empty; the Garden bed is shorter (6x2 here).

**B - Nursery column left, Garden right (side by side).** Size: medium.
Pros: reads as a hand-off; tall plant art; the Garden bed keeps the full height.
Cons: 2x2 spots are narrow, so the ladder is pips only; the Garden bed is only 4 wide; a long Nursery wastes space late.

**C - Garden as the main bed, Nursery as a short shelf at its foot.** Size: medium.
Pros: best for a grown garden (6x3 bed); the Nursery stays small.
Cons: the first hour is the Nursery's time, and here it is the tiny part; compact spots lose the ladder words and the
badge text; the empty early Garden dominates the screen.

## Recommendation
**A.** The first hour is mostly the Nursery, so it deserves the big readable spots, and the stacked order matches the
friend's journey (grow, then settle). If the Garden gets crowded later, the band can shrink to C's shelf.

## Discussion
- Today's cradle is a row, so A is the smallest build step from what exists.
- Open for Desmond/Paige: does Move to Garden pick the spot, or does the friend go to the first free one? Drawn as first free.
- Pests on a Garden friend (drawn) are only valid if the pest rule (D264) applies to bloomed friends; the playbook says "per
  stage, cap 3", which is unclear for Garden friends.

## Decision
Pending.
