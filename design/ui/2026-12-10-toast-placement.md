# Where the Undo toast sits on a phone

**Date:** 2026-12-10 · **Owner:** UI designer · **Size:** small (CSS only, ~15 lines; no JSX)

## The question
KC, 2026-12-10: at 390px the Undo toast sits at the bottom of the screen and partly covers the seed
dock: a packet's price, the seed card's "Plant" line, the Return button and the dev toggle. The dock
isn't pinned, so no fixed offset clears it at every scroll position. At 1280px it covers nothing.
The L3 phone mockup ([lp-l3-phone.png](mockups/lp-l3-phone.png), phone 2) drew the toast higher,
over the grass between the bed and the dock.

**Must:** Undo stays easy to reach with a thumb, and the toast never covers what the player just
acted on. **Scope:** only where the toast sits; nothing else changes.

## What's built (measured 2026-12-10, 390×844)
- The toast is `position: fixed; bottom: 24px` (`.toast-viewport`): 52px tall at y 768–820.
- The sticky top bar is 58px. The bed runs y 68–404, the dock starts at 420 (16px gap) and is
  ~540px tall, so the page scrolls about 600px and the dock is never fully on screen.
- **Every Undo toast comes from the bed:** harvest (Sell / Notes), dig up a plant or herb, Let it
  stay, Graduate. All are tapped on a plot or pot, through its details popover. So "what the player
  just acted on" is always a plot or pot, and the plot is always on screen when the toast appears.
- Covered today: at the page top, the potato packet's price and the dev toggle (`Plant` line just
  under it); scrolled to the seed card, its **Return** button. The player's next tap after a
  harvest is often in the dock (pick a packet to replant), so this is the worst place to block.

## Options
Mockups are the real app at 390px, deviceScaleFactor 2, with each option's CSS applied (B's
position is placed by a script). Board: [toast-placement-board.png](mockups/toast-placement-board.png)
(page: [toast-placement-options.html](mockups/toast-placement-options.html)). Two scenes each:
**top** = graduate Pip (top row of the bed, page at the top); **dock** = sell the pumpkin, page
scrolled 150px so the seed dock is in view. A dashed blue box marks the plot just acted on.

| | Now | A · top bar | B · at the plot | C · seam (pick) |
|---|---|---|---|---|
| Top scene | [now-top](mockups/toast-now-top-phone.png) | [a-top](mockups/toast-a-top-phone.png) | [b-top](mockups/toast-b-top-phone.png) | [c-top](mockups/toast-c-top-phone.png) |
| Dock scene | [now-dock](mockups/toast-now-dock-phone.png) | [a-dock](mockups/toast-a-dock-phone.png) | [b-dock](mockups/toast-b-dock-phone.png) | [c-dock](mockups/toast-c-dock-phone.png) |
| Controls covered (top / dock) | packet price, dev toggle / Return | **the acted-on plot** + 3 row tags / **the acted-on plot** + Radish | 4 plots + a pot / 4 plots | none / none |
| Undo's height on screen | 768 (bottom) | 66 (top) | 144–240 | 262–464 (middle) |

### A · Pinned under the top bar
`.toast-viewport { top: 66px; bottom: auto }`. Always in the same place, under the sticky resource bar.
- **Pros:** one line of CSS; never touches the dock; predictable spot; reads like a status line.
- **Cons:** **fails the must.** At the top of the page it lies on the bed's top row, so graduating
  or harvesting a row-1 plot covers that very plot (both scenes do). It's also the hardest place to
  reach with one thumb on a 390×844 phone, right when Undo matters.
- **Size:** small.

