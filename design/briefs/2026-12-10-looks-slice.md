# Brief: the Looks slice on the Meadow POC (patterns, more nursery spots, a second generation in minutes)

**Date:** 2026-12-10 · **For:** artist (hue names, pattern masks), then developer; tester on call only
**Status:** Approved (KC's direction, D182; the scope and numbers are PM calls, KC can override, D182 and D183) · In
design (Arthur's small spec), then In build (Devin)
**Links:** [plant friends R2.1–R2.6](../proposals/2026-12-10-plant-friends.md) · [Arthur's art read](../ui/2026-12-10-looks-dials.md) ·
[KC's notes](../playtest-2026-12-10.md) ("Meadow POC, red/yellow/blue start") · [#92 brief](2026-12-10-plant-friends.md) ·
Meadow POC (`npm run meadow`, port 4175)

## Intent
KC, after the red/yellow/blue start: "i think theres something here ... i keep wanting more slots for the nursery so i
can do more than one, i want faster upgrades so i can get more colors. if there were also textures that can be
influence that would be super fun. i really want to lean towards generative configurations like the color is right
now, not unique sprits".

## Who and why now
KC, on the POC, next play. Breeding looks is the candidate core hook (D181); this slice tests it with real choices:
*can I steer toward "a blue pumpkin with spots" without maths, and does it keep me coming back?*

**What the PM found walking the POC (2026-12-10):** a kept child shows "Full-grown in 167h 59m" and is ready to move
to the Meadow after 21 days (a pumpkin; 7 for a radish or hybrid), because friend stages run at real pace in the POC.
So the only pairings possible are the four starters' (orange, green, purple, the hybrid), and there is no second
generation for weeks. That wall, more than the ladder, is why "timelines are too long" and new colours feel locked.

## What success feels like
- "Ooh, a purple one, and it got Biscuit's spots!" Every reveal says where its looks came from, in words.
- "If I pair these two, the spots will turn into stripes." The player plans the next step by looking at two friends.
- "Two pairings going, and a third spot opens soon." Always something on the way; a fresh spot starts fast.
- A child from this morning is a parent this afternoon.

## Build scope (one build)
1. **A child can be a parent within minutes (D183 item 1).** In the POC, a kept child is ready to move to the Meadow
   as soon as it's kept (Grown and ready, no 7–21 day stages) `[PLACEHOLDER: 0; the real game sets raising time in
   the first-friend slice]`. Everything else about keeping and moving stays as built.
2. **Everyone in the Meadow stays awake in the POC (D183 item 2).** No water seats (today 5: the 6th friend naps and
   can't pair). Resting by choice still works. POC only; the water seat rule is paused with the water economy (D178).
3. **Nursery spots (D183 items 3–4).** Start with **2** spots; a **3rd opens after the player's 3rd pairing**, a
   **4th after the 10th** `[PLACEHOLDER: 2, then 3rd and 10th pairing]`. Each opens by itself, no cost, with a small
   "A new nursery spot!" moment; the next one shows as a faded spot with "Opens after N more pairings". Each spot has
   **its own pairing ladder** (10 s, 30 s, 1 m, 2 m, 5 m, 10 m, then 15 m repeating, unchanged), so a new spot starts
   at 10 s. A friend is in one pairing at a time (as built). Tray (3) and beds (2) unchanged.
4. **Colour stays the paint-mix blend (D182 item 4)**, as built. New: every colour shows **its name in words**, the
   nearest of Arthur's 16 named hues (the colour itself isn't snapped). Names show wherever looks matter: the friend's
   card, the nursery's reveal, the seed in the tray ("Plum pumpkin, butter spots").
5. **Patterns, a dial the player can steer (D182 items 2, 5).** 6 patterns `[PLACEHOLDER: names last]`: plain, spots,
   stripes, rings, patches, dipped (dipped replaces speckles, which merge with spots at 36px). Drawn as one SVG mask
   each, clipped to the body like today's Dipped. Pumpkins and radishes only; the hybrid keeps its built two-tone and
   takes no pattern (it can't pair, so it's never a parent).
   - **How patterns pass on (the whole rule):** a child takes **one parent's pattern, with that pattern's colour**,
     50/50. **If both parents have the same pattern, the child gets the next one along**: plain → spots → stripes →
     rings → patches → dipped → plain `[PLACEHOLDER: order, Desireé]`. A new pattern's colour is the paint-mix of the
     parents' pattern colours (a plain parent counts its body colour).
   - **Pattern colour reads on every body:** the rules store its hue; the art sets its lightness to at least 3:1
     against the body (pale spots on a deep body, deep on a pale one). Its name is the hue's name ("butter spots").
   - **The starters** `[PLACEHOLDER: Desireé may change]`: Bramble (red) plain, Biscuit (yellow) spots in a deep
     plum, Moss (blue) stripes in cream, Pip (radish) plain.
6. **The look shows before planting** (R2.6 item 3): the nursery's opened seed and the tray's seed show the child's
   colour and pattern, with the words.
7. **The lineage line, if cheap (D180, D181 item 7).** Each friend's card says whom they came from: "Child of Bramble
   and Moss". If it stays cheap, a second line names the nearest starter ancestor: "Moss's great-grandchild" (shortest
   path; a tie goes to the first-listed parent) `[PLACEHOLDER: wording, Desireé and Arthur]`. Store the parents on the
   friend when they move to the Meadow. No family tree screen. If it isn't cheap, ship 1–6 and say so.

**Order:** Arthur first (small): the 16 hue names with reference colours spread across light and deep values, the 6
mask shapes and the lightness rule's numbers, the "new spot" and faded-spot look. Then Devin. Then Arthur spot-checks.
**Saves:** a fresh POC save is fine (it's a test bed); if the old save can't load, the build note tells KC.

## Acceptance checks
- A kept child can be moved to the Meadow at once and paired in the same session; a third-generation friend is
  reachable in under 30 minutes of active play.
- With 5+ friends in the Meadow, all are awake; none nap for water.
- Two pairings can run at once from the start; the 3rd spot opens after the 3rd pairing and the 4th after the 10th;
  each new spot's first pairing takes 10 s, and each spot climbs its own ladder.
- Pattern rule (unit tests): different patterns → the child has one of the two, with that parent's pattern colour;
  same pattern → the next along the ring; plain × plain → spots; the hybrid has no pattern.
- Colour is unchanged from today's blend (existing tests stay green); every friend, reveal and tray seed names its
  colour and pattern in words.
- Pattern colour meets 3:1 lightness against its body for every hue pair (a unit test over the 16 × 16 names).
- Patterns read at 36px (packets, tray) and 64px (Meadow); spots and dipped don't merge; a dipped pumpkin doesn't read
  as the hybrid (Arthur's spot-check).
- Lineage line (if built): the right parents on every child; the ancestor line is right three generations down.
- `npm test` and `npm run e2e` green; `npm run meadow` builds and starts.

## Out of scope (this slice)
- **Folk forms** and any unique sprites (moved to later, D182 item 3), and their clue silhouettes.
- **Leaves and shape dials** (Arthur: leaves next, shape last).
- **The huff** (H1) and any greeting work; **a spend currency** (blossoms, C2); costs on nursery spots.
- Desireé's "matching parents step one neighbour" rule **for colour** (D182 item 4); a 16-hue snapped palette.
- Changing the ladder's numbers, the tray or the beds; the first pollination and the first-friend slice (R2.5, slice 2).
- A family tree screen, pods (L3), chimeras (L2), neighbours.
- Simon's drift check (L5): only if play shows families going samey.
