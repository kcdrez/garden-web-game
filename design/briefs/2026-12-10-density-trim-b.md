# Brief: respace and trim the weak mechanics (review option B)

**Date:** 2026-12-10 · **For:** developer (part 1), game designer and artist (part 2), simulator (re-sim)
**Status:** Approved by KC (option B, with D as its test; D166). In build: part 1. In design: part 2.
**Links:** [mechanic density review](../reviews/2026-12-10-mechanic-density.md) §6 option B · [D166](../open-questions.md) ·
[herb snip sim](../sim/2026-12-10-herb-snip.md) · [seeding choice sim](../sim/2026-12-10-seeding-choice.md)

## Intent
KC: "b, ill try d but i want to keep working on this too." Take out the mechanics that don't yet give the player a
decision, and get things off day 1, so KC's real-time play (D) reads the core loop more cleanly.

## Who and why now
New and regular players in days 1–10. Day 1 asks them to learn ~22 things, and check-ins turn into a to-do list
around day 3. KC is playing a real-time save now (D), so every day-1 thing we remove makes that test clearer.

## What success feels like
"Each visit on day 1 shows me one or two new things, and each one asks me to choose something. A check-in is about my
plants, not a pile of the same taps."

## Constraints and out of scope
- **Cheap and reversible.** Flags and gates in `content.ts` (as care was hidden, D95). Nothing is deleted. Saves don't
  break, and nothing a player already has is taken away: an old save keeps any knob levels, pots, herbs and 🍀 clover
  it has. Hiding means it stops being offered.
- **No polish on anything option C may rework.** C (every system arrives through a friend) goes to the game designer
  as a proposal (#88). B's job is to subtract. No new screens, art or words beyond the lines that a gate change needs.
- **The Well's upgrades stay as built.** The review's option A moves them off day 1, but that's #82, parked by KC
  (and water is the limit that binds everyone, so moving it needs its own sim run). PM call, D166.
- Out: new mechanics, number tuning beyond the gates, D29 slice 2, the five-button popover's full design (#50).

## Part 1: the developer, now (flags and gates; small)
1. **Herbs hide behind a flag** (PM call, D166). The 🌿 Herbs chapter, its Almanac rows, herb seeds, pots, pot
   builds and the Herbs tab are no longer offered. Old saves keep what they have, but nothing new is offered. Rule tests:
   no herb research or pot job is offered with the flag off, and Soil 2 and the shelf still read right without the
   Herbs chapter.
2. **Going to seed gives only 🪻 lavender** (sunflower → lavender at Soil 2, D160). 🫛 peas → 🍀 clover is off. The
   Flowers sign's `Next:` line shows nothing after lavender (D164 already handles "none qualifies"). Old saves keep
   clover. Check the stuck guard (#191) still holds with one seed head kind.
3. **A gate hook for the Bees knobs and Boxes,** so part 2's pick is a one-line change: each knob and 📦 Boxes take an
   "opens after" condition. Until the designer picks, the default is: Busy wings and Rich comb as today, Boxes as
   today. (The developer builds the hook, not the choice.)

## Part 2: design first (game designer and artist)
4. **Which Bees knob opens first, and when the second knob and Boxes open** (game designer, quick call, one line
   each). The review's aim: one knob teaches the idea on day 1; the second and Boxes come later as a mid-game step, off
   day 1, ideally not on the same visit as Soil 2. Name the day for each player type (D166's pipeline rule).
5. **The repeated harvest choice** (review §4; game designer for the rule, artist for the screen). A check-in should
   ask for decisions, not the same "where does this carrot go?" 12 times. Directions from the review (the designer
   gives 2–4 options): a kind remembers where it went last time; a ready row harvests in one sweep. It must keep the
   choice, and it should fit #50 (the five-button popover) rather than fight it. **This one survives C** (C changes
   when systems arrive, not how a harvest is routed), so it's worth designing properly. Size: small to medium; the build
   is scoped once the options are in.

## Re-sim (simulator, after part 1; doesn't block the build)
One D138 calendar rerun with B's gates (herbs off, clover off, one knob first, Boxes later), across the usual player
types:
- the day-1 count of new things per visit (the target: at most one or two per visit), and when each kind now lands.
  Taking the Herbs chapter out of the research order removes a honey sink, so kinds may land **earlier**, which
  could put new things back on day 1.
- the honey-order spread (kinds first vs cheapest first) without herbs in the pool.
- no new stuck states with lavender as the only seed head.
#85 (is the snip worth it) and #82 (the Well) don't rerun now: herbs are hidden and the Well is parked.

## What brings the hidden parts back
- **Herbs:** when #26 gives basil a help that check-in players feel, or C (or slice 2) gives pots a story. Target:
  week 2–3, as a reason to rearrange the garden. KC's line still stands: free money you opt into is fine as icing.
- **Clover:** when slice 2 gives it a reason to be planted (it never pays today, seeding sim).
- **The second knob and Boxes:** at the designer's mid-game step (item 4).
