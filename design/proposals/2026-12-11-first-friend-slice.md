# The first-friend slice: one friend of your own, in the gardener's Meadow

**Date:** 2026-12-11 · **By:** Desmond · **For:** KC (decides the forks), Paige (scope, brief, records), Devin (builds),
Arthur (a spot-check only; art is placeholder until sprites, D184)
**Status:** proposal, round 4 (after KC's round-3 answers, 2026-12-11). Settled: R2, P2, S2 + S3's greeting lines,
N1 Chat as the optional cut-first item, pairing with a parent allowed; K4 leaning (one kind, three primaries; not
pumpkins). Open: how O3 bends so the first friend is a primary, how the other primaries arrive, the pattern moment.
Rounds 3, 2 and 1 are kept below for history.
**Brief:** none yet for this slice. It comes from Paige's order in [open questions](../open-questions.md) ("What's first
next", item 3) and the [backlog](../backlog.md) (Now, item 3). The parent brief is
[life with your plant friends](../briefs/2026-12-10-plant-friends.md). Paige may want a short slice brief once KC picks.
**Links:** D179, D183, D185–D187 in [open questions](../open-questions.md) · [plant friends](2026-12-10-plant-friends.md)
(shape A §2.3, R2.3 huff, R2.5 first pollination, R2.6 slice 2) · [Awake / Resting](2026-12-11-awake-resting-meadow.md) ·
[feel-test sheet](../briefs/2026-12-11-feel-test-and-waiting-picks.md) · [Looks slice brief](../briefs/2026-12-10-looks-slice.md) ·
KC's notes: [playtest](../playtest-2026-12-10.md), "Meadow + Looks slice play" · code: `src/mode.ts`,
`MEADOW_START` in `src/game/content.ts`, `src/game/meadowStart.ts`

## Round 4 (2026-12-11), after KC's round-3 answers

### For KC (round 4)
- **Your two questions, answered straight.**
  - *Is K1 an acceptable confusion?* No. Your disconnect worry wins: go **K4**.
  - *Is your primary-colour concern shared?* Yes. Under O3 as drawn, the first friend is a cross of two elders, so it's
    a blend (orange, green or purple) and you never own a primary. That's the same problem as PC2: if the cure for a
    blended first friend is "here are all three primaries", the first pick stops mattering.
- **So O3 has to bend.** Recommended (F2): **your first act is picking one elder, and that elder gives you a seed of
  their own.** Your first friend is a true red, yellow or blue, and visibly theirs. **The first cross comes at ~3 min**,
  when your friend flowers and you pick which elder the bee brings (P2, already settled). That's where the planning
  hook lands. This is closer to O1 than O3; see item 2 for what's still ours.
- **The other two primaries** arrive slowly, one at each later return (G1), so your pick is first and stays yours.
- **Patterns:** a set beat, not a timer: the seed from your **4th pairing** sprouts spots, whoever its parents are,
  with your line: "You got spots! There must be something else pollinating nearby…" Plain × plain stays plain, always.
- **What you pick (three):** F1 / **F2** / F3; G1 / G2 / G3; T1 / **T2** / T3. Corn as the placeholder kind is my
  suggestion, overridable without a decision.

### 1. K4 vs K1: my honest call is K4
K1's confusion is worse than I said in round 3. K1 never makes a hybrid, so "later kinds make hybrids" isn't K1 growing
up: it's a different rule arriving later, and the same act (pick two, the bee visits) would give a different kind of
answer depending on when you learned it. That's a disconnect you'd have to explain, and the first rule a player learns
should never be the one you later take back. K4 keeps one truth for the slice: **a child is its parents' kind, and its
colour comes from its parents.** Kinds and hybrids then arrive later as their own exciting unlock (KC: pumpkins saved
for that), with a rule designed for them (#94).
- **The placeholder kind: corn** (KC's pick for blue, and the one I'd use for all three). Red, yellow and blue corn
  are all real, and multicoloured "glass gem" corn is real too, so a corn family that drifts into new colours is
  believable. Corn is in the plant list; it needs adding to `PAIRING.kinds` with Meadow colours. Con: corn is
  wind-pollinated, so the bee "helps" (whimsy, as before). `[PLACEHOLDER: kind; names last]`
- **Round 3's K1, the carrier choice and the three-kinds start are withdrawn.** The spicy elder stays (three elders,
  three voices: red spicy, yellow eager, blue generous `[PLACEHOLDER: voices]`).

### 2. The first friend as a primary, with a choice that still matters
**The constraint:** blends take the hue midpoint (± 4°, `PAIRING.blend`), so any cross of two different primaries is a
secondary. A primary first friend means either the first seed isn't a cross, or the cross isn't a blend.

**F1: "Takes after" (keep O3's pair, the child copies one parent's colour)**
- **How it plays:** pick two elders as in O3, then pick which one the child takes after; it comes out that elder's
  colour, the other parent gives only half the voice odds.
- **Feels:** "Bramble's child, with a bit of Moss in them."
- **Pros:** keeps O3's two-parent moment at second 1.
- **Cons:** the very first pairing teaches the wrong rule ("a cross copies a parent"), and at minute 3 the real rule
  (a cross blends) contradicts it. That's exactly the disconnect KC rejected K1 for. The second parent is near
  decoration.
- **Size:** small (a first-pairing exception).

**F2 (recommended): An elder's own seed first, the first cross second**
- **Identity:** your first friend is one elder's child, true to their colour; your first cross is that friend's.
- **How it plays:** the gardener: "Each of my old things can set a seed on their own. Pick one, and it's yours." You tap
  an elder, hear their voice, and pick. The bee visits that one flower (selfing, as round 3's PC2). The seed opens in
  10 s: a red, yellow or blue a few degrees off the elder's, with a voice rolled as built (mostly the elder's, 1 in 5
  anything). At flower (~3 min), the first pollination: you pick which elder the bee brings to *your* friend, and your
  first blend is born, from your friend's colour, not the elders'.
- **Feels:** "Bramble's little red one, and it's mine." Then at minute 3, "my red and the gardener's blue… purple."
  The plan is about *your* friend.
- **Phase / replay:** the first hour. Three openings, and each tints the whole family (a red family drifts to oranges
  and purples; a blue one to greens and purples).
- **Pros:** the first friend is a primary and is yours; the first rule taught (a child is like its parent) is never
  taken back, and the second (two parents blend) builds on it; one choice at second 1, one at minute 3; built rules
  (self-pairing, the blend); P2's minute-3 choice now carries the planning hook.
- **Cons, honestly:** this is **closer to O1** than O3: a pick of one at the start. What keeps it ours and away from a
  Pokémon starter: you pick a *parent*, not a creature; the elders are alive and stay; the child is visibly theirs;
  and the voice can still surprise (S2). O3's "I made you" at second 1 is lost; it moves to minute 3. S2's voice
  reveal is weaker on the first friend (mostly the elder's voice).
- **Size:** small (round 3's PC2 offer moved to the start).

**F3: Keep O3 as drawn, accept a blended first friend**
- **How it plays:** round 3 under K4: two elders, a secondary first friend; primaries come later (G1–G3).
- **Pros:** keeps "I made you" at second 1. **Cons:** KC's concern stands: the first friend is never a primary, and
  the primaries arrive as a gift that dwarfs the first pick. **Size:** none.

**Recommendation: F2.** O3 bends from "pick two parents" to "pick one parent, cross at minute 3". The two-step KC
floated is the same thing seen from the other end.

### 3. All three primaries, without killing the first choice
**What's true under F2 already (PC1):** the elders stay, keep their colours and are always partners, so no colour is
ever locked: a family can always cross back toward any primary. What's missing is *owning* the other two as friends.

**G1 (recommended): Your pick first; the other two later, one per return**
- **How it plays:** the elders you didn't pick each offer their own seed later, **one per return** (the first open
  after ≥ 4 h away `[PLACEHOLDER: 4 h]`), with a gardener line: "Bramble's been waiting to give you one of their own."
  An offer waits forever; nothing is lost by not coming back.
- **Feels:** your pick is first and shapes your first session alone; the others arrive as news when your family is
  already yours. Being away brings something (F5).
- **Pros:** answers KC's PC2 worry: you get all three, but not quickly, and the first one leads; it's round 1's "saved
  seed" idea, which KC liked, in a new place. **Cons:** a return beat to build (a last-seen time is in scope anyway, for
  H1); a player who plays one long session waits until session 2. **Size:** small.

**G2: Only one primary of your own; the elders are the rest (PC1 only)**
- **Pros:** the first pick matters most; nothing to build. **Cons:** the other primaries are only ever partners; a pure
  friend × friend line can't reach them. **Size:** none.

**G3 (bold): PC4, a colour that remembers**
- **How it plays:** as round 3 (a visible keepsake of a grandparent's colour; two friends keeping the same one can
  throw back to it, pure). **Pros:** primaries return from *your* family; deep replay. **Cons:** chance, a second trait
  to read, a new rule; it doesn't give primaries early, so it doesn't answer this question on its own. **Size:** medium.
  I'd keep it for later, on top of G1, if families need more surprise.

**Recommendation: G1, on PC1.** Linear, yes, but the first choice still leads: it's the only primary you own for
your first session, and the colour your first cross starts from.

### 4. Patterns: one set beat, with the foreshadowing line
**The rule fix (needed whatever KC picks):** in `inheritPattern` (`src/game/patterns.ts`), two parents with the same
pattern step along the ring, and plain counts, so plain × plain → spots, and an elder selfing (F2) would come out
spotted. Change: **plain × plain stays plain, always** (not only until unlocked). Same non-plain pattern still steps
(spots × spots → stripes); mixed pairs still take one parent's 50/50. Patterns then enter the world only at the moment
below and spread by inheritance, which makes the first spotted plant precious (it's PU2's spreading, without the guest).

**The moment:** the seed opens with spots, on its own colour of spot, and the gardener (or the friend): "You got spots!
There must be something else pollinating nearby…" The spot colour is one **none of your family or the elders has**
`[PLACEHOLDER: colour]`: a visible clue that something outside the garden came by. The pay-off is later and open: a
neighbour's garden, a visiting guest (PU2), or the next crop unlock (pumpkins). Nothing about it can be missed.

**The trigger:**
- **T1: a set time** (the first seed that opens after ~20 min of play `[PLACEHOLDER]`). Pros: KC's "set time"; same for
  everyone. Cons: play time needs counting; an idle player hits it with nothing to see.
- **T2 (recommended): a set pairing, the 4th** `[PLACEHOLDER: 4th, ~15–20 min at R2's numbers]`, whoever its parents
  are. Pros: a set beat that every player reaches at their own pace; it always lands on a seed being opened, so it's
  seen; no clock to keep. Cons: not literally "time".
- **T3: the first own pair (PU3, round 3).** Pros: your family caused it. Cons: a player who only pairs with elders
  never sees it; KC leaned toward a set beat, and the line's "something else nearby" says it came from *outside*,
  which fits T1/T2 better than "your family invented it".

**Recommendation: T2, with KC's line.** The sport is the first plant in the world with a pattern, and it's yours; the
line points beyond the garden. Real gardening: a "sport" is a spontaneous new trait, and stray pollen from a
neighbour's patch really does bring surprises.

### Thin build scope, round 4 (supersedes round 3's; Meadow builds only)
**In, in order (cut from the bottom if it runs long):**
1. A fresh save: three elders of one kind (`[PLACEHOLDER: corn]`), red, yellow and blue, all plain, all in flower,
   three voices (spicy, eager, generous). The elders are the gardener's (a mark); the lineage line skips elders.
2. The first choice (F2): the gardener's prompt; pick one elder; their own seed (a self-pairing, as built: blend of
   their colour with itself, voice rolled as built); plant it in the one open bed.
