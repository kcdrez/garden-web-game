# Pod-build notes: the elders' gift, elder names, repeat pairings, time by generation

Desire, 2026-12-11. A small round from KC's pod-build play (7867e07).

**Inputs:** KC's words in the [playtest log](../playtest-2026-12-10.md) ("Pod build play"). Paige's triage P1–P9 and her
views are in the [quick check](../playtests/2026-12-11-first-friend-quick-check.md) ("KC's pod-build play"). The
[one-place brief](../briefs/2026-12-11-one-place.md) (D225) and the [timing-flow proposal](2026-12-11-timing-flow.md)
(D227, D228) also apply. There is no separate brief: Paige's triage rows serve as the brief for this small round.

## For KC (short)
1. **P2: pick an elder name set** (below; or mix them). My pick: **set A with "Old"**: Old Rowan, Old Linden, Old Yew.
2. **P7: only if you want the gift *earned* rather than *waited for*.** That is option C, a fork. Otherwise Paige
   calls B.
3. **P8: wait for Simon's run.** Then it's your rhythm call (batch C Q1).
4. **P5:** nothing for you now. It's Paige's call (A), and #102 and batch C Q3 stay open.

---

## P7: the elders' 4-hour gift (G1)
**KC:** "I didn't know it was coming as a user and I just refreshed the page and the gardener told me. Could be more
glamorous mechanically and thematically."

**Something I found while reading the code:** G1 fires on a *return*, meaning the first open after 4 h away
(`FIRST_FRIEND.returnMs`, measured from the last "seen" note). A player who keeps the tab open never gets a return, so
**an active player never gets the other two primaries at all.** KC got his gift only because the refresh counted as a
return. This is a second reason to change how the gift arrives, beyond how it looks.

