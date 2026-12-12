# Nursery layout (wireframes, desktop first)

**Question (KC, D275):** "Arthur never designed the nursery." Where a friend is raised: stage ladder, lean ask, pest card (Tend / Ignore it), can, naming, move to the Garden.
**Today:** the running build (localhost:4176) has no Nursery screen at all. A fresh game shows the Garden with three old friends and a dock card (Take seed, Gather dew/nectar). RaiseCard exists only as a details card (RaiseStep ladder, LeanAsk, PestAsk, BiteButton, TraitLines), a vertical stack of boxes with no hierarchy.
**Mockup:** [nursery-layout-desktop.html](mockups/nursery-layout-desktop.png) (PNG: `mockups/nursery-layout-desktop.png`). Shared shell with Garden B2: top bar, a Nursery / Garden tab pair, chips on the right, 360px dock. Phone not drawn yet (dock becomes a bottom sheet, as in B2).

## Shared by all options
- Ladder is one row of six labelled boxes: done steps show a check, current is outlined and bold, later steps plain. Word + shape, never colour alone. The action line (`growing -> Bud - 20s`) sits under it.
- Place count lives on the tab: `Nursery 3/4`. An empty place is a `+ Take a seed` slot.
- Early game (friend 1): no dew/nectar/guest chips, no can, no lean, Garden tab hidden. Only the name, the ladder, "Nothing to do yet". Chips, can and lean appear at friend 2 (jar-unlock, pending KC).
- Disabled controls stay visible with the reason ("Not enough dew (have 1)"); hidden = not unlocked. Pest card keeps both outcomes up front; Ignore it is one tap, no confirm.
- Move to the Garden: one button, only at Bloom, no confirm.
- Naming: tap the name (pencil), edits inline.

## A - Select a cradle, act in the dock
Scene is a row of cradles; tap one, its card opens in the dock (same as the Garden).
Taps: tend 2, ignore 2, move 2 (1 if the cradle badge carries "Move"). Hides: all actions until selected.
Pros: identical to the Garden, so one pattern to learn; scales to 6+ places. Cons: ladder is cramped in a cradle (it clips at 4 across); the first thing you see is a pile of equal cradles.

## B - No dock, full card per cradle
Taps: tend 1, move 1, no selecting. Hides: nothing. Pros: everything visible with 1 to 3 friends. Cons: tall uneven cards, needs scrolling at 4+, loud (every lean ask and pest on screen at once), breaks B2's "scene never covered".

## C - Hero friend + place strip + dock (recommended)
The big friend and a full-width ladder on top, a strip of places below (status badge each), the dock shows only what needs a tap for the selected friend. Opens on the friend who needs you most, so a check-in is: tend 1 tap, move a bloom 1 tap when it's first in line (2 otherwise). Nothing to do: the dock says so and stays quiet. Hides: other friends' actions, one tap away in the strip.
Pros: ladder reads at a glance and is the biggest thing on screen (the "watching them grow" joy); fewest taps; clutter-free; same dock as the Garden. Cons: a little more screen than A, and the strip needs scrolling past ~6 places.

## Recommendation
C. Open points for KC: is the Nursery a tab beside the Garden (drawn) or part of one screen? Should a moved friend show a short pop in the Garden tab (badge count)?

## Discussion
(none yet)

## Decision
Pending