3. Raising stages (R2), as round 2 item 3.
4. S2 (voice revealed at sprout, then naming) and S3's greeting, from the one parent.
5. The first pollination when the first friend flowers: pick an elder (P2), parent allowed; "one of yours" in the
   picker from then on.
6. Patterns: plain × plain stays plain; the 4th pairing's seed comes out spotted, in an outside colour, with the line.
7. G1: each unpicked elder offers their own seed, one per return after ≥ 4 h; needs the last-seen time (shared with 9).
8. The staged opening (shop, builder, second bed once the first seed is planted).
9. Spicy and the Meadow-build lines; last-seen time and the H1 line.
10. *(Optional, cut first)* N1 Chat.

**Checks (new or changed):**
- A fresh save shows three elders, one kind, three primaries, no patterns, and one choice: which elder.
- The first friend is within the blend's few degrees of its parent elder's colour, and plain.
- Elder × elder never happens; selfing happens only through the gardener's offers (the first, then G1's two).
- No plain × plain pairing ever makes a pattern. The 4th pairing's seed has spots; no pattern appears before it.
- Each unpicked elder's seed is offered once, on a return, and waits until taken.
- Round 2's timing, return and test checks stand (first friend named by ~40 s, flowers at ~3 m).

**Size:** medium, smaller than round 3 (no carrier, no three kinds). Items 1–3 and 5 are the heart; cut 10, 8, then 7.

**What would tell us it's wrong:** the first pick feels like a Pokémon starter after all; the first cross at minute 3
doesn't feel like a plan; the spots line goes unnoticed or feels random; the other elders' seeds feel like chores.

---

## Round 3 (2026-12-11), after KC's round-2 answers

**Settled by KC's answers (verbatim in [Discussion](#discussion)):** S2 with S3's greeting lines; N1 Chat stays in as
the optional, cut-first item (flavour now; its stored "have talked" pairs are the hook for a later needs/friendship
idea, which KC tabled as brainstorm only); a friend may pair with their own parent (a real "backcross"; selfing is
common in plants; long inbreeding costs vigour in outcrossers like squash and corn, a possible later mechanic, not
now). My round-2 ★ calls on Pip and the spicy elder are reopened below, because the new start changes them.

### For KC (round 3)
- **The start:** three elders, one per kind, in red, yellow and blue, all plain. You pick two; **the bee visits one of
  them and that one carries the seed**, so the child is the seed-carrier's kind and a blend of both colours (item 3,
  K1). No hybrid at the start; O3 kept.
- **Patterns:** they appear the first time **two of your own friends** pair: your family's first "sport" (item 1, PU3).
  That's ~15 min into session 1 at R2's numbers; later if you want it later.
- **Primaries:** the elders stay and keep their colours, and **each elder gives you one seed of their own** (selfed,
  true to their colour) once your first friend has flowered (item 2, PC2). You choose which primary to own first.
- **What you pick:** K1 / K2 / K3 / K4; PU1 / PU2 / PU3; PC1 / PC2 / PC3 / PC4; the blue kind (I suggest blue corn).

### A finding from the code first (it shapes item 1)
In the built pattern rule (`inheritPattern`, `src/game/patterns.ts`), **two parents with the same pattern make the next
one along the ring, and plain counts**: plain × plain → spots. So "three plain elders" today means *every* first
pairing makes a spotted child at second 10. "No patterns yet" needs one small rule change whichever option below KC
picks: plain × plain stays plain until patterns are unlocked.

### 1. Three plain elders; patterns as a later unlock

