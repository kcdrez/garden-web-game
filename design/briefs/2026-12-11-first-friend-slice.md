# Brief: the first-friend slice (one friend of your own, in the gardener's Meadow)

**Date:** 2026-12-11 · **For:** Devin (build), Desmond (the few new lines), Arthur (a glance at the corn body only; no art
pass, D184); tester on call only
**Status:** Approved (KC's picks D189–D209; the build order and the PM calls below are PM calls, KC can override) ·
Built (5bbfac8, without items 8 and 10) · KC played it: [quick check + KC's notes](../playtests/2026-12-11-first-friend-quick-check.md) ·
item 8 dropped, shop / coins / water hidden ([D211](../open-questions.md)) · T2 count held at 4 (D210)
**Links:** [proposal, rounds 1–4](../proposals/2026-12-11-first-friend-slice.md) (round 4's build scope is the source) ·
[D189–D209](../open-questions.md) · placeholders: [#96](../open-questions.md) · [KC's answers](../playtest-2026-12-10.md)
("first-friend slice", rounds 1–4) · parent brief: [life with your plant friends](2026-12-10-plant-friends.md) ·
previous slice: [Looks](2026-12-10-looks-slice.md) · code: `src/mode.ts`, `MEADOW_START` in `src/game/content.ts`,
`src/game/meadowStart.ts`, `inheritPattern` in `src/game/patterns.ts`

## Intent
KC (#92): "a master gardener ... you plant it and within the first few minutes it sprouts, gets a name, has little
dialog". After four rounds: your first act is picking one of the gardener's elders; their own seed becomes **your
first friend, a true primary, visibly theirs**. You raise them, name them, and when they flower you make your first
cross. KC on the first choice (D191): "Need choice here to jump start the emotional investment."

## Who and why now
KC, on the Meadow builds (phone, `meadow-dev`; then `meadow`). The Meadow start is "much more fun" (D187), but it hands
you four grown strangers and "too many choices at the start". This slice tests whether owning *one* friend from the
first second makes pairing feel like family rather than a colour machine, before anything wider is built (#95: the
larger game stays open).

## What KC should feel
- **0:00:** "Bramble's little red one, and it's mine." One choice, not a menu.
- **~0:40:** "Oh, *you're* spicy." The voice is the surprise, and the name lands on it (S2).
- **~3:00:** pride when they flower and walk into the Meadow beside the elders; then "my red and the gardener's
  blue… purple": the first cross is a plan, about *my* friend.
- **~15–20 min:** "You got spots! There must be something else pollinating nearby…": a surprise that points past the
  garden.
- **Coming back after a while:** something was waiting (a seed on offer, a friend's line), never something lost.

## Settled across rounds 1–4 (KC decisions unless marked)
- **The start: F2** (D204, bends O3, D189): pick one elder; their own seed (selfed) is your first friend. The first
  cross comes when your friend flowers.
- **Raising: R2** (D190): sprout, leaves, flower; each step after the first waits for your tap, a line per step;
  flower = can pair and joins the Meadow. Numbers are placeholders to feel.
- **The first pollination: P2** (D191): you pick the elder; a friend may pair with their own parent (backcross, D196).
- **The special moment: S2 + S3's greeting lines** (D194): voice revealed at sprout, then naming; the parent(s) greet.
- **The huff: H1** (D186 item 1): a one-line tease that ends warm, spicy friends only, no state.
- **N1 Chat** (D195): in, optional, **cut first**.
- **One kind: K4 with corn** (D208): three elders, red, yellow and blue corn, all plain; pumpkins saved for a later
  unlock.
- **Other primaries: G1 on PC1** (D205): each unpicked elder offers their own seed, one per return. KC accepts that it
  cheapens the first pick a little, for the tutorial's sake.
- **Patterns: T2** (D207): the 4th pairing's seed comes out spotted, with KC's line. **Plain × plain stays plain,
  always** (D209).
- **Hidden stays hidden** (D185): gifts, honey, research, the Awake switch. **No currency: C3** (D186 item 2; the
  pairing timer is the only limit).
- "One at a time" (D192) is a reading, not a cap. The 15 m hold and the ladder stay (D187 item 3).

## Build scope, in cut order (Desmond's round 4; cut from the bottom)
**Meadow builds only:** `meadow` and `meadow-dev` (the `MEADOW` flag in `src/mode.ts`). The normal `dev` and `play`
builds are unchanged, and their tests stay green.
1. **A fresh save:** three elders, corn, red / yellow / blue, all plain, all in flower; voices spicy (red), eager
   (yellow), generous (blue). The elders carry the gardener's mark; the lineage line skips them. Pip and the hybrid are
   gone from the start.
2. **The first choice (F2):** the gardener's prompt; tap an elder to hear their voice; pick one; their own seed (a
   self-pairing, as built: their colour blended with itself, voice rolled as built) opens in a nursery spot; plant it
   in the one open bed.
3. **Raising stages (R2):** as above.
4. **S2 and S3:** voice revealed at sprout, then the name prompt; the parent greets (one line for a selfed child, two
   for a cross).
5. **The first pollination** when the first friend flowers: the gardener's line, pick an elder (P2), parent allowed;
   "one of yours" in the picker from then on (never elder × elder).
6. **Patterns:** plain × plain stays plain; the 4th pairing's seed opens spotted, in an outside colour, with the line.
7. **G1:** each unpicked elder offers their own seed, one per return after ≥ 4 h away.
8. **The staged opening:** the shop, the builder and the second bed appear later (see PM call 6).
9. **Spicy and the Meadow-build lines; the last-seen time and the H1 line.**
10. *(Optional, cut first)* **N1 Chat.**

**Size:** medium (smaller than round 3: no carrier, no three kinds). Items 1–3 and 5 are the heart; cut 10, 8, then 7
before touching them. If it grows past that, Devin stops and tells Paige.

## PM calls on what the proposal leaves open for a builder (KC can override)
1. **What counts as "the 4th pairing":** the existing pairings counter (the one that opens nursery spots). Every bee
   visit counts, the gardener's selfed seeds included, so the first friend's seed is pairing 1 and the first cross is
   pairing 2. **Flag:** by my reading of the ladder (10 s, 30 s, …) and one pairing friend, the 4th may land nearer
   ~5 min than Desmond's ~15–20. Devin reports the minute it lands on a straight play-through; if it's well under 10
   min, Paige raises the count (one constant, still a set pairing, D207) before the phone preview and tells KC.
2. **Spots can't be missed:** the trigger is "the first seed from the 4th pairing on, while no friend of yours has a
   pattern". If that seed is never kept, the next one carries the spots instead.
3. **The outside spot colour:** of Arthur's 16 named hues, the one farthest from every body colour in the family and
   the elders at that moment, stored on the seed; it inherits as built afterwards.
4. **Who says the spots line:** the gardener, in the guide bubble, as the seed opens.
5. **G1's return and order:** a last-seen time is saved while the game is open; a *return* is the first open (or the
   tab coming back) ≥ 4 h after it. At most one offer waits at a time; the next comes on a later return after the
   first is taken. The order is red → yellow → blue, skipping the elder you picked. Taking an offer needs a free
   nursery spot and runs on that spot's ladder like any pairing. In `meadow-dev`, the dev time skip counts as time away,
   so KC can test it. If H1 and an offer land on the same return, the friend's line comes first, then the gardener's.
6. **The staged opening's trigger:** when the **first cross's** seed is planted (~3:30), not the first friend's (~0:15),
   so the garden opens when there's a reason. The first friend leaves the bed for the Meadow when they flower, which
   frees the one bed for that seed.
7. **Raise speeds:** only the first friend is fast (sprout 10 s, leaves 1 m, flower 3 m); every later friend, G1's
   selfed ones included, uses the later numbers (sprout 10 s, leaves 2 m, flower ~10 m). All placeholders.
8. **Lineage for a selfed child:** "Child of Bramble" (one name). Elders show as parents in "Child of"; the ancestor
   line skips them.
9. **Corn's art:** Devin draws a primitive tinted corn body (grown and sprout, takes patterns) in the style of
   `src/ui/art/plantBodies.tsx`; the leaves and flower stages may reuse these with a small visible change. Arthur
   only checks that it reads as corn next to nothing else. No art pass (D184).
10. **Old saves:** the Meadow builds start fresh; a build note tells KC his current Meadow save resets.
11. **Selfing stays the gardener's:** only the first choice and G1's offers self an elder. The picker never offers a
   plant with itself or elder × elder.

## The writing Devin needs
All lines are Desmond's drafts (proposal, "Draft lines", and round 4) and stay `[PLACEHOLDER: lines; names last]`:
the gardener (first choice, first flower, shop opens, G1's offer, the spots line, which is KC's own), each elder's
voice when tapped at the start, growth steps × 3 voices, the parents' greetings, elders about your sprout, H1 return
lines, and Chat lines if 10 is built. **New for F2 and not yet drafted:** the first-choice prompt in its F2 wording
(round 4 §2 has one) and one "pick me" line per elder. Desmond writes those few alongside the build; Devin doesn't wait
and stubs any gap with a marked placeholder. No coins or honey in any Meadow line.

## Acceptance checks
- A fresh `meadow` / `meadow-dev` save shows three corn elders, red, yellow and blue, no patterns, and one choice:
  which elder. `dev` and `play` fresh saves are unchanged.
- The first friend is within the blend's few degrees of its elder's colour, plain, and named by ~40 s (after the voice
  reveal); it flowers at ~3 m.
- The personality never shows before sprout; a friend never pairs before flower.
- Elder × elder never happens; selfing happens only through the gardener's offers (the first, then G1's two).
- No plain × plain pairing ever makes a pattern. The 4th pairing's seed has spots, in a colour no family member or
  elder has; no pattern appears before it (unit tests). Devin reports the minute it lands.
- After a faked ≥ 4 h gap, exactly one elder's seed is offered, and it waits across further returns until taken; each
  unpicked elder is offered once.
- After a faked 1-day gap, exactly one return line shows, never the same twice in a row; after a faked 3-day gap,
  everything is as it was (F6).
- The shop, builder and second bed appear only once the first cross's seed is planted.
- `npm test` and `npm run e2e` green; `npm run meadow` and `npm run meadow:dev` build and start.

## Out of scope
- **Hybrids as parents and pattern carriers** (#94), and any second kind (pumpkins wait for their unlock).
- **G3, a colour that remembers,** and KC's item/action nudges (D206, Stretch).
- **Needs / happiness bars** (Stretch), inbreeding vigour, per-kind verbs, treats, errands, mentoring, the family book.
- **Neighbours,** guests and the seed-swapper; the spots line only points at them.
- A currency (C2 waits on its trigger), the hidden systems (D185), the final tutorial, an art pass, changing the
  ladder or the 15 m hold.

## What would tell us it's wrong (from Desmond)
The first pick feels like a Pokémon starter after all; the first cross at minute 3 doesn't feel like a plan; the spots
line goes unnoticed or feels random; the other elders' seeds feel like chores; KC skips the growing taps or stops
naming.
