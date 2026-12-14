# Spot-check: Looks slice (eb02506)

**Date:** 2026-12-10 · **By:** Arthur · **Build:** meadow, http://localhost:4175, fresh profile · **Against:**
[looks-slice spec](2026-12-10-looks-slice-spec.md)
**Checked:** phone 390×844 and desktop 1280×900; start, two pairings (Biscuit × Moss, Bramble × Pip), both opened,
a seedling taken to the tray, a third pairing opening spot 3.

**Verdict: no blockers.** It looks like the spec: painted marks inside the ink line, look words on the friend card,
spot, seedling card and packet (its accessible name too), Free / Opens-after / closed / opened spots all read.
Spots, stripes and the hybrid's pale bottom read at Meadow size and at packet size.

## Devin's four points

| # | Point | My call |
|---|---|---|
| 1 | "A new nursery spot" appended to the pairing toast, no "!" | **Accept.** Keeping Undo matters more; the `New` mark on the spot carries the moment. The toast runs to 3 lines on phone, which is fine. |
| 2 | Desktop keeps 2 columns (Meadow is a 400px panel) | **Accept, my spec was wrong.** 4 columns in ~360px would crush the labels. I'll fix spec §5 and the style guide: 2 columns at every width, 176px spots from 1200px. |
| 3 | Seedling card's look words on their own line | **Accept.** The title is already `Biscuit × Moss`, so its own line reads better than the sub line I specced. |
| 4 | Awake/Resting still says `0 💧/hr` | **Change the words (polish).** `0 💧/hr` reads like a bug next to Resting's `No Water`. Show `No Water · Gift grows` when upkeep is 0. **For Paige/Desmond:** with no upkeep, Awake vs Resting is no longer a choice in the POC, so hiding the switch there may be better. Not my call. |

## Polish (none of these block KC's play)

1. **The spot's screen-reader name has no look words** (`Nursery: Biscuit and Moss's seedling, new`). People who
   can see the spot get the look with 0 taps; screen-reader users need 1 tap to open the card. Add the look to the
   label (`…seedling, mint pumpkin, butter stripes, new`). Fix this one first.
2. **Pale pattern colours deepened by the 3:1 rule don't look like their name.** On a mint body, "butter stripes" are
   drawn olive-brown. The words are correct and the stripes read, but the name and the colour disagree. This comes
   from my rule in spec §3, not from the build. I'll follow up with an option (e.g. pale the body instead, or name
   the drawn colour); no code change yet.
3. **The not-open spot's dashed circle fills the whole cell** and the `Opens after…` pill sits over its lower edge
   (phone and desktop). Spec: a dashed oval around the dimple. Suggest an inset oval (about 80% of the cell) with the
   pill inside it.
4. **The selected spot's ring is a circle that cuts across the look label** (the label pokes out at both sides).
   Use `--radius-lg` on the selected nursery spot instead of 50%, or inset the ring.
5. **Reduced motion:** `.free-spot.arriving` (spot-pop) has no `prefers-reduced-motion` rule. Spec: fade in over
   `--dur-base` instead.

## Not checked

Top-dipped vs the hybrid, and rings/patches at 36px: the start can't breed them in a few pairings. I'll look when a
save has them.