**PU1: The gardener's "something new" (a timed moment)**
- **Identity:** patterns switch on at a fixed beat, with a line.
- **How it plays:** at a set point (e.g. your first grandchild, or session 2's first open), the gardener: "Huh. Look at
  this one's skin. Never seen that in my patch." From then on plain × plain → spots, as built.
- **Feels:** a surprise gift from the world. **Phase:** early (session 1–2); replay: none, it's the same every game.
- **Pros:** a single flag and a line; easy to place anywhere in the pacing.
- **Cons:** passive; nothing you did made it happen. It's a tutorial beat dressed as a surprise.
- **Size:** small.

**PU2: A patterned guest**
- **Identity:** the first pattern comes from outside your garden.
- **How it plays:** a visiting plant (a neighbour's, or one blown in on the wind) arrives with spots and stays a while.
  Pair one of yours with it, and the child takes the pattern 50/50 (as built: a parent's pattern, 50/50). Plain ×
  plain never steps; patterns spread only from the guest's line. Spots × spots → stripes, as built.
- **Feels:** "where did *that* come from?"; a door to neighbours. **Phase:** early–mid; replay: which guest comes and
  what they carry could vary per game.
- **Pros:** a choice (pair with the guest or not); prepares neighbours and visitors (brainstorm); the pattern's
  origin is visible on the family tree.
- **Cons:** a new resident to design, draw and explain. The guest must recur or never leave (no "missed it forever").
- **Size:** medium. **Resembles:** Animal Crossing's visiting characters; ours brings a trait into your family.

**PU3 (bold, recommended): Your family's first sport**
- **Breaks:** "patterns are content the game hands you". Here *your family* invents them.
- **How it plays:** the elders are old-fashioned: elder × anything stays plain. The first time **two of your own
  friends** pair (no elder), plain × plain makes spots, as the built ring already does. The gardener: "Well, I never.
  Your lot's made something new." The child gets S3's root-of-family weight: the first patterned plant in the world
  is yours. Then the ring carries on as built (spots × spots → stripes, …).
- **Feels:** pride and authorship: "my family did this". It's also a reason to want your second friend.
- **Phase:** session 1, ~15 min at R2's numbers (first friend flowers ~3 m; second friend planted ~3:30, flowers
  ~13:30). Move it later by pacing, not by a new rule. **Replay:** which two friends sport first, and so the first
  pattern's colour, differs every game.
- **Pros:** uses the built ring; the only change is "an elder in the pair → no step". It rewards the "one of yours"
  rule and pairing friends with friends. Real gardening: a "sport" is a spontaneous new trait on a plant, which is
  where many named varieties came from.
- **Cons:** it lands early (KC said "later"); if it feels too early, slow the second friend's raise. A player who only
  ever pairs with elders never sees patterns (the gardener can nudge once: "Ever tried two of yours together?").
- **Size:** small.
- **Resembles:** breeding games' "mutations" (DragonVale, Pokémon shinies) are luck. Ours is a known event you cause.

**Recommendation: PU3.** It turns the unlock into your family's achievement, costs one condition on a built rule, and
its timing is tuned by the raise numbers KC already wants to feel. PU2 is the better choice if KC wants patterns to
be the first taste of neighbours.

### 2. Primaries early, never locked in
**What's already true:** blends take the hue midpoint, so a family drifts toward the middle (oranges, purples, greens)
and can never reach a pure primary again on its own. The elders are the only pure primaries.

**PC1: Elders stay, and backcrossing walks you home (no build)**
- **How it plays:** the elders never leave, keep their colours, and are always a pairing partner. Pair a purple friend
  with the red elder: the child is halfway to red. Again: nearer still. The coat line shows it ("Redder than Fern").
- **Feels:** steering. **Pros:** nothing to build; uses parent-pairing, which KC just allowed. **Cons:** you never own
  a primary; the elders keep the spotlight; "redder each time" is slow and a little dutiful.
- **Size:** none.

**PC2 (recommended): Each elder's own seed (selfing, true to type)**
- **Identity:** an elder can make a seed by themselves, and it comes out their colour.
- **How it plays:** once your first friend flowers, the gardener: "Each of my old things can give you one seed of their
  own. Their colour, your friend." The picker offers each elder once, as a pair with itself. The built blend of a
  colour with itself is that colour ± a few degrees, so the child is a true red, yellow or blue, but with its own
  voice (rolled as built). It's raised like any friend (R2, one bed at a time), so it fits "one at a time".
- **Feels:** "now I have my own red", plus a choice: which primary first? There's no right answer; it depends on the
  colour you're chasing.
- **Phase:** session 1 (first one) and session 2 (the rest, paced by beds). Replay: the order shapes each family.
- **Pros:** real biology (self-pollination), built rules (pair a plant with itself); each primary becomes *yours*,
  which also eases the "elders steal attention" con and prepares elders moving on kindly later (shape B): their
  colour lives on in your garden. Your own friends could self too later: "keep this colour" (and that's where the
  vigour cost of inbreeding could live one day).
- **Cons:** an exception to "the bee always visits one of yours" (three times, by the gardener's offer). Each elder
  only once, or the elders become a primary vending machine.
- **Size:** small (one gardener offer; self-pairing allowed for elders, once each).

**PC3: The travelling seed-swapper**
- **How it plays:** a wandering character visits now and then with seeds, and one is always a pure primary you lack.
  Swap one of your seeds for it.
- **Feels:** anticipation ("who's at the gate?"). **Pros:** a door to trade and neighbours. **Cons:** a new character
  and a schedule; must recur forever to avoid FOMO; "always the one you lack" is a quiet tutor.
- **Size:** medium. **Resembles:** Animal Crossing's Wisp/Leif visits, Stardew's travelling cart.

**PC4 (bold): A colour that remembers**
- **Breaks:** "a child is only the blend you see".
- **How it plays:** every friend carries a visible keepsake of a grandparent's colour (a small ring on the coat: "keeps
  Bramble's red"). When two friends who keep the same colour pair, the child can come out *that* colour, pure: a
  throwback. Both keepsakes are shown before you pair, so the chance is visible, not hidden.
- **Feels:** "it skipped a generation!"; family history matters. **Pros:** primaries return from *your* family, not a
  gift; deep replay. **Cons:** it's a chance moment (fine: no paying, never gambling, but not a plan); a second trait
  to read on every coat, against "no player math"; a new inheritance rule.
- **Size:** medium. **Resembles:** real recessive genes; Pokémon's egg moves (inherited hidden traits). Ours shows the
  keepsake on the coat.

**Recommendation: PC2, on top of PC1** (PC1 is free and already true). PC2 is a one-offer build, real, and makes each
primary a choice of yours rather than a gift. PC4 is the one I'd try later if families need more surprise.

### 3. KC's three kinds (red beet, yellow squash, blue something) vs O3
**The conflict:** two different kinds always make the hybrid (`seedlingKind`, `src/game/hatch.ts`). With three kinds,
every first pairing is a hybrid, and hybrids can't pollinate or carry patterns (#94). So O3's first friend could never
be a parent.

**K1 (recommended): The seed grows on the flower the bee visits**
- **How it plays:** you pick two plants; **one is the visit** (the bee carries the other's pollen to them). That one
  carries the seed, so the child is **their kind**; the colour blends both, as built. The picker shows it plainly:
  "The bee brings Biscuit's pollen to Bramble. Bramble carries the seed (a beet)." Swap with one tap.
- **Feels:** a second, easy choice: the colour you plan, on the body you pick. A yellow beet or a red squash.
- **Pros:** real (the seed ripens on the mother plant); a visible choice, no chance; every pairing is fertile; keeps
  O3 at second 1 (three pairs × which one carries = the whole start); the hybrid stays free to become something
  special later (#94), nothing undone.
- **Cons:** cross-kind seed isn't how real beets and squash work (whimsy, fine for this game); kinds never mix, so
  "kind" is a body, not a dial; two choices in the first pick (pair, then carrier). A default carrier (the first one
  picked) keeps it one tap.
- **Size:** small–medium: `seedlingKind` takes the carrier's kind; the picker marks the carrier; three kinds in
  `PAIRING.kinds` with Meadow colours.

**K2: The child takes after one parent's kind, 50/50**
- **How it plays:** as K1, but the kind is a roll, shown when the seed opens. **Pros:** smallest change; a small
  surprise. **Cons:** chance where KC wants choice; a player chasing a blue beet can't plan it. **Size:** small.

**K3: Hybrids become full friends (folds #94 in)**
- **How it plays:** beet × squash makes a hybrid that pairs and carries patterns. **Pros:** answers #94 for good.
  **Cons:** every first friend is a hybrid, so the kinds vanish at once; three kinds make three hybrids, and hybrid ×
  hybrid needs rules: a kinds chart, against "no lookup tables". **Size:** big.

**K4: Three pumpkins in primaries now; other kinds later**
- **How it plays:** today's build minus Pip's flower. Beets and blue arrive later (by PC2-style gifts or guests), and
  the kinds rule is decided then. **Pros:** no new rule; O3 exactly as round 2. **Cons:** not KC's picture; defers
  the question. **Size:** none.

**Other fix considered:** K-c, three kinds each with a same-kind partner (six elders). Rejected: six elders is the
"too many choices" start KC flagged, and colours still couldn't cross kinds without K1 or K3.

**Recommendation: K1.** It's KC's picture, it's a choice, it's real enough, and it closes no door: the hybrid waits
for #94, the kinds can later get per-kind verbs (D193's "actions outside breeding").
- **Pip:** under K1, there's no fourth elder: the red elder *is* the red root. Pip's late-bloomer call is withdrawn;
  the radish id can stand in for the beet until names are done (names last).
- **Spicy:** still needed (three elders, three voices). I'd make the red beet spicy, the yellow squash eager and the
  blue one generous `[PLACEHOLDER: voices]`.

**The blue kind (identity first):** the three should read apart by silhouette, not just colour.
- **Blue corn (recommended):** tall stalk next to a round root and a sprawling vine: three clear shapes. Real (Hopi
  blue corn). Corn and squash are two of the "Three Sisters" planted together, a warm echo. Con: corn is
  wind-pollinated, so the bee "helps" (whimsy). `corn` already exists in the plant list.
- **Blue potato:** real, but another round, low plant next to the beet; potatoes rarely grow from seed.
- **Borage** (a herb with true-blue star flowers, a famous bee favourite): perfect bee story, but a small leafy herb
  beside two vegetables.
- **Blue hubbard:** a squash, so it clashes with the yellow squash (KC's point).
- **Blueberry** (in the plant list; bees matter a lot): a bush, a fruit; good silhouette, but "blue" is its name, so
  a red blueberry reads as a contradiction.

**How O3 holds in each:** K1 and K2 keep the first pairing at second 1 with three elders (three pairs); K3 keeps it but
makes the first friend a hybrid; K4 keeps it unchanged.

### 4. "Breeding is the first piece of a larger game; the larger one is unknown" (#95)
Noted. Everything in round 3 leaves room for it:
- Kinds (K1) become bodies with their own future verbs and needs (KC's tabled "Sims-like bars" would sit on a friend,
  not on a pair).
- PC2's selfing and parent-pairing leave a natural spot for a later vigour/inbreeding idea, unbuilt.
- PU3 makes traits something your family *does*, which a larger game can reward (shows, neighbours, errands).
- PU2/PC3 (guests, the seed-swapper) are the door to neighbours if KC wants it.
- Round 2's "must not do" list still stands.

### Thin build scope, round 3 (supersedes round 2's; Meadow builds only)
**In, in order (cut from the bottom if it runs long):**
1. A fresh save: three elders, one per kind (radish standing in for beet, pumpkin for yellow squash, corn for blue),
   in red, yellow and blue, all plain, all in flower, three voices (spicy, eager, generous). The elders are the
   gardener's (a mark); the lineage line skips elders.
2. The first pairing (O3, K1): the gardener's prompt; three pairs; the picker shows which one carries the seed (first
   picked, swap with a tap); the child is the carrier's kind; plant it in the one open bed.
3. Raising stages (R2), as round 2 item 3.
4. S2 (voice revealed at sprout, then naming) and S3's two greeting lines.
5. "One of yours" in the picker after the first pairing; the first-pollination prompt; parent pairing allowed.
6. Patterns (PU3): elder in a pair → no pattern step; the first friend × friend pairing of plain parents makes spots,
   with the gardener's line.
7. PC2: once the first friend flowers, each elder's own seed, offered once each.
8. Spicy and the Meadow-build lines; last-seen time and the H1 line.
9. The staged opening (shop, builder, second bed once the first seed is planted).
10. *(Optional, cut first)* N1 Chat.

**Checks (new or changed):**
- A fresh save shows three elders, three kinds, three primaries, no patterns; every first pairing makes a fertile
  child of the carrier's kind. No hybrid appears in the slice.
- No pattern appears before the first friend × friend pairing; that pairing (both plain) makes spots.
- Each elder's own seed is offered once; its child is within the blend's few degrees of the elder's colour.
- Round 2's timing, return and test checks stand.

**Size:** medium, a little bigger than round 2 (K1's carrier, PU3's condition, PC2's offer, three kinds), all on built
rules. Items 1–3 are the heart; cut 10, 9, then 7 before them.

**What would tell us it's wrong:** KC ignores which plant carries the seed; patterns at ~15 min feel too soon (slow
the second friend) or go unnoticed; owning a primary feels like a chore rather than a choice.

---

## Round 2 (2026-12-11), after KC's answers

**KC's answers in short** (verbatim in [Discussion](#discussion)): O3, as long as it feels special; O1 can work too,
O2 is too slow. The Meadow is the core loop for the first playtest and opens in session 1 (session 2 at the latest).
R2 to feel out, R3 too long. P2: choice is needed early to start the emotional investment. D179 read as "one at a
time". Keep some non-breeding actions in view; breeding may be the game or only its first piece, so shrink the slice
but close no doors.

### For KC (round 2)
- **The slice in one line:** you start in the gardener's Meadow. The gardener's three flowering pumpkins are there,
  and your first act in the game is **to pick two of them for the bee**. Their seed is your first friend. You watch them
  grow up (R2) and name them, and when they flower (~3 min) **you pick which elder the bee brings to them** (P2): your
  friend's first time as a parent. From then on, every pairing includes one of yours.
- **Recommended "special":** S2, *two reveals*. You plan the look; the voice is the surprise, and naming lands on it.
  Add the parents greeting their child (S3's lines only).
- **Still yours to pick:** S1 / S2 / S3; whether to build the optional "chat" action (N1, cut first); three small
  calls flagged ★ below (Pip as the late bloomer; one elder made spicy; a friend may pair with their own parent).
- **Fallback:** if O3's first pairing doesn't feel special in play, swap in O1's pick of three seeds. It's the same
  build apart from item 2, and everything after minute 3 is unchanged.

### 1. O3, fixed: the first pairing is three same-kind pairs
**The problem:** in code, only radish × pumpkin makes the hybrid (`seedlingKind` in `src/game/hatch.ts`). With Pip in
the picker, the first friend could be a hybrid, which can't pollinate yet (#94). That would be a first friend who can
never be a parent.

**The fix (★ recommended): Pip is a late bloomer.** The first pairing offers only elders **in flower**, and at the
start that's Bramble, Biscuit and Moss, the three pumpkins. Pip, the radish, isn't in flower yet ("Pip's a late
bloomer. Don't rush him."). So there are three pairs, all pumpkin × pumpkin, and the first friend is a normal pumpkin
that can pollinate.
- **Why this over a "same kind only" rule:** it uses the slice's own visible gate (flower = can pair, R2), so there's
  nothing new to explain. It's also a *state*, not a rule about kinds, so the day #94 lets hybrids pair, Pip simply
  flowers and hybrids come back, with nothing to undo. Pip stays in the save and in the data.
- **When Pip flowers:** not in this slice `[PLACEHOLDER: when #94 is answered; until then Pip only talks]`.
- **Other fixes considered:** removing Pip (loses the hybrid door entirely); making Pip a pumpkin (same); offering all
  six pairs and making the hybrid fertile now (that solves #94 here, which isn't this slice's job).

**Choosing on looks only (the risk named to KC):** ★ make one elder **spicy** (voice only). Then the three flowering
elders have three voices: Bramble spicy (red, plain), Biscuit eager (yellow, plum spots), Moss generous (blue, butter
stripes). Today Bramble and Moss are both generous. Tapping an elder lets you hear them before you pick, so the pair is
a look *and* a temperament. This also fixes round 1's O3 con: spicy can now reach your first friend at the start.

### 2. Making the first friend feel special (2–3 ways; pick one, they combine)

**S1: The gardener's handover (ceremony)**
- **How it plays:** the gardener: "My old things are all in flower at once. That hasn't happened in years. Pick two,
  and the bee will make you something of your own." As you hover a pair, the two elders volunteer in their voices
  ("Me! Obviously me." / "If you like, dear."). The bee flies its visible path. The seed lands in the gardener's hands,
  then yours: "Never seen one like it. It's yours."
- **Feels:** welcomed and trusted; the moment is *given* to you.
- **Pros:** writing only (about 10 lines) on the built pairing. **Cons:** the specialness is all in words; it can read
  as a cutscene if the lines are long.
- **Size:** small.

**S2: Two reveals: the look you planned, then the voice you didn't (recommended)**
- **How it plays:** the seed opens (10 s) and shows the look, as built: you planned "red and blue… purple?", and it
  is. The seed card **holds back the personality** (today's seedling card shows it). You plant it. At **sprout**, the
  friend speaks first, and the first line shows who they take after in voice ("Ha. You picked Bramble. Good call."
  for spicy). *Then* the name prompt. Their parents' voices are 50/50, with a small chance of any voice (as built), so
  you made them, but they're still someone of their own.
- **Feels:** "I made you" (the look), then "oh, you're *you*" (the voice). The name lands on the second feeling.
- **Pros:** it fixes the "chose on looks" risk at its root: the look is your plan, and the personality is the surprise.
  It's mostly sequencing what's built, plus a first line per voice. It repeats for every child, so the "do I still
  name them?" test gets a fresh hook each time.
- **Cons:** the voice is chance (no paying, no streaks, never gambling, but a player wanting spicy may not get it).
  The first-friend version should feel bigger than later ones; that's S3's job or S1's.
- **Size:** small.

**S3: Family from the first minute (the parents greet their child)**
- **How it plays:** after naming, both parent elders come over and speak to the sprout ("Look at those stripes. Those
  are mine, those." / "Welcome, little one."). Your first friend wears a small mark that never goes: the **root of your
  family**. Every lineage line counts from them ("Fern's grandchild"), never from the elders.
- **Feels:** belonging; "this is the start of something".
- **Pros:** it ties the first friend to the Meadow's residents, which answers the elders-steal-attention con. The mark
  makes the first friend unique forever.
- **Cons:** the mark is one more thing to draw (placeholder until sprites). The parents' lines need per-pair writing
  if they're specific (keep them per voice, not per pair).
- **Size:** small.

**Recommendation: S2, plus S3's parents' greeting lines** (writing only). S2 is the one that changes how the moment
*plays*; S1 and S3's mark are presentation. Leave S3's mark and S1's long handover for after play shows whether the
moment needs more weight.

**Is a Pokémon feel bad?** Not in itself; a starter pick works because it's a ceremony. O3 drops the pick, so the risk
moves to "choosing on looks only", which S2 and the spicy elder answer.

### 3. When the Meadow opens
O3 starts **in the Meadow at 0:00**: there's nothing before it. The only thing my design gates is the **staged
opening** (the shop, the builder and the second bed), which opens when the first pairing's seed is planted, at ~0:30
under O3 (round 1 had ~3:30). Both are well inside session 1. If the staged opening feels pointless that early, cut
it (it's item 8 below).

### 4. R2 is a placeholder to feel
- The numbers `[PLACEHOLDER: first friend sprout 10 s, leaves 1 m, flower 3 m; later friends sprout 10 s, leaves 2 m,
  flower 10 m]` live in `content.ts` beside the ladder, so they're one-line changes.
- The dev clock (speed-up and skip, `src/clock.ts`) already scales every timer, so KC can feel 1× and fast play from the
  same build. No sim unless play says it's too long.

### 5. P2 under O3, and what the "first pollination" becomes
- **The first pairing *is* the early choice** that starts the investment: you pick your first friend's parents. P2's
  reason ("choice to jump-start the emotional investment") is now met at second 1, not minute 3.
- **R2.5 becomes your friend's first pollination** (~3 min, when they flower): the gardener: "Your {name}'s flowered.
  Who should the bee bring?" You pick one of the three flowering elders (P2). It's the first time *your* friend is a
  parent, so the second choice is about them, not the elders. From here on, "the bee always visits one of yours".
- ★ **Their own parent is allowed** (the code allows it; they're plants). Pairing back with a parent deepens a look;
  the third elder brings a new one. That's a real choice with three options. If it reads oddly in play, hide the
  parents from the first pollination only (one option left, so it stops being a choice; I wouldn't).

### 6. D179: "one at a time"
KC went with my reading (2026-12-11): each new friend gets your attention while they grow up (R2), not a cap of one or
two friends for the week.

### 7. Keeping the door open on non-breeding actions
KC wants things to do *with* friends outside breeding, and hasn't decided whether breeding is the game or its first
piece. Not the full set; three tiny candidates:

| | Identity | How it plays | Size | Resembles / different |
|---|---|---|---|---|
| **N1: Chat (recommended, optional)** | introduce two friends | Pick two friends and "Chat" (not "Bee"): each says one line to the other, by voice ("You're very yellow." / "Thank you!"). The pair is remembered: "Fern and Biscuit have talked". No reward, no timer. | small (lines per voice pair, one stored pair list) | Animal Crossing villagers chatting; ours is *you* introducing them, and it's the seed of friendships between friends (mentoring E1, errands later) |
| N2: Sit with | spend a moment with one friend | Tap "Sit with": a short exchange where you pick one of two replies; the friend remembers your last one. | small–medium (needs branching lines) | Tamagotchi / dating-sim chat; risk of reading as a chore |
| N3: Show off | carry a friend to meet another's family | Take a friend to an elder: the elder comments on their look ("Is that my stripe?"). | small | close to N1; only works while elders are the audience |

**Recommendation: N1 as the last, cuttable item** (item 10 below). It's the only one that's about friends with each
other, it asks for a choice (who meets whom), and its stored pair list is where friendship features can grow. Watch
that "Chat" and "Bee" don't blur: different verbs, and a chat never makes a seed.

**What the build must not do (so no door closes):**
- Make the pair button the only thing on a friend: leave a row of actions, even with one action in it.
- Treat a friend as finished once they've paired: no retiring, no "breeding stock" words, no stat that's only
  breeding odds.
- Bake personality into pairing alone: keep it a voice that other actions can read.
- Delete gifts, honey, research or the Awake switch: keep them hidden behind the Meadow flag (D185).
- Hard-code "same kind only" or "hybrids can't pair" into the first pairing: use the flower gate (#94).
- Make the pairing timer the clock for everything: future actions may need their own.

### Thin build scope, round 2 (one build for Devin; Meadow builds only; supersedes round 1's)
**In, in order (cut from the bottom if it runs long):**
1. A fresh save: the four elders are the gardener's (a small mark); Bramble, Biscuit and Moss in flower; Pip not in
   flower; Bramble spicy (voice only). The lineage line skips elders.
2. The first pairing: the gardener's prompt; the picker offers elders in flower (three pairs); the seed opens on rung
   1 (10 s); plant it in the one open bed.
3. Raising stages (R2): sprout, leaves, flower, each after the first waiting for a tap, a line per step; flower = can
   pair and joins the Meadow. First friend fast, later friends slower `[PLACEHOLDER: 3 m / 10 m]`.
4. S2: the seedling card holds back the personality until sprout; the first line reveals it, then naming. The
   parents' greeting (two lines, by voice).
5. "One of yours" in the picker after the first pairing; the first-pollination prompt when the first friend flowers.
6. Spicy (voice only) and the Meadow-build lines (no coins or honey in intros).
7. Last-seen time and the H1 return line.
8. The staged opening (shop, builder, second bed once the first seed is planted).
9. *(Cut)* Round 1's gardener's saved seeds: O3 has no starter seeds, so drop them.
10. *(Optional, cut first)* N1 Chat.

**Checks:**
- A fresh save shows one choice: three pumpkin pairs. Pip and hybrids are never offered in this slice.
- The first friend's seed opens by ~10 s, they're named by ~40 s (after the voice reveal), and they flower at ~3 m.
- The first pollination's seed opens before 5 m.
- Elder × elder happens exactly once (the first pairing). No later pairing without one of yours.
- A friend never pairs before flower. The personality never shows before sprout.
- After a faked 1-day gap, exactly one return line shows, and never the same twice in a row. After a faked 3-day gap,
  everything is as it was (F6).
- `npm test` and `npm run e2e` are green. A fresh save for the test bed, with a build note.

**Size:** medium, smaller than round 1 (no seed pick, no saved seeds). Item 3 is the heart: cut 8 and 10 before it.

**What would tell us it's wrong:** the round-1 list, plus: KC picks the first pair by looks and doesn't notice the
voice; the first friend feels like "just another child"; three pairs at second 1 still feel like a menu.

---

*Round 1 below, unchanged (its O1/O2/O3 fork, the seed-pick table and its build scope are superseded by round 2).*

## For KC
- **The slice in one line:** you still start in the Meadow, but it's **the gardener's Meadow**: the four friends you
  know are the gardener's old friends (the elders). You pick **one** seed, raise it with a few taps you watch
  happen, and it joins them. When it flowers, **you pick which elder the bee visits**. That's the first pollination
  (R2.5), about 5 minutes in. From then on pairing is the loop, as in the build you liked, with one friend of your own
  at its centre.
- **What changes from today's Meadow build:** one starting choice instead of six pairs, two beds and a shop. Your own
  friends grow through a short raise before they can pair (today a kept child pairs at once). A teasing (spicy)
  personality exists, so the huff (H1) has someone to say it.
- **Pushback 1:** D179's "first week one, maybe two friends" and the Looks loop you enjoyed ("a child from this
  morning is a parent this afternoon") can't both be true. I read D179 as **"one at a time"** (each new friend gets
  your attention while they grow up), not as a cap of two for the week. You need to confirm that reading.
- **Pushback 2:** my own slice 2 from round 1 (a verb per kind, treats, errands, chat memory, four personalities with
  25 lines each) is too big, and it tests a different question. Your play says pairing is the loop. This slice adds
  only the raising that makes each child a friend rather than a card. Per-kind verbs are a later slice.
- **Three forks:** the opening's shape (O1 recommended; O3 is the bold one), how long a new friend takes to raise (R2
  recommended), and who picks the first pollination's partner (P2, you).

---

## The question
What does the player do in the first session or two once shape A's opening (D179: one friend first, then another) is
built on the Meadow proof of concept, with the first pollination (R2.5) and the huff (H1) in it?

## KC's direction (settled, not reopened here)
- **Shape A** (D179). **R2.5 goes in** (D186 item 3). **H1** is a one-line tease that ends warm, from spicy or bossy
  friends only, with no state (D186 item 1).
- **No currency** in the test build (C3: the pairing timer is the only limit). C2 blossoms are added only if a trigger
  fires (D186 item 2).
- **The 15 m hold stays** (D186 item 4, D187 item 3).
- **Hidden in the Meadow:** gifts, honey, research and the Awake switch, so pairing is the whole loop (D185).
- **Art is placeholder** until sprites (D184), so no design time goes on colours.
- **From KC's play (D187):** starting in the Meadow is more fun. Too many choices at the start (a note for the final
  tutorial, fine for a demo). Waits were filled by looking: the Meadow, the "Child of" line, dialogue, planning combos,
  opening plots.

## What today's Meadow build is (read from the code)
- **A fresh save** (`meadowStart`) puts four rooted friends in the Meadow (Bramble red plain, Biscuit yellow with plum
  spots, Moss blue with butter stripes, Pip a radish). It adds two beds, 100 coins and a full Well.
- **The loop:** pick any two → the bee → a seed in a nursery spot (ladder 10 s … 15 m, per spot) → the look shows →
  take it to the tray → plant it in a bed → it grows in 2 min → keep it and name it → it can move to the Meadow at once
  (`friendStages: Infinity`) → it pairs.
- **Personalities:** only `eager` and `generous`, which are gift odds and crop perks. Their `intro` lines still say
  "Coins or Honey", and honey is now hidden. Neither would huff.
- **The lineage line** names the nearest *parentless* friend. Today that's one of the four starters.

---

## The slice, step by step (with my recommendations O1 + R2 + P2)

### Session 1 (about 15–20 minutes)
| When | What happens | The player's choice | What they feel |
|---|---|---|---|
| **0:00** | The Meadow, as today, but the four friends are **the gardener's elders**. A small mark shows they're the gardener's. The gardener (a voice line in the guide bubble, no portrait): "These old things are mine. This one's going to be yours." Three seeds wiggle by the gate. | **Pick one of three seeds.** All three are pumpkins `[PLACEHOLDER: kind]`, each with a look none of the elders has and a different personality: generous, eager, **spicy**. The wiggle shows the personality (spicy jiggles impatiently). | "Which one's mine?" One choice, not six pairs and a shop. |
| **0:10** | Plant it in your bed (one bed shows; see the staged opening below). | | |
| **0:20** | **Sprout:** a face. Name them; first line. | the name | "Hello, you." |
| **0:20–1:20** | Tap an elder and they talk *about your sprout* ("Small, isn't it. We were all small."). | where to look | the Meadow is alive around a newcomer |
| **~1:20** | **Leaves are ready.** A ready step waits for your tap, forever, with nothing lost. Tap: they stretch while you watch, then a new line. | when to look | the growing moment: "I saw it happen." |
| **~3:00** | **Flower.** Same ceremony. Now they can be a parent. They walk into the Meadow beside the elders. | | pride |
| **~3:10** | **The first pollination (R2.5).** The gardener: "Your Fern's flowered, and the bee's buzzing about. Who should it visit?" The partner picker shows the elders with their looks in words ("Moss: blue, butter stripes"). | **Pick an elder.** The first plan: "red and my white… pink?" | "I'm making something." |
| **~3:20** | The seed opens (first rung of the ladder, 10 s). Its look shows on the coat: "Child of Fern and Moss". | | "Oh, look at you." |
| **~3:30** | Plant it. Its raise is longer than the first friend's (R2, `[PLACEHOLDER: flowers at ~10 m]`). **Now the shop and the builder appear** (staged opening), and the gardener hands you the second bed. | what to plant, which plot to open | the garden opens up at the moment there's a reason for it |
| **3–20 min** | Fern pairs again with another elder (rung 2, 30 s). The second nursery spot is used once you have two friends who can flower. Waits are filled the way KC filled them: looking, the "Child of" line, planning, plots. | which elder; which seed to raise next | "One more, and then I'll go." |
| **leave** | The hold is 15 m. Someone is mid-raise, or a seed waits. | | leaves on a question (F4) |

**The rule that keeps it about your friend:** *the bee always visits one of yours.* Every pairing has at least one of
the player's own friends in it. Elders are a palette, not a second breeding herd. It also cuts the opening's choices
from six pairs to three.

### Session 2 (later that day)
- **News, not debt (F5):** seeds waiting in their spots, and a friend whose next step is ready for your tap.
- **The gardener's saved seed** `[PLACEHOLDER: the first open after ≥ 4 h away]`: "I kept this one for you." One of
  the two starters you didn't pick goes to your tray. The third comes at the next such return. That keeps shape A's
  "you never lose a starter", and it makes being away *bring* something. Cut first if the build runs long.
- **Your first friend-with-friend pairing:** two of your own, no elder. "Child of Fern and Clover": all yours.

### Session 3 (the next day): the huff (H1)
- **The first open after ≥ 1 day away** `[PLACEHOLDER: 1 day]`: **one** friend speaks first.
  - If you have a spicy friend, they huff and hug in one line: "HOW RUDE. A whole day! ...Come here, look what the bee
    did."
  - Otherwise an eager or generous friend says a warm welcome line.
- **The rules (R2.3):**
  - one line per return, from one friend;
  - no state, nothing withheld, no warming up;
  - never the same line twice in a row;
  - no stronger after a longer absence.
- **Why the spicy seed matters here:** spicy enters your family only if you pick it (or the gardener's saved seed
  brings it). After that, children inherit it 50/50, so whether your Meadow teases you is a family trait you chose.

---

## How R2.5 and H1 fit
- **R2.5 *is* the first pairing.** It doesn't need its own system. It's the existing pairing, with the gardener's line
  as the prompt, the elders as partners and the "one of yours" rule. It lands at ~3 minutes, inside R2.5's own ≤ 15 m
  target. That's where KC's hook arrived in the POC (minute 3).
- **H1 needs two small things that don't exist yet:**
  1. a **last-seen time** on the save;
  2. **a personality that teases.** Today's two personalities are gift odds. In the Meadow, where gifts are hidden,
     they're only voices anyway. So this slice treats personality as **voice only** and adds **spicy** as a third
     voice. Bossy can come later; one teaser is enough to test the joke.

---

## Fork 1: the opening's shape

### O1: Shape A in the gardener's Meadow (recommended)
- **Identity:** your first friend grows up among the gardener's old friends.
- **How it plays:** as the table above. The POC's four starters become the gardener's elders. You raise one seed of
  your own. The bee always visits one of yours. Elders stay this slice; how they move on kindly is later (shape B).
- **What the player feels:** "I'm joining a place that's alive, and this one is mine."
- **Phase and replay:** the first hour. Which seed you pick (look and voice) colours the whole family.
- **Pros:**
  - It keeps what KC found more fun, the Meadow from second 1, and adds D179's "one friend first".
  - It answers "too many choices" without a tutorial: one choice, then one choice.
  - The hook arrives at ~3 minutes.
  - It reuses the POC's roster, pairing, ladder, spots and lineage almost as built.
- **Cons:**
  - The elders compete for attention with your friend (shape B's known con). The "one of yours" rule and the
    elders-talk-about-your-sprout lines are the counterweight.
  - The pick of three is still the Pokémon beat (KC accepted it). Ours: a gate, wiggling seeds, a gardener, and you
    get the other two later.
- **Size:** medium (mostly flags on what's built, plus writing).
- **Resembles:** Animal Crossing (a place with residents before you), Pokémon's starter pick. **Different:** the
  residents are the palette your friend's children are made from, and the first thing you do with them is make a
  family.

### O2: Literal shape A (no Meadow until the first friend graduates)
- **Identity:** a seed, a bed, one friend, as round 1 drew it. The Meadow opens on day 2–3.
- **How it plays:** R2.5 happens in the bed: the gardener's bee brings an elder's pollen to your flowering friend.
- **What the player feels:** the purest "this one is mine".
- **Pros:** the deepest attachment. It's the most faithful to D179.
- **Cons:**
  - It hides the Meadow, which KC just called the more fun start (D187 item 1).
  - The first session has only one friend's few taps to fill the waits. KC's waits were filled by the Meadow.
  - It needs the verbs (treats, errands) from round 1 to carry day 1, which is the big build.
- **Size:** big (the activities carry it).
- **Resembles:** Tamagotchi's raising (without need).

### O3 (bold): Make your first friend
- **Breaks:** "your first friend is a starter you pick". There's no seed pick at all.
- **How it plays:**
  - The gardener: "My old friends are flowering. Pick two, and the bee will do the rest."
  - Your first act in the game is a pairing of two elders. The seed opens in 10 s with a look you planned. You plant
    it, and *that* is your first friend: "Child of Bramble and Moss", with a lineage from friend #1.
  - After that, as in O1 (the bee always visits one of yours).
- **What the player feels:** "I made you." The hook (planning a look) is the game's first second, not minute three.
- **Phase and replay:** every new game starts from a different first plan. There are six pairs, so six families.
- **Pros:**
  - It cuts the starting choices to one (a pair).
  - It drops the most recognisable Pokémon beat entirely.
  - It teaches the only rule (looks come from parents) before anything else.
  - It's the cheapest build: no seed pick, no starter seeds.
- **Cons:**
  - It isn't KC's own picture (the gardener's "pick one").
  - Your first friend's personality is rolled from the elders, so spicy can't be chosen at the start; it would arrive
    later, by the gardener's gift.
  - It leans even harder on breeding over friendship.
  - Six pairs at second 1 is still a choice to read, though one look at two faces is easy.
- **Size:** small to medium.
- **Resembles:** I can't name a cozy game whose first act is choosing parents. Breeding games (DragonVale) start you
  with creatures and teach breeding later.

**Recommendation: O1.** It keeps both of KC's signals, "Meadow first" and "one friend first", and the hook still
lands at minute 3. O3 is the one I'd try if O1's opening still feels like too much to read: it's cheaper, and it's
ours. O2 I'd only revisit after per-kind verbs exist.

## Fork 2: how long a new friend takes to raise (when can they pair?)
D183 item 1 left this for this slice: today a kept child pairs at once (`[PLACEHOLDER: 0]`).

### R1: At once (as the POC)
- **How it plays:** a seed is planted, grows in 2 min, and pairs.
- **What the player feels:** fast looks, thin friends.
- **Pros:**
  - Generations come within minutes, which is KC's "faster upgrades".
  - Nothing to build.
- **Cons:**
  - A child is never little. "One at a time" means nothing.
  - Friends get cheap fast (D178 risk c). That's the "do you still name them?" warning sign.
- **Size:** none.

### R2: When they flower, a short visible raise (recommended)
- **How it plays:** each new friend goes seed → sprout → leaves → flower. Each step after the first waits for your tap
  (the growing moment) and brings a line.
  - **Flower is the visible gate:** a friend in flower can pair. No number to read.
  - **Numbers** `[PLACEHOLDER]`: the first friend flowers at ~3 m (sprout 10 s, leaves 1 m, flower 3 m). Each later
    friend flowers at ~10 m (sprout 10 s, leaves 2 m, flower 10 m).
  - A third generation is still reachable in about 45 minutes of active play.
- **What the player feels:** "they grew up while I watched, and now they're ready". It's raising, short enough to
  stay inside a session.
- **Pros:**
  - It gives "one at a time" a meaning inside a session.
  - The friend gets three moments with lines before becoming a parent.
  - Beds become the friend-pace knob (numbers only, KISS): more beds means more friends growing up at once. That
    makes opening plots, which KC enjoyed, matter.
- **Cons:**
  - It's slower than the build KC liked. The 10 m is a guess, so watch "times feel decent" in play.
  - A ready step waits for a tap, so a friend doesn't flower while you're away. You return to "ready to flower", which
    is news, but some players may want it done.
- **Size:** small to medium (a stage per planted friend; the tap ceremony; lines).

### R3: Days (literal D179)
- **How it plays:** a friend flowers on day 2–3. Pairing happens mostly through elders and seed coats until then.
- **What the player feels:** a real wait for a real friend.
- **Pros:** the strongest attachment per friend. It matches D179 word for word.
- **Cons:**
  - Generations crawl (one per 2–3 days). That's against D183 and KC's "more colours".
  - Seeds pile up in the tray.
  - The 15 m hold stops mattering because the friend is the wait.
- **Size:** small (a number), but it changes the game's whole tempo.

**Recommendation: R2.** It's the smallest change that makes a child a friend. Its numbers are placeholders to feel,
not to sim (Simon only if KC says it's too long).

## Fork 3: who picks the first pollination's partner?

### P1: The gardener picks (R2.5 as written)
- **How it plays:** "Old Bramble's been eyeing your flower." The first look is a surprise.
- **Pros:** a pure "what will this be?" moment.
- **Cons:**
  - It's a passive effect at the most important moment.
  - It teaches nothing about planning.

### P2: You pick an elder (recommended)
- **How it plays:** the same moment, but the gardener asks who the bee should visit, and the three or four elders show
  their looks in words.
- **Pros:**
  - It's a choice, made by looking at two friends. That's KC's "plan for future breeding combos", from minute 3.
  - It's the built partner picker.
- **Cons:** the first reveal is planned rather than a surprise. The pattern's 50/50 keeps a little surprise.

**Recommendation: P2.** Choices over passive effects, and it's the same build.

---

## What's new versus today's Meadow build
1. **The elders:** the four `MEADOW_START.friends` are the gardener's. They get a small mark and aren't counted as
   ancestors in the lineage line (the line names *your* first friend: "Fern's grandchild"). Suggest renaming the radish
   elder so "Pip" stays free for the player (KC's own example name) `[PLACEHOLDER: names last]`.
2. **The gardener's three seeds:** a pick at the start. Three pumpkins, three looks none of the elders has
   `[PLACEHOLDER: looks]`, and the personalities generous, eager and spicy.
3. **Raising (R2):** sprout, leaves, flower, each step after the first waiting for a tap, with a line. Flower = can
   pair and moves to the Meadow. This replaces "pairs at once" (D183 item 1) for the player's friends.
4. **"The bee always visits one of yours":** the partner picker never offers elder × elder.
5. **The first pollination's prompt:** a gardener line when the first friend flowers.
6. **A staged opening:** the seed shop and the builder show once the first pairing's seed is planted. The second bed
   comes then too. Until then, one bed.
7. **Spicy, voice only,** plus Meadow-build intro lines that don't mention coins or honey.
8. **The return:** a last-seen time; the H1 line on the first open after ≥ 1 day; the gardener's saved seed on the
   first open after ≥ 4 h.
9. **Writing:** about 40 short lines (draft below). This is the real cost, not the code.

## What stays hidden or out
- **Still hidden (D185):** gifts, honey, research, the Awake switch.
- **Settled to wait (D186):** a currency (C2 waits on its trigger).
- **Out of this slice:**
  - per-kind signature verbs, treats, errands, chat that remembers, marks, mentoring (E1), the family book;
  - folk forms, leaves and shape dials, more personalities than three;
  - elders moving on, neighbours;
  - the final tutorial (KC's "too many choices" note stays logged for it; the staged opening is a test of the idea,
    not the tutorial).
- **Unchanged:** the ladder, the 15 m hold, nursery spots (2, then after 3 and 10 pairings), the tray, colour and
  pattern rules.

## Thin build scope (one build for Devin; Meadow builds only)
**In, in order (cut from the bottom if it runs long):**
1. A fresh save with the elders marked as the gardener's; the lineage line skips elders.
2. The pick of three seeds; plant the pick in the one open bed.
3. Raising stages with the tap-to-grow step and a line per step; flower = can pair. First friend fast, later friends
   slower `[PLACEHOLDER: 3 m / 10 m]`.
4. "One of yours" in the partner picker; the gardener's first-pollination line.
5. Spicy (voice only) and the Meadow-build lines below.
6. Last-seen time and the H1 return line.
7. The staged opening (shop and builder after the first pairing's seed is planted).
8. *(Cut first)* The gardener's saved seeds on returns.

**Checks:**
- A fresh save shows one choice (three seeds).
- The first friend is named by ~30 s and flowers at ~3 m.
- The first seed from a pairing opens before 5 m.
- No pairing without one of yours.
- A friend never pairs before flower.
- After a faked 1-day gap, exactly one return line shows, and it never repeats twice in a row.
- After a faked 3-day gap, everything is as it was (F6).
- `npm test` and `npm run e2e` are green.
- The old POC save: a fresh save is fine (test bed), with a build note.

**Size:** medium. Items 1–4 are mostly flags on built systems. Items 5–6 are writing plus one timestamp. Say so if
item 3 isn't cheap: it's the heart of the slice, so cut 7 and 8 before it.

**What would tell us it's wrong:**
- KC skips the growing taps.
- KC stops naming children (looks swallowed friendship anyway).
- The elders feel like the real friends.
- The first five minutes still feel crowded.
- The huff reads as a scolding.

---

## Draft lines `[PLACEHOLDER: all; names last; Desmond's first pass]`
Lines are written without quote marks; `{name}` is the friend's name and `{elder}` is an elder's name.

**The gardener**
- Pick: These old things are mine. This one's going to be yours. Which seed?
- First flower: Your {name}'s flowered, and the bee's buzzing about. Who should it visit?
- Shop opens: You'll want more room for little ones. Here's another bed.
- Saved seed: I kept this one for you. Didn't seem right to give it away.

**Elders, about your sprout (any personality)**
- Small, isn't it. We were all small.
- Did you see? It looked at me.
- The gardener talks to it more than to us. Rightly.

**Growth steps**

| | generous | eager | spicy |
|---|---|---|---|
| Sprout (named) | {name}. I like that. Thank you. | {name}! That's me! | {name}? Fine. It's growing on me. |
| Intro (Meadow) | I'll share anything. Mostly the sun. | I want to be big already! | I'm the interesting one. You'll see. |
| Leaves | Look, leaves. Two of them. | LEAVES! Did you see that? | About time. |
| Flower | Oh. I'm a flower now. | I flowered! Who's next? | Took me long enough. Worth it, though. |
| Paired | A bee! It tickles. | A bee! Wait and see! | Careful, bee. Those are my good petals. |
| Hatched | Look what we made. Be gentle with them. | It opened! Look, look! | Obviously they take after me. |

**Return lines (H1), first open after ≥ 1 day; one friend, one line**
- **Spicy:**
  - HOW RUDE. A whole day! ...Come here, look what the bee did.
  - Oh, *now* you're back. Fine. I saved you the sunny spot.
  - I was about to send a search party. Of one bee. Hello!
- **Eager:** You're back! You're back! So much happened!
- **Generous:** There you are. We kept your place warm.

💰 None in this slice.

## Discussion
**KC (2026-12-11), on round 1, verbatim:**
> 1. O3. O1 feels too much like Pokémon. Is that a bad thing? Problem with o3 is you're starting with a hybrid so that might not work. Honestly o1 or 3 can work I just want it to feel special. Problem with o2 is it's too slow. Meadow should unlock in s1 I think, maybe s2 at the latest. Can be right away or after 5-10 of active play but negotiable. Meadow is basically turning into the core loop I think at least for the initial playtest. Not a hard requirement but my leaning
> 2. Might need to experiment and feel it out. But leaning r2. R3 too long.
> 3. Probably not p1. Need choice here to jump start the emotional investment
> 4. Unsure right now. Go with desire recommendation. We'll pull Simon in soon but not yet
> 5. I'd like to keep some of it but can delay full design work somewhat. Ideally there are actions to do with your friends in some way outside of breeding. Undecided if the breeding is the game or just a piece of a larger game and it just starts with breeding. We can shrink the slice but not close the door on anything yet

**Desmond (2026-12-11):** answered in [Round 2](#round-2-2026-12-11-after-kcs-answers): O3 fixed with Pip as a late
bloomer (three pumpkin pairs, no hybrid first friend, #94 left open); S1–S3 for "special" (S2 recommended); the Meadow
at 0:00; R2 as a placeholder; P2 met by the first pairing and again at your friend's first pollination; three tiny
non-breeding actions (N1 recommended, optional) and a list of what the build must not close.

**KC (2026-12-11), on round 2, verbatim:**
> I'm thinking the initial choice with all pumpkins are just three colors and no patterns yet. Can be a fun unlock moment to learn about patterns later. Seems like we need to give the player primary colors somewhat early so they can then iterate as they choose and aren't locked. I want to find a fun way to do that. Also, I'm thinking the initial choice is a red beet, yellow squash, blue...something? I'd still like o3 but I want to consider all that too.
>
> I think breeding is the first piece to a larger one but unsure what that larger one is.
>
> 1. Recommendation
> 2. Sure. Is this just theme or mechanics too? Maybe later we build a social bar or happiness for the plants. A slimmed down version of The Sims for each plant having a few needs/bars. Table that for now just brainstorming
> 3. Yesallow pair with parent. That happens in real life right? Is it weird in nature for plants to do that like it is for animals?

**Desmond (2026-12-11):** answered in [Round 3](#round-3-2026-12-11-after-kcs-round-2-answers): K1 (the seed-carrier's
kind) for three kinds with O3; PU3 (your family's first sport) for patterns, after finding that today's ring makes
plain × plain spotted; PC2 (each elder's own selfed seed) on top of PC1 for primaries; blue corn suggested; #95 noted.

**KC (2026-12-11), on round 3, verbatim:**
> 1. I think we just go for k4. I'm concerned that if we cross the elders initially but not a hybrid and then later when the player does it it'll be a disconnect. If desire thinks that's acceptable confusion then k1. But I don't think we should blend the colors here. The point is to give a primary color initially. Is my concern about primary colors not shared? If we go k4, I think we save pumpkins for later exciting unlock. Fine for placeholder.
> 2. Corn but may be irrelevant as above details
> 3. Leaning pu2 or 3. Could be a set time and something like "there's a mutation you got spots!" Or "you got spots! There must be something else pollinating nearby..." as a foreshadowing to neighbors and/or next cropnunlocks or something.
> 4. Pc2 removes the choice from your first one. If you get all 3 quickly, then why give a choice at all? Maybe that's okay. Tutorial is more linear. But I liked the choice as it sparks the emotional investment. Maybe pc4. Unsure on this one tbh

**Desmond (2026-12-11):** answered in [Round 4](#round-4-2026-12-11-after-kcs-round-3-answers): K4 (KC's disconnect
worry wins), corn as the placeholder kind; the primary concern is shared, so O3 bends to F2 (an elder's own seed first,
the first cross at minute 3); G1 (the other primaries one per return); patterns at a set beat (T2, the 4th pairing)
with KC's line, and plain × plain stays plain always.

## Decision
Pending.