### B · At the plot you acted on
The toast appears just under the plot or pot you tapped (above it if there's no room), where its
details popover just was, and scrolls with it. Same idea as the R2 callout ("the tap answers right
where you tapped").
- **Pros:** the best reach: your thumb is already there; the plot itself is never covered;
  it clearly says *which* plot the Undo belongs to.
- **Cons:** it lies on the next row of plots (4 plots and a pot in the top scene) for 4 seconds, so
  a quick second harvest has to wait or swipe it away. The spot moves every time. Needs JS (the
  toast must know which plot was tapped; non-plot toasts need a fallback), so it isn't CSS-only.
- **Size:** medium (a little state + positioning code in `Toast.tsx`/`useToast`).

### C · In a seam under the bed (recommended)
Reserve a 52px row between the bed and what follows it (pot card or dock), and anchor the toast
into it with CSS anchor positioning. It's the spot the L3 mockup drew: over the grass, between the
bed and the dock. The toast scrolls with the seam; it's clamped so it never hides under the top bar
or falls off the bottom.
- **Pros:** **covers nothing** in either scene (no plot, pot card or button; checked by box
  overlap). It's outside the bed, so it can never lie on the plot just acted on, and outside the
  dock, so the next tap (pick a packet) is free. Mid-screen at the page top (y 412–464), the easiest
  height for a thumb. Always in the same place relative to the garden. CSS only; two-line messages
  ("Dug up the Butternut Squash · seed back") still fit the 52px row (measured).
- **Cons:** the dock sits 52px lower on phones even when no toast is up (a strip of grass). At the
  page top the first packet row is still on screen (dock top 420 → 472). If the page is scrolled
  far past the bed (to the yard places), a toast from there clamps under the top bar; those toasts
  never carry Undo, so it's acceptable.
- **Browser support:** CSS anchor positioning (Chromium, Safari 26+; check KC's phone browser).
  Without it the `@supports` block is skipped and the toast stays where it is today, at the bottom.
- **Size:** small.

## Recommendation
**C.** It's the only option that meets both musts at every scroll position measured, it's the spot
KC's L3 mockup already chose, and it's CSS only. B has better reach but trades the dock problem for
a "covers the next plot" problem; A fails the must outright.

Tap counts are unchanged in every option: Undo is 1 tap; nothing is added or hidden.

### CSS for the developer (option C)
Add at the end of the Toast block in `src/style.css` (after `button.toast-undo:hover`). Desktop
(≥1200px) is untouched; 760–1199px gets the same seam, since that's the same one-column layout.

```css
/* Phones and tablets: the Undo toast sits in a seam reserved under the bed, so it never lies on a
   plot (what you just tapped) or the dock (what you tap next). Without anchor support it stays at
   the bottom (above). */
@media (max-width: 1199px) {
  header.top { anchor-name: --top-bar; }
  .bed { anchor-name: --bed; margin-bottom: 52px; } /* the seam: one toast row (--toast-h) */
  @supports (anchor-name: --a) {
    .toast-viewport {
      position-anchor: --bed;
      bottom: auto;
      /* In the seam; never under the top bar; never past the bottom of the screen. */
      top: clamp(calc(anchor(--top-bar bottom) + var(--space-4)),
                 calc(anchor(--bed bottom) + var(--space-4)),
                 calc(100dvh - 52px - var(--space-7)));
    }
  }
}
```

Notes for the developer:
- The toast's `min-height: 52px` and the seam's 52px are the same number; if one changes, change
  both (proposed token name `--toast-h` when it's tokenised).
- Nothing else changes: animation, swipe-down to dismiss, F8, the live region and the 4s timer all
  work as before (checked in Chromium: the toast follows the seam as the page scrolls).
- On approval I'll update the style guide's Toast row ("above the dock" → "in the seam under the
  bed on phones; bottom centre on desktop").

## Discussion
- Considered "bottom, with the dock reserving space": the dock isn't pinned, so a reserved strip
  only helps when the page is scrolled to the very bottom. Dropped.
- Considered the L3 spot as a fixed screen height (e.g. 47% down): right at the page top, but it
  lands mid-packet-grid once you scroll. C is that spot, made to follow the garden.

## Decision
C rejected (KC, 2026-12-10): "I'd rather not permanent white space for one occasional toast."
A also fails (covers the plot just acted on). Remaining: B (just under the acted-on plot), or a new
option with no reserved space and no jump, e.g. Undo shown on the plot or pot itself for 4 s.

**B (KC, 2026-12-11), for now, to be judged in play.** Built in cc21519: on phones (max-width 759px)
an Undo toast sits 8px under the plot or pot it belongs to, flips above if there's no room, centred
on it and clamped 8px from the screen edges, avoiding an open details popover; if neither side fits,
bottom centre. Tablet/desktop and toasts with no Undo stay at bottom centre.
Rejected: A (covers the plot just acted on), C (KC: permanent white space for an occasional toast).

Open notes for KC to judge in play:
- If the player scrolls during the toast's 4 s, it can slide over the sticky top bar.
- It covers the next row of plots for 4 s.
- 760–1199px screens (tablet, small laptop) keep the bottom-centre spot.
