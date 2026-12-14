# Pollinate mode: picking a partner on the Meadow (UX exploration, Arthur)

**Date:** 2026-12-11 · **Asked by:** KC via the main session · **Status:** UX exploration only. No mockups and no UI
changes: the build waits for the Meadow/garden visual redesign (art polish is parked per KC).
**KC's note, verbatim** ([playtest log, "First-friend slice play"](../playtest-2026-12-10.md)): "Ui awkward: when
pollinating, all options show up in the dialogue. I keep wanting to go into 'pollinate mode' expecting the dialog to
disappear and I can pick from the meadow directly. Run the idea with Arthur, no mocks needed just a cursory visual
design for ux to decide if my idea is better or if there are better alternatives not considered yet."
**Constraints** (Desireé's [batch A](../proposals/2026-12-11-pollination-batch-a.md), pending Paige): a plant is in one
pollination at a time (A1-1); busy plants stay **visible, marked busy with time left**, in any picker or mode (never
hidden); a cancelled pollination never happened (A2-1); finished seeds stay wrapped until tapped (A3-2).

## The problem (what KC sees and feels)
Today: tap a plant → its popover → `🐝 Pollinate` → the **same popover** swaps its body for `🐝 Pollinate Pip with:`, a
grid of every other plant (face, name, "Makes a …"; resting last, blocked) and Cancel. The plants are already standing
in the Meadow behind the popover, so the list is a second copy of them. It feels like filling in a form about the
Meadow instead of acting *in* it. The popover also covers part of the Meadow while it's open.

**Goals:** pick a partner where they stand; keep the "what would they make" hint; who's busy or resting reads at a
glance (not by colour alone); 3 taps or fewer (plant → Pollinate → partner, as today); no confirm (Undo covers a wrong
pick, and A2-1 makes a later cancel free); one thumb on phone; works with keyboard and screen reader.
**Non-goals:** the Meadow's layout and art (the redesign), the rules (batch A), cancel wording.

**One thing the phone shows:** at 390 px the Meadow is tall. The nursery fills most of the first screen and the plants
stand below it, so in a "pick on the Meadow" mode **some partners are off-screen**. Any option has to answer that.

---

## Option 1. KC's pollinate mode (the dialog goes away, pick on the Meadow)
`🐝 Pollinate` closes the popover. The Meadow enters a mode: a slim banner pinned to the top of the Meadow, the starter
ringed, every other plant tagged with what they'd be.

```
┌──────────────────────────────┐
│ 🐝 Who visits Pip?   [Cancel]│  ← pinned banner (sticky while you scroll)
├──────────────────────────────┤
│   (Pip)◎        Moss         │  ◎ = starter ring, "🐝 picking"
│              [Makes squash]  │
│   Bramble       Fern         │
│ [🐝 with a bee   [🌙 Resting] │  busy: desaturated + clock pill, not tappable to pick
│     0:40 left]               │
└──────────────────────────────┘
```
- **Taps:** plant, Pollinate, partner = **3** (same as today). The pick starts the bee at once, with the Undo toast.
- **Busy / resting:** the tile stays, desaturated, with a full-contrast pill: `🐝 0:40` (busy) or `🌙 Wake first`. A tap
  on it gives the existing blocked-tap hint ("Moss is with a bee, 0:40 left"). Never colour alone: the pill has an icon
  and words.
- **Hidden to get there:** the popover, everything else on the Meadow (gift pips, nursery taps) is inert in the mode.
- **Phone:** the scene is the picker, which is what KC wants, but partners below the fold mean scrolling mid-mode
  (the banner has to stick). "Makes a hybrid" tags on every tile add clutter on a small Meadow; with 6+ friends they
  crowd.
- **Desktop:** best case. The whole Meadow fits, the popover was beside the tile anyway, the mode reads instantly.
- **Accessibility:** modes are the hard part. Focus has to move to the banner, an `aria-live` line says "Pick a partner
  for Pip: 2 free, 1 with a bee, 1 resting", Esc and Cancel leave, each tile's label changes for the mode ("Moss, makes
  a squash, pick"), and Tab order has to walk the Meadow tiles in reading order. Doable, but it's state spread across
  every tile, and the off-screen partner is invisible to a sighted keyboard user until focus scrolls to it.
- **Pros:** spatial and direct; the Meadow is the stage; matches how KC already reaches for it.
- **Cons:** off-screen partners on phone; the "makes a …" hint gets cramped on tiles; a full-screen mode with every
  tile relabelled is the most work and the easiest to get subtly wrong for screen readers.
- **Size:** medium.

## Option 2. Mode plus a partner tray (KC's idea, with the list shrunk to a strip) — recommended
Same mode as option 1, but the dialog doesn't vanish entirely: it **collapses into a docked tray**, one row of small
partner chips. Both the Meadow tiles **and** the chips pick. On phone the tray sits above the tab bar (thumb zone);
on desktop it sits along the top of the Meadow card.

```
┌──────────────────────────────┐
│   (Pip)◎        Moss         │  Meadow live: tap a plant to pick
│   Bramble🐝0:40  Fern🌙       │  (tiles show only the state pill, no result tags)
│          …scroll…            │
├──────────────────────────────┤
│ 🐝 Who visits Pip?    Cancel │  ← tray, docked above the tab bar
│ [Moss ▸squash] [Fern 🌙] [Bramble 🐝0:40] →│  chips scroll sideways
└──────────────────────────────┘
```
- **Taps:** **3**, either way (plant, Pollinate, then a tile or a chip).
- **Where things live:** the "Makes a …" hint moves to the chips (they have room for a second line), so the Meadow
  tiles carry only the state pill (busy/resting) and a ring for "can pick". Less clutter on the scene than option 1.
- **Busy / resting:** in both places: the chip stays in the strip (last, in the same order as today's
  `partnerOrder`), with `🐝 0:40` or `🌙`; the tile shows the same pill.
- **Phone:** off-screen partners are always one thumb-reach away in the tray; the scene stays visible above it. The
  tray is short (about 96 px), so it covers far less than today's popover.
- **Desktop:** the tray is a small strip; most players will just click the Meadow. Nothing lost.
- **Accessibility:** the **tray is the keyboard and screen-reader path**: focus goes to the tray's title on entering,
  chips are a normal row of buttons (≥44×44, the same focus ring as every button), Esc/Cancel leave and focus returns
  to the starter's tile. The Meadow tiles are an extra for pointer and touch, so they don't need a full relabel to be
  usable (they still get a mode label, but nothing depends on it). One `aria-live` line on entering.
- **Pros:** gets KC's feeling (dialog gone, Meadow live) without the phone's off-screen problem or the screen-reader
  risk; keeps the result hint readable; reuses today's partner list, just as a strip.
- **Cons:** two ways to pick the same thing (some redundancy); the tray is one more docked bar the redesign has to
  place (it should be the same slot toasts and the gardener's bubble avoid).
- **Size:** medium (a little more than option 1 in pieces, less in risk).

## Option 3. Keep the dialog, but slim it (baseline)
No mode. The popover's picker becomes a single row of faces with one-line results, busy and resting chips last; the
popover shrinks to fit.
- **Taps:** 3. **Phone:** still covers the Meadow; the list is still "a copy of the Meadow". **Desktop:** fine.
- **Accessibility:** the simplest: it's what's built, already a focus-managed popover.
- **Pros:** smallest change; no mode state. **Cons:** doesn't answer KC's feeling at all; it's tidier, not different.
- **Size:** small.

## Option 4 (bold). Start from the nursery spot: "who meets here?"
Flip the entry point. Tap an empty nursery spot (or its `Free` pill) → the spot opens into two empty seats
`( ? ) 🐝 ( ? )` and the Meadow is live. Tap two plants on the Meadow (or chips in the same tray as option 2), they
drop into the seats, and the second pick sends the bee.
```
        ┌───────────────┐
        │ (Pip) 🐝 ( ? ) │  ← the spot itself is the dialog
        │ makes: …       │
        └───────────────┘
```
- **Taps:** spot, plant, plant = **3**. The starter-first path (plant → Pollinate) can stay as a second door into the
  same mode, with the first seat pre-filled.
- **Pros:** the nursery becomes the place where pairings are *made*, not just where seeds sit; with several spots you
  choose *where* the seed goes (today that's implicit); the result preview lives in the spot as the seats fill, which
  is a lovely "setting a table for two" moment; it pairs naturally with A3's wrapped seed sitting in the same spot.
- **Cons:** two picks in a mode (more state to cancel or undo mid-way: tapping a seated plant takes them back out);
  the nursery is at the top and the plants are below on phone, so seat and plant are far apart unless the tray from
  option 2 comes along; a bigger idea to drop into a layout that's about to be redesigned.
- **Accessibility:** like option 2 if it uses the tray; worse without it.
- **Size:** medium to big. Worth keeping in mind **for the Meadow redesign**, not now.

**Not proposed:** drag the bee from one plant to another. Charming on desktop, but dragging needs a tap alternative
(WCAG 2.5.7) and is fiddly one-handed while scrolling; if the redesign wants it, it's a flourish on top of option 2's
taps, never the only way.

---

## In passing: how a wrapped, ready seed shows (A3-2)
- **Growing:** the closed shell in its spot with a timer pill `0:40` (as now), plain.
- **Ready:** the shell gets a **ribbon band in the two parents' colours** and a **`Ready` pill with a bow mark** (shape
  + word, not colour alone; the parents' colours are decoration only). A small, slow wiggle every few seconds (about
  600 ms, ease-in-out, a few degrees); under reduced motion, no wiggle, the pill carries it.
- **The tap:** the whole spot is the target (well over 44×44). Label: "Pip and Moss's seed, ready to open". Opening
  plays the existing hatch moment in place, then the card with Take.
- **Not:** no glow pulse, sparkle burst, rarity colours or a 🎁 present emoji, to keep it a gift from your plants and
  not a loot box (Desireé's caution). No count badge on the Meadow tab that grows while they wait; at most the tab's
  existing quiet dot.

## Recommendation
**Option 2: KC's pollinate mode, with the list shrunk to a docked tray.** KC's instinct is right: the Meadow should be
where you pick, and the dialog should go. The tray is what keeps it working on a phone (partners below the fold) and
for keyboard and screen readers, and it gives the "makes a …" hint a place that doesn't clutter the scene. Same 3 taps
as today; what's hidden is the popover and every non-picking tap on the Meadow while the mode is on.
Keep **option 4** for the Meadow redesign brief: starting from the nursery spot may be the better shape once the
nursery and the plants share one screen.
Build none of this until the redesign; the #203 fix (busy partners shown as busy in today's picker) doesn't need to
wait.

## Discussion
_(KC's and Paige's pushback, and my replies)_

## Decision
Pending.
