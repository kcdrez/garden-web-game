# Pollination rules, batch A: one partner, cancelling, opening the seed (Desireé)

**Date:** 2026-12-11 · **Asked by:** Paige (batch A, small; PM calls unless I disagree) · **Brief:**
[first-friend slice](../briefs/2026-12-11-first-friend-slice.md) · **Triage:**
[quick check, K7 / K12 / K14](../playtests/2026-12-11-first-friend-quick-check.md) · **KC's notes, verbatim:**
[playtest log, "First-friend slice play"](../playtest-2026-12-10.md) · **Bug:** [#203](../bugs.md) · **Code read:**
`src/game/pairing.ts`, `nursery.ts`, `pairingLadder.ts`, `elderSeeds.ts`, `src/ui/pairing/`

## The questions
- **A1 (K12, #203):** can a plant pollinate with more than one partner at once? KC: "Decide for desire ... Answer
  will define bug fix."
- **A2 (K7):** a pollination can be cancelled while the bee is out (Paige's lean: an oversight, nothing lost). What
  happens to that spot's place on the ladder, and to the partners?
- **A3 (K14):** KC: "Maybe when a seed is done pollinating user needs to click it. It's an extra 'needless' click, but
  may add to the 'opening a present, find a friend waiting inside' emotional pull."

## Goals (all three)
- **Visible state, no surprises in the rules:** who is busy, and what a cancel costs (nothing), read at a glance.
- **No punishment, no hidden costs:** changing your mind never makes the next pairing slower.
- **Keep the choice of *who visits whom* meaningful:** no "solved" partner.
- **Anticipation and delight at the seed:** the reveal is a moment, not a toast you miss.
- **Non-goals:** changing the ladder, the 15 m hold, spot counts (D210 waits on batch B), or the pollinate-mode UX
  (Arthur's, after A1).

## How it works today (built)
- `offersPair` hides 🐝 Pollinate on a plant that's pairing, but `pairPartners` only filters by "awake", so a busy
  plant still shows as a *partner* on another plant's sheet. That's #203: a gap in the partner check, not a rule.
- `placeSeed` rolls the seedling at start, bumps **the spot's own count** (its ladder rung) and **the total pairings**
  (which opens spots 3 and 4 and triggers T2's spots). The closed seed shows only a shell: look and voice are hidden.
- The only way back is the few-second Undo toast, which restores the whole state (both counts included).
- At time-up the seed opens by itself (a hatch toast, a "hatching" moment), the parents are free again, and the
  seedling waits in the spot, `New`, until you tap it and take it.

---

## A1. More than one partner at once?

### A1-1. One at a time, everywhere (as the Looks brief says) — recommended
- **Identity:** a bee with you is *your* afternoon; one visit at a time.
- **How it plays:** a plant with a bee is busy for every purpose. They can't be picked from any sheet, list or
  pollinate mode, as starter or partner, and an elder with a bee can't give a G1 seed until the bee leaves. Busy plants
  stay **visible, not hidden**, in any picker: "with a bee, 0:40 left" (Arthur decides how). The fix for #203 is one
  check: a partner must not be pairing.
- **Feels:** the Meadow reads as a place where things are happening; who's free is a small, visible plan ("Moss is
  free in 40 s, I'll wait for them").
- **Phase:** all. Replayability: who-you-tie-up-when is a light, real choice once you have 3–4 friends.
- **Pros:** matches the Looks brief, D192 and the built intent; smallest fix; keeps partners scarce, so picking one
  means something; the sims (Simon's spots minute) already assume it.
- **Cons:** early on (three elders, one friend) your friend is the bottleneck: they pair, then you wait. That's the
  ladder's job and it's seconds early on.
- **Resembles:** breeding pens in most monster/animal breeders. Difference: no pens, the plants stay in the Meadow and
  the bee visibly flies between them.
- **Size:** small (a bug fix).

### A1-2. Any number at once; spots are the only limit
- **Identity:** a flower can give pollen to many bees.
- **How it plays:** a plant can be in several pairings at once, one per free nursery spot.
- **Feels:** generous and fast; the favourite friend is in every pairing.
- **Pros:** botanically true; fewer "busy" walls.
- **Cons:** "pair your favourite with everyone" becomes the **solved** play; spots land much sooner for busy players
  (the 6:32 already felt early); the busy state stops meaning anything, so a gift's pause is odd. Needs a sim rerun.
- **Size:** small to build, medium to re-tune.

### A1-3. Bold: pollen giver vs seed bearer
- **Identity:** a plant *carries* one seed at a time but can *give* pollen to many.
- **How it plays:** each pairing has a bearer (busy) and a giver (not busy). The seed inherits a little more from the
  bearer [PLACEHOLDER: how much]. The player picks which way round.
- **Feels:** a little more botany, and a real role choice per pairing.
- **Pros:** breaks "both are locked"; gives the parent order a meaning (KC's K17: something for min-maxers).
- **Cons:** a new mechanic for a question that is really a bug fix (KISS); adds a choice before the first one has
  been felt; inheritance already has open questions (K11, batch B). Better raised there, if at all.
- **Size:** medium.

**A1 recommendation: A1-1.** Crisp rule for Arthur and Devin: **a plant is in one pollination at a time; while a bee
is with them they can't be picked by anyone, and every picker shows them as busy (with time left), not hidden.** An
elder's own seed (first choice, G1) counts as their one pollination. A1-3 goes to batch B as a note, not a proposal.

---

## A2. Cancelling a pollination in progress

### A2-1. A cancelled pollination never happened — recommended
- **Identity:** calling the bee back is free.
- **How it plays:** any time before the seed is ready, from the seed's spot or either parent's sheet: "Call the bee
  back" [PLACEHOLDER: words]. It acts at once with Undo (D31/D74), no "are you sure?". Then:
  - **The seed is gone,** unseen (its look and voice were never shown, so there's nothing to fish for by re-rolling).
  - **Both partners are free at once**; their gift clocks resume as if the pairing hadn't paused them.
  - **The spot is empty and its rung goes back one step:** the next pairing there takes the time this one would have.
  - **The total pairings count goes back one:** a cancelled pairing doesn't count toward new spots or T2's spots. The
    brief's "spots can't be missed" rule already covers cancelling the spotted 4th seed: the next one carries them.
  - **A spot that's already open stays open,** even if the count drops back below its threshold (nothing lost, and
    no seed is ever orphaned in a closed spot). Devin may get this by counting when a spot opens, or any other way;
    the rule is what matters.
  - **A G1 offer's seed, cancelled, goes back to waiting** as the elder's offer. **The first choice's seed**, cancelled,
    goes back to the choice (all three elders offer again), as Undo does today.
- **Feels:** safe to experiment, matching the no-punishment promise. A wrong tap on a 15-minute rung costs nothing.
- **Pros:** same result as the Undo the game already has, just available for the whole pairing; no hidden cost; no
  start-and-cancel trick to climb to spots.
- **Cons:** a tiny trick remains: start and cancel at the 3rd pairing keeps spot 3 open a rung early. That's harmless
  (it saves a minute once, in a single-player garden).
- **Size:** small.

### A2-2. Cancel, but the rung and the counts stay where they moved
- **How it plays:** the seed and partners as in A2-1, but the spot keeps its higher rung and the total count stays.
- **Pros:** the least bookkeeping (just clear the spot).
- **Cons:** a **hidden cost**: the next pairing in that spot is slower because you changed your mind. That's punishment
  in disguise. And start/cancel/start/cancel climbs to new spots and to T2's spots in seconds. **Not recommended.**
- **Size:** small.

### A2-3. Bold: no cancel; the bee can be *redirected* instead
- **Identity:** you don't undo a visit, you change who it's with.
- **How it plays:** while the bee is out, tap a free plant to send the bee to them instead; the timer keeps its
  progress, the new pair's seed is rolled, the replaced partner is freed.
- **Feels:** playful, keeps the bee busy.
- **Pros:** no time "wasted"; fits a pollinate mode.
- **Cons:** it doesn't cover "I just want my friend back"; keeping progress invites starting a long rung with anyone
  and swapping in the real partner later, a trick that turns the ladder into a puzzle. A new mechanic where a free
  cancel does the job (KISS).
- **Size:** medium.

**A2 recommendation: A2-1.** It's the existing Undo made available for the whole visit, and "nothing lost" includes
the ladder.

---

## A3. Tap to open the seed (the present)

The key point: **today there is already a tap** (tap the opened seedling, then Take). KC's present doesn't need an
extra tap if **opening replaces the first of those taps**. So the real question is when the reveal happens: by itself
(often while you're elsewhere), or in front of you.

### A3-1. Keep auto-open (as built)
- **How it plays:** the seed opens at time-up with a toast; the seedling waits, `New`.
- **Pros:** nothing to build.
- **Cons:** the reveal often happens offscreen (the spots line landed only "when you're on the Meadow"); on a return
  the surprise is already spoiled into a list of seedlings. The delight is spent without you.
- **Size:** none.

### A3-2. The seed waits, wrapped, until you open it — recommended
- **Identity:** a ready seed is a present with your name on it.
- **How it plays:**
  - At time-up the bee leaves and **the parents are free** (as now: the tap is never a gate on your plants). The seed
    stays closed in its spot, now **ready**: it wiggles and shows the parents' two colours, not the child's
    [Arthur's call on how]. No hatch toast; a soft "ready to open" instead [PM's call].
  - **One tap opens it, right there:** the shell splits, the seedling's look appears, "Takes after Bramble" and, for a
    cross, the parents' greeting lines (S3), then **Take** in the same card. Same tap count as today: open replaces
    "tap the seedling".
  - **T2's spots line plays on the open,** so the biggest surprise in the slice always lands in front of you.
  - Unopened seeds **never spoil and never nag**: they wait for hours or days, no badge count that grows, no push
    notification (a push "crops ready" for seeds is a later PM call and stays gentle).
  - The spot is busy until the seedling is taken, as now (no new blocking).
- **Returns:** coming back to two or three wrapped seeds is the anticipation KC's goals ask for ("something was
  waiting, never something lost"). **Order on a return:** the huff (H1, a friend's line) first, then the gardener's G1
  offer, then the presents wait quietly in their spots for you to open in any order. The huff has no state and never
  mentions the seeds. A G1 offer, taken, becomes a seed in a spot and then a present like any other.
- **Feels:** "what's inside?"; then "oh, it's purple, I knew it", or the spots surprise. Pride in a plan that worked.
- **Phase:** all; strongest for check-in players (a little pile of presents on return) and it fits either answer to
  the idle-or-active fork (batch C).
- **Pros:** zero extra taps; moves every reveal on-screen; it also helps quick-check friction 3 (the spots line no
  longer holds the gardener's bubble while you're away, since it doesn't fire until you open).
- **Cons / risk:** **a reveal ritual can drift toward a loot-box feel.** Keep it soft and short: no rarity flashes, no
  suspense spin, no "rare!" sounds, nothing paid near it. It's a gift opening, not a pull. Also, a player who doesn't
  notice "ready" leaves a spot busy; the wiggle has to read.
- **Resembles:** opening presents in Animal Crossing (balloon gifts), and every egg-hatch reveal. Difference: you made
  this one; the seed is the child of two friends you chose, and its parents react.
- **Size:** small (the closed shell, "new until seen" and the card exist; it's mostly moving the open from settle to a
  tap, plus Arthur's ready look).

### A3-3. Bold: presents you can save
- **Identity:** pick up a wrapped seed and keep it in a basket to open later.
- **How it plays:** a ready seed can be lifted out of its spot, still wrapped (freeing the spot); open your basket
  whenever, alone or several at once.
- **Pros:** "open them all together" is a lovely ritual; never blocks a spot.
- **Cons:** a new container (a basket, its size) for a problem we don't have yet; hoarding unopened presents also
  leans toward the loot-box feel. Revisit if wrapped seeds blocking spots shows up in play.
- **Size:** medium.

**A3 recommendation: A3-2.** KC's instinct is right, and it costs no tap if opening replaces "tap the seedling".

---

## Recommendation (summary)
- **A1:** one at a time (A1-1). Fix #203 with one partner check; busy plants show as busy, not hidden.
- **A2:** a cancelled pollination never happened (A2-1): seed gone unseen, partners free, the spot's rung and the total
  count back one step, open spots stay open, G1 offers and the first choice return.
- **A3:** wrapped seeds (A3-2): the seed waits closed until you tap; that tap is the reveal and replaces today's tap.

**Forks for KC:** none, I think. A1-1 and A2-1 follow written rules (the Looks brief, no punishment, Undo). A3-2 is
KC's own idea, built without an extra tap. The one item KC might want to feel for himself is A3's "no hatch toast":
if a quiet "ready" proves too quiet in play, bring a gentle toast back.

**Pushback on the question:** none on A1–A3. One note for batch B: A1-3 (bearer vs giver) is a possible answer to K17's
"something for min-maxers"; I'll weigh it there against simpler options rather than here.

## Discussion
_(KC's and Paige's pushback, and my replies)_

## Decision
**2026-12-11, Paige (PM decisions, KC can override):** all three as recommended. **A1-1 → D212** (one pollination at
a time; busy shown, not hidden), **A2-1 → D213** (a cancel never happened), **A3-2 → D214** (wrapped seeds, the open
replaces today's first tap). On A3's open point: no hatch reveal toast, a short "A seed is ready to open" note instead;
a gentle toast comes back if KC finds "ready" too quiet. Built in Devin's next batch, not waiting on Arthur's
pollinate-mode note; Arthur's busy look and ready look come later (art is temporary). A1-3 goes to batch B as a note.
See [open-questions.md](../open-questions.md).