**Goals:**
1. You know it's coming from the moment you pick (anticipation; the brainstorm's "come back to see").
2. It arrives as a *moment*: wrapped, opened in front of you, with the elder's own words.
3. Every player gets it, whether they leave or stay.
4. Your first pick stays first; the other primaries still come later, one at a time (G1's intent).
5. No push, no nagging, nothing lost by being late.

**Non-goals:** the art of the bundle (Arthur, D215); whether elders ever leave (#101).

### A. A foreshadowed present (Paige's view)
- **Identity:** the elders promise something "next time you visit", and keep the promise.
- **How it plays:** when you pick, the other two say they'll have something for you next visit
  `[PLACEHOLDER: lines]`, and a small bundle sits by each. On a return (still ≥ 4 h), one bundle waits wrapped in the
  row like a pod (D214), and the elder speaks when you open it.
- **What the player feels:** "they remembered me."
- **Phase:** first day. Replayability: a different elder comes first depending on your pick.
- **Pros:** small. It fixes the "didn't know" and the "no moment" problems. G1's trigger stays as decided.
- **Cons:** it keeps the return trigger, so the open-tab player still never gets it (goal 3 fails). "Next time you
  visit" is vague: you can't tell when it will come.
- **Resembles:** daily login gifts. The difference is that it's a one-time promise from a character, with no streak.
- **Size:** small.

### B. A gift that ripens where you can see it (recommended)
- **Identity:** the next elder is setting a seed for you, and you can watch it ripen.
- **How it plays:** A's promise and bundle, but the gift is a **timer, not a return check**. At your pick, the next
  elder starts a wrapped cell in the row: "Linden's gift · ripe in 4 h" `[PLACEHOLDER: 4 h]`. It ripens whether you
  stay or leave. Tap it open and the elder gives their line, and the seed opens straight to the sprout (a selfed
  plain pod: all four alike). When it's taken, the third elder starts theirs. Nothing waits on a push or a refresh.
- **What the player feels:** anticipation with a clock: "Linden's will be ready tonight." Then pride when it opens.
- **Phase:** first day. It is also the first long timer the player meets, so it teaches the leave-and-return rhythm
  softly. Replayability: the order follows your pick.
- **Pros:** meets all five goals. It's the game's own language (start + duration, computed on read; CLAUDE.md), and it
  removes the "last seen" bookkeeping G1 needs (the huff, H1, still uses it). It reuses the pod's wrapped cell.
- **Cons:** it changes G1's trigger from "on a return" to "after a time", which is an amendment to G1. A visible 4 h
  clock in the first session could read as a wait rather than a gift, so the words must make it a promise (the elder
  is *making* it), not a queue. The gift's place in the row counts against Arthur's ~10-cell glance (only one at a
  time, so it's fine).
- **Resembles:** any timer game's build queue (OGame), but here it's a character making you something, shown as their
  gift, never bought down.
- **Size:** small (one wrapped cell with a start time; two lines per elder).

### C. Bold: the elder gives back when you raise one of theirs
- **Identity:** an elder gives you their own seed when you raise a grandchild of theirs. It's earned through the
  family, not waited for.
- **How it plays:** this breaks the assumption that the gift is on a clock. The first time a friend with Linden as a
  parent blooms, Linden is so pleased they hand you their own seed, wrapped, in that same moment: "You've raised one of
  mine. Here, have one of me." `[PLACEHOLDER: line]` The bundle by each unpicked elder shows "waiting to meet one of
  their own" from the start.
- **What the player feels:** pride, and warmth between the elders and your family. The gift is a *reaction to you*.
- **Phase:** first sitting (crosses with elders come in the first minutes). Replayability: which elder you cross first
  decides who gives next. That's a real choice, and it's different every game.
- **Pros:** choice over a passive effect (KC's taste). It's the most "mechanically glamorous": it ties the gift to
  pairing and to the family line. It works for every player and needs no timer.
- **Cons:** it lands in the first-minutes flurry, so a fresh save gets all three primaries in one sitting. That loses
  G1's "your pick stays the only primary for a while" and the first reason to come back. It replaces KC's G1 pick, so
  it's a **KC fork**.
- **Resembles:** Stardew-style affection gifts. The difference is that the trigger is breeding their line, not giving
  them items.
- **Size:** small to medium.

**Recommendation: B**, with A's words at the pick. It meets every goal, fixes the open-tab gap, and keeps G1's shape.
B's amendment to G1 is small (the trigger only), so I'd call it **Paige's call, KC can override.** **C is KC's fork**
if he'd rather the gift be earned. C's beat ("you raised one of mine") is worth keeping as a *line* even under B: an
elder greeting a grandchild already exists (S3).

---

## P2: elder names
**KC:** "Elder names should be more formal/carry longevity to them. Make them stand out from the rest of the randomly
generated ones."

**Goals:** formal; feel *old* and lasting; obviously not from the stock list (`FRIENDS.names`: Pip, Bramble, Moss,
Biscuit… all cute small nouns); gender-neutral (plants are they/them); short enough to say in a line; a loose fit to
each elder's colour and voice (red spicy, yellow eager, blue generous). Names last: all are placeholders until KC
picks.

| Set | Red, spicy | Yellow, eager | Blue, generous | Why it lasts | Risk |
|---|---|---|---|---|---|
| **A. Old trees, with "Old"** | Old Rowan | Old Linden | Old Yew | Ancient trees (a yew can live thousands of years); rowan has red berries, linden has honey-yellow blossoms that bees love | Without "Old" they read like the stock list (Juniper, Maple are stock). The title is what sets them apart |
| **B. Old family names** | Marlowe | Ellery | Winslow | Sound like a house that's stood a long time; nothing in the stock list sounds like them | Less plant-like; "formal" more than "old" |
| **C. Seed-packet Latin** | Rubra | Aurea | Caerulea | Real botanical colour names; formal, and they teach a little (like the pod's Genetics 101) | Hard to say (Caerulea); the -a endings may read feminine to some players |
| **D. The long line** | Hollis the Ninth | Ellery the Fourth | Ashby the Twelfth | The number *is* the longevity: each is the latest of an old line, which matches the game's own generations | Longer in lines; a bit comic (could be a pro for the spicy one) |

**Recommendation: A** ("Old Rowan, Old Linden, Old Yew"). It's the most garden-native, carries age in both the title
and the trees, and fits each voice. The gardener can drop the title in casual lines ("Linden's been waiting…").
**One follow-on (Paige):** keep elder-style names out of the stock list for good, i.e. no tree names or titles added to
`FRIENDS.names` later, so the elders always stand out.

---

## P5: repeat pairings ("10 plain reds")
**KC:** "Maybe if you have a redundant combination you can turn them into a currency for something? Or just disallow
it? 'You already have that combo'. … It was player choice I understand but looks funny."

**Framing:** this is #102 (crowding) seen from the pairing side. Whether a friend can ever leave is batch C Q3 (#101,
#102), and nothing here decides it. D228 ("let them all drift") is now built into one place, so a repeat pod can
already be raised as nobody.

**Goals:** you know a pod is a repeat *before* you spend a raise on it; curiosity is never refused; no currency
(D211/D217); nothing here makes a friend leave.

### A. Mark repeats, and lean on "let them all drift" (Paige's view, recommended)
- **Identity:** the pod tells you who a seed looks like.
- **How it plays:** a seed whose look matches a friend you have (same colour name and same shown pattern; visible
  state, no math) reads "looks like Thimble" `[PLACEHOLDER: words]` on the pod card. The picker shows it too, before
  the bee flies, if all four would match. A carrier that differs still says "carries spots", so it isn't marked a pure
  repeat. D228's "let them all drift" is the brake.
- **What the player feels:** "I know what I'm choosing." Naming the twin is warmer than "duplicate".
- **Pros:** no new mechanic, only a label. It doesn't refuse anything and doesn't touch Q3.
- **Cons:** it doesn't stop a player who wants ten reds (that's their choice). It's useless if looks are too few to
  avoid matches, which is a content problem (new kinds, D217's amendment).
- **Resembles:** a Pokédex "caught" mark. The difference is that it names a friend, not a checklist entry.
- **Size:** small.

### B. Numbers only: a wider colour wiggle for same-colour pairs
- **Identity:** two reds make a red that's slightly *their own* red.
- **How it plays:** raise `PAIRING.blend` (hue ±4°) for same-colour pairs only, so ten reds are ten shades. No rule
  change.
- **Pros:** the KISS-first lever, and repeats become small discoveries.
- **Cons:** it fights the plan-your-colour control the pod gives. It may make K32 ("stripe colours look random")
  worse. Shades a few degrees apart may still read as "10 reds".
- **Size:** small. It's KC's eye, not a sim question, so try it only if A isn't enough.

### C. Bold: a seed you don't raise can be *given*, not drift (later, with neighbours)
- **Identity:** a repeat seed becomes a gift for a neighbour's garden.
- **How it plays:** this breaks "an unraised seed is nothing". Beside "let them all drift", a seed can go to the
  neighbourhood's seed swap: someone else raises your red, and you see them in their garden. It isn't a currency and
  nothing is sold. It's about seeds that were never anyone, so it **doesn't pre-decide Q3** (no friend leaves).
- **What the player feels:** "my extras made someone happy." This is the brainstorm's warmth with neighbours.
- **Pros:** it answers KC's "turn them into something" without a currency.
- **Cons:** it needs neighbours (#103, not designed). It could make players breed repeats on purpose to give, which is
  fine if gifts stay free.
- **Resembles:** trading in Animal Crossing. The difference is that you give a seed of your own family's line, and
  you see it grow up elsewhere.
- **Size:** big (neighbours).

**Recommendation: A now** (Paige's call; it extends D228). Keep B as a feel try only if A falls short, and C as a note
for #103 and batch C Q3. **Pushback on KC's "disallow it":** a refusal punishes curiosity, and a repeat with a
different carrier isn't really a repeat. Showing the twin keeps the choice honest without saying no.

---

## P8: pollination time by generation
**KC:** "pollinate times are based on the combination and genealogy itself. Gen 1 is 5s, gen 2 10s, gen 3 30s, etc. …
so it's not based on how many you have but how many generations you've gone down."

**Today:** each bee climbs its own ladder by pairings flown (`MEADOW_START.pairingLadderMs`: 10 s, 30 s, 1, 2, 5, 10,
then 15 min). D227's raise ladder (flower time by friends raised) is separate and unaffected.

**Definition (for every option):** a seed's generation is its deeper parent's generation + 1. The elders are 0, your
first friend is 1, and Thimble × Moss gives 2. It's visible on the friend ("3rd generation"), which also feeds #103
("great-grandchild").

**Goals:** going deeper feels like a journey; going wide doesn't get cheaper over time (#102); the picker shows the
time before the bee flies (no player math); the ladder's top stays KC's rhythm call.

### A. Keep the per-bee ladder (today)
- **Pros:** built, simple, and it slows everything as you play.
- **Cons:** it's about experience, not the family. A deep, rare cross costs the same as a repeat.

### B. Bold: by generation only (KC's)
- **Identity:** the further down the line, the longer the bee is out.
- **How it plays:** time by the seed's generation: 5 s, 10 s, 30 s, 1, 2, 5, 10, then 15 min `[PLACEHOLDER]`. The
  per-bee ladder goes.
- **What the player feels:** depth is an expedition; a great-grandchild is worth the wait.
- **Pros:** garden-native, and it makes the family tree matter.
- **Cons:** an elder × first friend stays 10 s forever, so near-twins and repeats get *cheaper* as the game goes
  (Paige's point). That works against P5 and #102. Players learn that "shallow is fast", which becomes a solved pick
  for anyone farming numbers.
- **Size:** small (one constant indexed differently).

### C. Both: the longer of the two (recommended for the sim)
- **Identity:** the bee's experience sets a floor, and depth can push past it.
- **How it plays:** each pairing takes the bee's rung or the generation's rung, whichever is longer. The picker shows
  the result; the player never compares the two.
- **Pros:** deep lines cost more (KC's feel), and shallow repeats still slow down (no cheap twins).
- **Cons:** two reasons behind one number, so the player may not tell *why* a time is long. The picker could say
  "a long line: 3rd generation" `[PLACEHOLDER]`.
- **Size:** small.

**For Simon (run 1 variants, beside the baseline; D227 unchanged):**
| Variant | Time | Ladder |
|---|---|---|
| P8-base | the bee's rung (today) | 10 s, 30 s, 1, 2, 5, 10, 15 min |
| P8-gen | the seed's generation (gen 1 first) | 5 s, 10 s, 30 s, 1, 2, 5, 10, 15 min |
| P8-max | the longer of the two | both of the above |

Report per profile: near-twins at days 1, 3, 7 (typical and choosy); share of pairings with an elder or a gen-1
friend by day 3; deepest generation by day 7; days to spots, stripes and rings; row median and peak. **Fails if**
P8-gen raises near-twins by more than ~25% over the baseline `[PLACEHOLDER: threshold]`, or P8-max pushes stripes past
day 2 for the returner.

**Recommendation: C, pending Simon.** KC's "combination" half (time by *which* pair, e.g. same-colour pairs) I'd hold.
It overlaps P5's repeat mark, and a time you can't predict from looking breaks "no lookup tables".

## Who decides
- **Paige (KC can override):** P7 B; P5 A; the P8 variants in Simon's run 1.
- **KC:** P2's name set; P7 C if he wants the gift earned; P8's pick after the sim (rhythm, batch C Q1); P5 C with Q3
  and neighbours.

## Discussion
(For KC's and Paige's pushback, and replies.)

## Decision
**2026-12-11, Paige (PM decisions, KC can override):** **P7 B → D230** (the gift ripens in view; amends G1's trigger);
**P5 A → D231** (the "looks like" mark, never refused); P8's three variants go into Simon's run 1. Both D230 and D231
go in the next small build after one place. **To KC:** P2's name set (Desire recommends A), P7 C if he wants the gift
earned, P8 after the sim. See [open-questions.md](../open-questions.md).
