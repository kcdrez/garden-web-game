# Brief: playtest phase 3 (Meadow, pollinating, seedlings)

**Date:** 2026-12-10 · **For:** KC (answers, and PM calls to override), then the game designer, the artist and the developer
**Status:** Approved (PM, KC can override; D155). Batch builds after D29 slice 1 *(correction, PM 2026-12-10: slice 1
was already built; the batch follows the phase-2 batch, D158)*. Item 5 (going to seed's words) added, D159
**Links:** [playtest 2026-12-10, phase 3](../playtest-2026-12-10.md) · [backlog](../backlog.md) · related: D47, D129, D147,
D148, D149, D153, D154, #186

**Summary.**
1. Nothing in phase 3 is a bug. Three small fixes, plus a dev-panel hint, go in one batch after D29 slice 1.
2. Fixed in that batch: taking a seedling takes you to Seeds, a seedling says what its personality does, and the
   artist rewrites the Meadow's Well text. The rest is answered or punted, each with what would bring it back.
3. KC doesn't need to draft the Meadow text. The artist rewrites it after the Resting merge lands, and KC reacts.

## Intent
KC: "i think after this im getting nit. maybe we need to start building the next feature." Standing direction
(2026-12-10): the PM decides what's worth addressing now and what's punted, "so we dont waste time on things that may
change".

## Who and why now
Players who reach the Meadow and pollinate (day 1–2). These are small "huh?" moments. The rule for this pass: fix
what's cheap and won't be reshaped soon; punt what a coming feature (D29, #186) will change anyway.

## What success feels like
"A seedling tells me what makes it special, and taking it puts me where I plant it. The Well's text reads like a
garden, not a manual."

## Constraints and out of scope
- Copy and small flow changes only. No new mechanics, nothing that moves numbers.
- Builds after D29 slice 1 (KC wants the next feature). None of it blocks slice 1.

---

## Answers (factual)

**Pollinate takes 1 minute.** That's the test speed, not the design. Pairing's design time is one gift's length
(12 h, D129). `BPLUS_PACE.pairing` is ÷720 in `src/game/content.ts`, so 12 h plays as 1 min, the same as a gift. The
dev panel offers ÷1, ÷60 (12 min) and ÷720 per timer. **Keep the default at ÷720** (PM call): gifts and pairing share
one design length, so slowing only pairing would make test play feel wrong in the other direction. To set it slower,
pick 60 in the dev panel. To stop the question coming back: the dev panel shows each timer's design time next to its
choices (`Pairing · 12 h`). Tiny, in the batch.

**"Generous" on a hybrid's seed packet.** It works as intended. A seedling takes one parent's personality (50/50, or
1 in N any, `src/game/hatch.ts`). The personality's bonus applies to its crop, and the packet tags the number it
boosts (`🪙 109 · Generous`: +15% coins; Eager tags the time). The gap is that **nothing says why**: a line seed's
card adds `Generous, like Pip`, but a seedling's card skips it (`recipe.ts`, `familyNote` is off for seedlings), and
the seedling card's note is a friend's gift note (`Loves to share · gifts a bit of everything`), which doesn't apply
to a crop. **Proposed words** (artist finalises, D147 item 1's shape):
- Packet: the Get row shows the number plain (`🪙 109`), with one muted line under it: `Generous: sells for 15% more 🪙`
  (Eager: `Eager: grows in 15% less time`).
- Seedling card: the same line in place of the gift note.
- KC's `or📖16` has no missing space on screen (the row has a 5px gap); it came from copying the text.

**The cut-off "Eag…".** It's gone: dd83c3e (after KC's pass) shows the full kind (`Eager radish`) and drops
`Rooted · Awake` from that line. **KC's "More info explains Eager / Rooted / Awake" isn't needed now:** Eager gets
its perk line in More info with the phase-2 batch (D147 item 1). Awake and Resting are on the switch right below.
Rooted just means "in the Meadow". Punted: it comes back if KC still can't tell what a word means after playing the
phase-2 build.

## Design items (routed, with the PM's call)

**Meadow upkeep line, and the section's helper text.** "All plants" is better than "Everyone" (plants aren't
people in the rest of the UI). **Recommend: the agents handle it, and KC doesn't draft.** The artist owns the place
words and is already changing this section (D148/D153 merge napping into Resting, so `Napping and resting cost
nothing` is going away). After the phase-2 batch lands, the artist rewrites the Well's Meadow rows in one pass
(upkeep, planting's share, who wakes next, the cups note) and shows KC a before/after table. KC then points at
anything still weird. One thing to look for: `Planting always gets 25% of the flow (5 of 20 💧/hr), so 5 can be
awake` asks the player to do math (KC's rule: none). Artist, then developer, tiny.

**Seedling popup: a discard button? Stats?** (game designer to confirm, PM's recommendation)
- *Discard:* **punted.** Nothing is lost by waiting (the seedling stays in the Nursery), and a full tray already says
  `Plant one to make room`. #186 redesigns the Nursery next session, and D29 slice 2 decides what seedlings are for
  (Heirloom vs line seeds), so a button now may not survive. It comes back with #186, or sooner if a seedling the
  player doesn't want ever blocks play.
- *Stats:* **the perk line yes** (above, in the batch). **The gift odds no:** a seedling gives no gifts until it's
  kept, and then its More info shows the odds. Showing them earlier would show odds for something it can't do yet.
  It comes back if keeping seedlings becomes common (D29 slice 2).
- *Does the seed packet show them?* It shows the boosted number with the personality's name. After the batch, it
  also says what the personality does.

**Taking a seedling drops you into planting mode** (PM's flow, PM call, KC can override). KC is right: today
`Take the seedling` picks it in the tray and leaves you on the Meadow with a toast, so the next plot tap plants it,
out of sight on phones. **Call: taking it goes to Seeds**, with the seedling's packet picked and glowing, so the mode
you're in is on screen. The toast stays: `+1 🌱 Pip and Moss · tap an empty plot to plant`. This is D154(c)'s rule
(an action that moves something takes you where it went). On desktop the garden is already in view, so only the
panel switches. Rejected: going to Seeds with nothing picked (one more tap for no gain: you just said "take"),
and staying put without picking it (the seedling vanishes into the tray, and the player has to find it).
Developer, tiny (`pairingActions.ts`, one place switch).

---

## Item 5: going to seed reads as a discovery, not a transformation (added 2026-12-10, D159)

**Intent (KC, on D29 slice 1's going to seed):** "it feels weird that a sunflower is turning into a completely
different flower, one which you can plant later." KC agreed to reword the Relative step now ("yes send both").

**Who and why now:** every player who reaches the first Relative (🪻 lavender from 🌻 sunflower, day 1). Today's words
say the sunflower *becomes* lavender: `🪻 Lavender · 4m` with `Goes to seed · Gives up this harvest` under it, and the
toast `Sunflower is going to seed for lavender`. That reads as a transformation, which cuts against plants as friends.

**What success feels like:** "My sunflower went to seed, and in its seed head I found something new for my shop." The
plant stays itself; what's new is a discovery it brings.

**Where the words are** (all in `src/ui/garden/seedingLabels.ts`, plus `SeedingDetails.tsx`):
- The ready plot's button and its subline (`seedButtonText`, `SEED_SUBLINE`) and its spoken label. Target shape:
  `its seed head brings 🪻 lavender to your shop` (the artist fits it to one line at 390px; the time can stay).
- The New line the first time it's offered (`seedNewLine`: `The bees have been busy. Let it go to seed for …`).
- The start toast (`goneToSeedMessage`, still a `[PLACEHOLDER]`), the seeding plot's spoken label and its details box
  (`Going to seed`, `🪻 Lavender in 2m`).
- The done toast (`learnedRelativeMessage`: `🪻 Lavender is in your seeds · …`).

**Who:** the game designer gives the fiction in a few lines (what the seed head is, and why it holds a different
plant: the bees' visit, which the New line already hints at), then the artist writes the final strings, then the
developer swaps them. Rides in the phase-3 batch. Tiny.

**Constraints and out of scope:** words only. No change to which plant gives which (that's D159's second part, with
D29 slice 2), no new mechanic, no new art, no numbers. Whether going to seed is a real choice against harvesting is the
simulator's open run (`design/sim/2026-12-10-seeding-choice.md`), not this item.

**Status:** Approved (PM, KC can override; D159). In design (game designer, then artist).
