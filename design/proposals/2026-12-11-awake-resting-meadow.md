# Awake vs Resting in the Meadow POC, now that awake costs nothing

**Date:** 2026-12-11 · **By:** Desireé (game designer) · **For:** Paige (scope), KC (decides)
**Status:** proposal; nothing decided.
**Brief:** [the Looks slice](../briefs/2026-12-10-looks-slice.md) (build item 2: "Everyone in the Meadow stays awake …
Resting by choice still works"). There's no separate brief for this question; it's a follow-up the slice created.
**Links:** [Arthur's spot-check, row 4](../ui/2026-12-10-looks-slice-spotcheck.md) · [backlog "Now"](../backlog.md) ·
D178, D182, D183 and #92 in [open questions](../open-questions.md) · [plant friends round 2](2026-12-10-plant-friends.md)
(R2.3 huff and currency, R2.5 first pollination, E1)

## The question
Arthur, spot-checking the Looks slice: "with no upkeep, Awake vs Resting is no longer a choice in the POC, so hiding
the switch there may be better." What should the switch be in the Meadow POC: gone, given a new meaning, or given a
cost again?

## What the switch does in the Meadow POC today (read from the code at 6bfc30a)
- `MEADOW_START.pace.motherUpkeep = 0` (`src/game/content.ts`), applied by `buildPace` in `src/mode.ts`. Awake drinks
  no water, so no one naps for a seat (D183 item 2).
- The switch (`src/ui/mothers/RestSwitch.tsx`) still shows on every Meadow friend: `☀️ Awake · No Water · Gift grows`
  and `🌙 Resting · No Water · Gift waits` (Arthur's wording fix is in).
- **Resting** (`restMother`, `src/game/restSwitch.ts`): their 12 h gift pauses (`Gift waits`), and they can't be
  picked for pairing: they sit last in the partner picker, blocked, `Wake Moss first` (`partnerOrder.ts`,
  `PartnerPicker.tsx`). A friend being pollinated can't be rested.
- **Waking** a resting friend is always free in the POC: with no upkeep there's never a full seat line, so the "who
  rests instead" choice never appears.
- **What resting gives:** nothing. In the normal game it saved water for someone else's seat; with upkeep at 0 that
  side of the trade is empty.

So in the POC, Resting is strictly worse than Awake: it only pauses a gift and blocks pairing. That's a solved pick
with an extra tap, and a trap for a curious player ("why is Moss greyed out in the picker?"). Arthur's call is right.

## Options

### A: Hide the switch in the Meadow POC (recommended now)
- **Identity:** no water, no switch. Everyone in the Meadow is simply awake.
- **How it plays:** the friend card loses the Awake/Resting row in the Meadow build only (same `MEADOW` flag as the
  upkeep). A save with a friend resting wakes them on load. The partner picker never shows a blocked, resting face.
  The normal (B+) build keeps the switch exactly as built, since its water rule is paused, not deleted (D178).
- **What the player feels:** nothing missing. The card is shorter, and every friend in the Meadow is a possible parent.
- **Phase:** the POC (early and mid of the looks loop). No replayability of its own; it removes noise from the part
  that has some.
- **Pros:** removes a fake choice before KC's next play, which is about looks, not care. KISS: no new rule. Fixes
  Arthur's `No Water` oddity for free. Leaves every #92 door open.
- **Cons:** the Meadow loses its one per-friend control, so a friend's card has less to do than a seedling's. If a
  later slice wants rest back, it comes back as a new feature with a new reason, not as a toggle someone remembers.
- **Size:** small (one flag on the row, one wake-on-load).
- **Resembles:** nothing in particular; it's a removal.
- **#92 interactions:** none of the open picks needs the switch. The huff (H1) is words on return, not state. Blossoms
  (C2) brake pairings, not friends. The first pollination (R2.5) happens before the Meadow opens.

### B: A light cost again (numbers only)
- **Identity:** awake costs a little water again (e.g. `motherUpkeep` back to a fraction of play pace), so resting
  saves something.
- **How it plays:** as the normal game, at a gentler rate.
- **What the player feels:** a little housekeeping: "who do I rest so the Well keeps up?"
- **Pros:** uses only systems and numbers we already have (the KISS rule's first try). The B+ build proves it works.
- **Cons, and why I don't think any number fixes it:** in the POC water has nothing else to buy (no Hive, no herbs,
  and the Well starts full). So any upkeep is one of two things: low enough that the Well never runs short, and the
  switch is still a fake choice; or high enough that it does, and naps for a seat come back, which D183 item 2 turned
  off on purpose. There's no number in between that makes a choice, because the other side of the trade (what else
  the water is for) doesn't exist in the POC. It's also water spent on a friend's care, which is C1, the rationed
  affection I pushed back on in round 2. This is reasoning, not a sim run. If Paige wants it checked, Simon can confirm
  it in one short run, but I'd rather not spend it.
- **Size:** small (one number).
- **Resembles:** OGame's energy upkeep, which is where it came from (#24).
- **#92 interactions:** it fights C2. If blossoms become the pace for pairing, a water cost on being awake is a second
  brake on the same loop. It also sits uneasily next to the huff: being away would cost water while you're gone.

### C: Rested and ready (rest steers the next child)
- **Identity:** a friend who rests wakes up "ready", and their next child takes after them for sure.
- **How it plays:** rest a friend, and they stay out of pairing while **one pairing elsewhere finishes** (tied to an
  event you can see, not a new timer) `[PLACEHOLDER: one pairing]`. They wake with a small 🌙 → ✨ mark, "Ready to
  pass on their spots". In their next pairing, the child takes their pattern with its colour, instead of 50/50. If
  both parents share a pattern, the ring rule applies as now, and being ready does nothing. Colour stays the
  paint-mix. Being ready is used up by that one pairing.
- **What the player feels:** "I want Biscuit's plum spots on a blue body, so Biscuit sits this round out, then pairs
  with Moss." A plan, made by looking at two friends.
- **Phase:** mid (once there are more friends than spots, so there's someone to rest). Replayability: one more route
  toward a target look.
- **Pros:** a real invest-or-use choice (a pairing round now vs a sure pattern later), and it's the opposite of "luck
  where a plan is possible", the reason D182 item 5 rejected a random next pattern. Rest reads as care: they rest, they
  come back ready. No maths.
- **Cons:** it removes surprise from the one place the pattern still has some. With 6+ friends and 2–4 spots there are
  always idle friends, so resting them costs almost nothing, and "rest everyone who's idle" could become a chore. A
  sure pattern isn't always wanted (you may want the 50/50), which keeps it from being a solved pick, but a careful
  player may still feel they "should". A new rule to learn.
- **Size:** small to medium (a flag on the friend, one line in the hatch roll, a mark and words).
- **Resembles:** Pokémon's held breeding items (the Everstone). Different: it isn't an item to collect or buy. It's the
  friend's own state, chosen by resting, visible on them, and spent once.
- **#92 interactions:** works with C2 or without. With blossoms, resting is something useful to do with a friend while
  the clearing is empty. The huff: a ready friend's waking line could be their bit ("I've been thinking about my spots
  all round."), still no state from absence. The first pollination: no effect (no Meadow yet).

### D (bold): Rest becomes mentoring
- **Breaks the assumption** that resting is downtime. The friend's second job isn't a nap; they sit with a young one.
- **Identity:** a Meadow friend who isn't pairing can sit with a seedling (in the tray or a bed) and help raise it.
- **How it plays:** the switch becomes `🌸 Free` / `🪴 Raising`. Pick Raising, then tap the seedling. While they sit
  with it, they can't pair (so they compete with the nursery for your friends). The seedling takes **the mentor's
  personality** instead of its 50/50 roll, and picks up one of the mentor's sayings. Its card shows a second lineage
  line: "Child of Bramble and Pip · Raised by Moss". One mentor per seedling; it ends when the seedling moves to the
  Meadow.
- **What the player feels:** family, not genetics. "Moss raised half the Meadow." The old friends have a job that
  isn't breeding, which is KC's E1 ("family and mentoring") and his wish for the lineage ("Pip's g-g-grandchild").
- **Phase:** mid to end. It's an E1 seed, and it grows with every personality and saying we add. Replayability:
  families get a character beyond their looks.
- **Pros:** gives the older friends a reason to matter after their looks are passed on (KC's "lost after you get 2–3
  graduated" worry). A choice with two real sides: a friend pairs (new looks) or raises (who the child is). Each
  friend becomes more of a person.
- **Cons:** with only two personalities today (eager, generous) the payoff is thin until there are more. It needs a
  pick-a-seedling step (more UI). In the POC a kept child moves to the Meadow at once (D183 item 1), so mentoring has
  almost no time to happen until the first-friend slice sets a real raising time. It's a new mechanic, so by KISS it
  must earn its place by adding to the game, not by patching the switch. That's why it belongs in E1's design, not
  in this fix.
- **Size:** medium.
- **Resembles:** loosely Fire Emblem's parent-child supports and The Sims' upbringing. Different: it's a lineage you
  can read by name (who raised whom), next to the looks lineage, and no one can get it wrong.
- **#92 interactions:** fits E1 directly and the first-friend slice (the gardener's elders could raise your first
  friend, then hand that job to your own graduates). With C2, mentoring costs no blossoms, so it's free company when the
  clearing is empty. The huff: mentors could greet you about "their" seedling. The first pollination (R2.5): a natural
  place for the gardener's elder to stay on as mentor, but nothing here depends on it.

💰 None of these is a paid-extra candidate.

## Recommendation
**A now: hide the switch in the Meadow POC.** It's small, it removes a solved pick and a confusing blocked face before
KC's next play, and it decides nothing about #92. B fails for a structural reason (in the POC, water has nothing else
to be for), not a tuning one.

Keep C and D for later, and don't build either to rescue the switch. If rest comes back, I'd rather it came back as D,
mentoring, inside the first-friend slice or E1's design, where raising time exists and older friends need a job. C is
the smaller fallback if KC, after playing, says he wants more steering of patterns.

**Pushback on the question:** it asks what resting should mean in the Meadow. I'd ask first whether plant friends need
a rest control at all. It existed for the water seats. Without them, a toggle whose only effect is "can't pair" is a
leftover, and keeping it alive by inventing a meaning is the patch-a-problem kind of mechanic the KISS rule warns
against. A friend may still *look* sleepy (that's Arthur's to draw), but as a mood, not a switch.

## Discussion

## Decision
Pending.
