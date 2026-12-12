# When the jars, nectar and lean unlock

## Question
KC (playtest, 2026-12-12): elders do nothing but give a seed (dew/nectar maybe later, if Simon finds income too slow; this is option 4 of [elders-and-jars](2026-12-12-elders-and-jars.md), now fine because jars are gated). Dew/nectar must not be found by poking around menus; they unlock at friend 2 or 3. Friend 1 gets no choices until then; once unlocked, friend 1 gets them too, unleaned (Open-handed, D273, Settle later). Hidden until unlocked: dew chip, nectar chip, guest-book chip, buttons, lean ask. Brief: [first-friend slice](../briefs/2026-12-11-first-friend-slice.md). Not read in full: D277/D278 (gardener overlay, not built).

## Goals
- Early game stays about the seed, the pairing and the first friend; no menu clutter.
- The reveal is **one moment the player can't miss or misread**, tied to something they just did.
- No punishment; late unlockers lose nothing (friend 1 catches up the moment it opens).
- Lean ask must not land on a player who is still learning what a jar is.
- Non-goals: numbers; art of the reveal (Arthur).

## Options
1. **Friend 2's first flower (the second friend you raised).** The gardener reveals once: chips appear in the top bar, friend 2's card shows the jar buttons, friend 1's card gains them (open-handed). Lean ask comes **later**, with friend 3's raise (or friend 2's next stage). Pros: simple to say and to test; two friends is when "who gives what" first has a point; the lean ask is separate so the first reveal teaches one thing (give dew or nectar). Cons: a player who raises only one friend for a long while sees nothing new; friend 2's flowering may feel late. Size: small-medium.
2. **Friend 3's bloom, everything at once.** Chips, jars, lean ask together. Pros: longest clean early game; fewest reveals. Cons: too much in one moment (jars + lean + nectar table + guest book); likely long wait before any jar; breaks "teach one thing at a time". Size: small.
3. **Bold: the plant introduces it, not the gardener.** At friend 2's first flower, **friend 2 holds out a first dew drop themself** (a one-time unprompted gift, in their personality's voice), and you tap it into a new jar. Dew chip appears then. Nectar and the guest book come with the next gift moment (friend 2's next stage or friend 3), the lean ask with friend 3. Friend 1 gets the buttons after your first jar is filled, open-handed. Pros: the mechanic arrives as warmth from a friend, not a tutorial popup; staged so each thing is one reveal; fits "plants that feel like friends". Cons: three small reveals to design and test; overlaps the gardener overlay (the overlay must stay silent or pair with it). Size: medium.

Resembles: tutorial unlocks in most idle games; option 3 differs by having the plant give it as a gift. No other likeness worth noting.

## Overlap
- Gardener overlay (D277/D278, not built): option 1 or 2 is one overlay line each; option 3 prefers the plant speaking and the gardener only points.
- First-friend slice (`firstFriend.ts`): gardener lines live in `FIRST_FRIEND.gardener`; the nudge after 3 pairings (D243) is a separate path and unchanged. The unlock is a new flag, saved, never re-hidden.
- Elders: stay seed-only; dew/nectar from elders is Simon's later call.

## Recommendation
Option 3, with option 1's trigger (friend 2's first flower) and the lean ask at friend 3. If KC wants less to build now, option 1 first, framed so option 3's gift moment can replace the gardener line later. Reason: one thing per reveal, and the first jar arrives as friendship. Pushback: "friend 2 or 3" should be one number; I'd pick 2, since waiting for 3 leaves the first hours with nothing to choose.

## Discussion

## Decision
Pending.
