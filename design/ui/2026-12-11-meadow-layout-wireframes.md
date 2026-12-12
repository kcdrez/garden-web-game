# Meadow layout wireframes (2026-12-11)

Low-fidelity, phone width (~390px). Builds on `2026-12-11-jar-nectar-ux-review.md`. Button rule: enabled / disabled-with-reason / hidden. Layouts are free to change; Devin is not regrouping.

Each wireframe shows: Pip (shade lean), Ana (Open-handed, with Settle later), a dish out then a guest arrived, jars, guest book.

**Greyscale wireframes (KC asked for a middle ground):** [page](mockups/meadow-layout-wireframes.html) · PNGs: [all](mockups/meadow-layout-all.png), [A](mockups/meadow-layout-A.png), [B](mockups/meadow-layout-B.png), [C](mockups/meadow-layout-C.png). The ASCII below is kept for tap counts and pros/cons.

---
## Option A: Pantry strip above the field (review's option; small)
Shared stuff in one strip; cards hold only per-friend actions.
```
+--------------------------------+
| MEADOW                         |
+--------------------------------+
| PANTRY                         |
| 🫙 Dew 6/30     🍯 Nectar 12/30 |
| 🍯 Dish out by Pip · guest 1:42|
|   (arrived: 👋 Welcome guest)  |
| 📖 Guest book 1 of 3 🦋 ❔ ❔    |
+--------------------------------+
| Pip · Shade lean               |
| [ 💧 Gather dew · +3 ]         |
|   Ready in 0:23  (if blocked)  |
| [ 🍯 Set out a dish · 6 nectar]|
|   Needs 6 nectar · jar has 2   |
+--------------------------------+
| Ana · Open-handed              |
| [💧 Dew +2] [🌼 Nectar +2]     |
|  pick one per visit (smaller)  |
| [ 🍯 Set out a dish · 6 nectar]|
| [Settle later]  (secondary)    |
|  -> in place: [☀ Sun][🌙 Shade]|
+--------------------------------+
```
Taps: gather 1, dish 1, welcome 1 (button in strip), settle 2.
Pros: totals + guest status always in one place; cards short. Cons: welcome button lives away from the friend who has the dish.

---
## Option B: Sticky jar bar on top, guest on the friend (medium)
Jars are a thin always-visible bar (also useful in the garden for the can). Dish and guest live on the friend's card, so the dish is next to who it is for.
```
+--------------------------------+
| 🫙 6/30   🍯 12/30   📖 1/3    |  <- sticky bar, tap 📖 opens book
+--------------------------------+
| Pip · Shade lean               |
| [ 💧 Gather dew · +3 ]         |
| ---- dish ----                 |
| 🍯 Dish is out · guest in 1:42 |
|   Likely to visit: 🦋 🐦       |
|  (arrived: [ 👋 Welcome ])     |
+--------------------------------+
| Ana · Open-handed              |
| [💧 Dew +2] [🌼 Nectar +2]     |
| [ 🍯 Set out a dish · 6 ]      |
| [Settle later]                 |
+--------------------------------+
| 📖 GUEST BOOK (opened from bar)|
| 🦋 butterfly  ❔  ❔             |
+--------------------------------+
```
Taps: gather 1, dish 1, welcome 1 (on the card), book 1 (opens). Pros: jars visible while scrolling; guest sits with its friend. Cons: bar takes screen height on small phones; the guest book is hidden a tap.

---
## Option C: Everything on the friend's card (bigger)
No shared strip. Each card has a mini-header with the jar it uses and its own dish row; the guest book is its own tab-like row at the bottom of the field.
```
+--------------------------------+
| Pip · Shade lean               |
| 🫙 Dew 6/30                    |
| [ 💧 Gather dew · +3 ]         |
| 🍯 Dish out · guest 1:42       |
| 📖 Pip's guests: 🦋 ❔           |
+--------------------------------+
| Ana · Open-handed              |
| 🫙 6/30   🍯 12/30             |
| [💧 Dew +2] [🌼 Nectar +2]     |
| [🍯 Set out a dish · 6 nectar] |
| [Settle later]                 |
+--------------------------------+
```
Taps: same as above, no scrolling to find anything per friend. Pros: no hunting; each friend self-contained. Cons: jar totals repeated on every card; one-dish-at-a-time rule is hard to see; long with many friends.

---
## Recommendation
**Option A.** Smallest, matches the review, one glance for numbers and guest status. If testing shows the welcome button is hard to find, borrow B's trick: show the dish/welcome row on the friend's card too (status only in the strip).
