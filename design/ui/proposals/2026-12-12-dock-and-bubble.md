# Dock card and the plant's voice (KC's B2 feedback, D285)

**Question.** (1) Since B2, the friend's dialogue lives in the docked card, far from the plant. (2) The card should vanish when nothing is selected. How do we avoid the scene jumping width when a friend is picked?

**KC's direction.** Dialogue near the plant; card hidden when nothing is selected. Placeholder-art level, cheap to build.

**Feel.** The plant talks to you where they sit; the card is the "tools" drawer you open for a friend, not their voice.

## Options

**A. Bubble + overlay card (recommended, small).** The scene is always full width. The card slides in over the right edge (on phone: the popover it already is, one behaviour for both). Dialogue shows in a bubble above the selected plant.
```
 no selection              friend picked
+----------------------+  +----------------------+
|                      |  |     (Hi! I lean...)   |
|   [p]   [p]   [p]    |  |   [P]   [p]  +------+|
|                      |  |               | CARD ||
+----------------------+  +---------------+------+
```
Pros: no reflow, no jump, one code path for phone and desktop; bubble anchors to the plant's position. Cons: card can cover plants at the right edge; mitigation: if the picked plant is under the card, the scene pans (shifts) that plant left by card width (transform only, 200 ms, no layout change).

**B. Bubble + reserved column.** Column stays reserved but empty (a quiet "pick a friend" hint) when nothing is selected. Pros: zero overlap, simplest layout. Cons: this does not really hide the card (KC asked it to disappear), and wastes a third of the screen.

**C. (Bold) Bubble only, card on demand.** Tapping a plant shows only the bubble with the line and two or three quick buttons (tend / Ignore it / gather); the full card (dish, lean, move) opens from a "More" button in the bubble. Pros: fewest taps for a check-in, the scene is the whole UI. Cons: bigger rework, bubble gets crowded, small tap targets risk; it needs its own wireframe.

## Shared rules (all options)
- Bubble: surface colour, border, small tail pointing at the plant, max ~2 lines (about 160 px wide, tail to the plant), text size body-sm, 4.5:1 contrast. A new line fades in (150 ms; instant under reduced motion) and stays until you pick another plant or dismiss it. It is also in an `aria-live="polite"` region so screen readers hear the line.
- Deselect: tap empty scene, tap the selected plant again, or Esc; the card then slides out (200 ms, instant under reduced motion).
- Bubble flips below the plant if there is no room above it.
- Pest and stage words stay on the card; the bubble is voice only, so nothing is said twice.

## Recommendation
**A.** Overlay (never reflow) so the scene never jumps; the bubble carries the voice; pan the plant clear of the card if needed. It is a small build: a positioned element, a selected-state flag on the card and one transform. Rejected for now: B (doesn't deliver "disappears"), C (revisit after the zones, D283, when the band layout settles).

## Discussion
Open for KC: should the bubble keep the last line after the card closes (fade after ~5 s), or vanish with the selection? I lean to fade after 5 s so the line isn't lost.

## Decision
Pending.
