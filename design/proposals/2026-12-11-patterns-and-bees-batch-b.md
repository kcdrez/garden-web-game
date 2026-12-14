# Patterns and bees, batch B: passing patterns on, the next patterns, the spots surprise, a bee count (Desireé)

**Date:** 2026-12-11 · **Revised:** 2026-12-11, round 2, after KC's second play (K27, K29–K31) · **Asked by:** Paige
(batch B, a fork for KC) · **Brief:** [first-friend slice](../briefs/2026-12-11-first-friend-slice.md) (no separate
brief for batch B; Paige's routing in [open questions](../open-questions.md) "Pick up here", #94, #98, #100, D210) ·
**Triage:** [quick check, K8 / K11 / K15 / K18, and round 2's K27 / K29–K32](../playtests/2026-12-11-first-friend-quick-check.md)
· **KC's notes, verbatim:** [playtest log](../playtest-2026-12-10.md), "First-friend slice play", "More notes, same
day" and "First-friend slice play, round 2" · **Sim:** [Simon's spots minute](../sim/2026-12-11-spots-minute.md) ·
**Batch A:** [D212–D214](2026-12-11-pollination-batch-a.md) · **UX:** [Arthur's pollinate mode](../ui/2026-12-11-pollinate-mode.md)
· **Code read:** `src/game/patterns.ts` (`inheritPattern`), `sport.ts`, `hatch.ts`, `nursery.ts`, `pairingLadder.ts`,
`MEADOW_START` and `FIRST_FRIEND` in `content.ts`

**What changed in round 2:** B1 adds KC's dominant/recessive idea, scored against "no player math" (B1-3, visible
carriers; B1-4, Punnett odds, not recommended); layered patterns are set aside. B2-1 now sets honest expectations
before the bee flies. **T2 is revised** so the spots surprise never overrides a planned colour (new section). A new
section covers where pollinate mode meets B1-2. KC's picks are now B1 and T2; B2 moves to Paige.

## The questions
- **B1 (K11, K29, K30, #94):** how do patterns pass on? KC: "Hybrids lose spots? Sad, I was looking forward to the
  combo." Round 2: "Feels kinda bad when I want to keep spots. Seems random which one it takes... you could roll 10x
  and still never get what you intended. Maybe we need to do the pungent squares and have dominant/recessive traits so
  players can control it but its still a puzzle."
- **B2 (K8, K15, K31):** how do more patterns arrive after spots, with honest expectations? KC loved "what happens if
  I do two dots together?... oh stripes! Neat!", but warns: "I bet dot colors mix too!... oh they don't? Darn I wanted
  purple corn with pink spots, not stripes". Primaries are never locked (D198).
- **T2 (K27, D207):** "Surprise spots on a 5th one may not be great. If a player was intending to make a solid color
  and instead got spots, might be a feel bad rather than an exciting moment."
- **B3 (D210 held):** T2's count, 4 or 5.
- **B4 (K18, #100):** a bee count instead of nursery spots. D212 (one pollination per plant) holds.
- **Pollinate mode × B1-2:** which plant carries the seed when you pick on the Meadow.

## What happens today (built)
- Every plant is corn, so KC's "hybrid" is a **cross of two colours** (a plum from red × blue). #94's cross-kind
  hybrids only return with a second kind.
- `inheritPattern`: plain × plain → plain (D209); the same pattern on both → the next on the ring (spots → stripes →
  rings → patches → dipped → plain), in the two pattern colours mixed; **anything else → one parent's pattern, 50/50.**
  That coin is what KC felt twice.
- The ring already is a path to more patterns, but **nothing on screen says so**.
- **Every spot in the game is one colour:** T2's outside colour. So stripes from spots × spots are that colour mixed
  with itself, plus a few degrees of jitter (K32: if they looked random, Devin checks). And **"purple corn with pink
  spots" is not reachable today:** a pattern's colour only changes when the ring steps. That's a real gap, noted
  under B2.
- Why "nothing else gets spots": only the one spotted friend can pass spots on, after a 10-minute flower.

## Goals
1. **The combo, on purpose:** a patterned friend can give their pattern to a child of a new colour, when the player
   wants that.
2. **Control without maths (K29, K30):** the player can always get what they intend, and **sees the seed's pattern
   before the bee flies.** No odds, no tables, no Punnett grid (KC's standing rule).
3. **Still a puzzle (K30):** getting a look you want can take a plan over a generation or two.
4. **What you're shown is what you get; surprises only add (K27, K31):** a surprise never replaces a planned outcome,
   and where the result is unknown the game says so honestly.
5. **A next thing after spots:** more patterns from play, found by a hint, not a recipe list. Chasing spots leads
   somewhere (K15). Plain and the primaries stay available.
6. **KISS:** the smallest change to the built rules; numbers first where it's a numbers question (B3).
7. **Cozy, garden-native, our own.** Nothing that works like a pull.

**Targets** `[PLACEHOLDER: for Simon's next run]`: the first combo (a new colour wearing spots) opens by ~20
play-minutes for a busy player and in session 2 for a returner; stripes are bred within the first day by a typical
player, without the recipe being given outright; zero pairings where the opened seed's pattern differs from what the
picker showed.

**Non-goals:** a second kind (#94's other half), neighbours, G3 colour memory (D206), the Meadow redesign and art,
batch C (direction, personalities, K16/K17), elders leaving and near-duplicates (#101, #102), any currency.

---

## B1. How patterns pass on

### B1-1. Numbers only: a pattern beats plain
- **Identity:** spots win over plain, every time.
- **How it plays:** the 50/50 becomes 100% for patterned × plain; the child wears the pattern (its own colour) on the
  blended body. Two different patterns stay 50/50; the same pattern steps the ring.
- **Feels:** "Poppy's spots on a purple body, every time."
- **Phase:** early to mid. Replayability: low; every child of a spotted friend is spotted.
- **Pros:** one number; the combo at once; simplest to read.
- **Cons:** spots spread by themselves (you can't make a plain purple from a spotted parent): control becomes a
  passive effect. Two different patterns are still a coin, so K29 comes back with stripes. No puzzle.
- **Resembles:** dominant genes in most creature breeders. No real difference.
- **Size:** small.

### B1-2. The seed takes the pattern of the plant it grows on — recommended
- **Identity:** the friend you start from carries the seed, and the seed wears their pattern (seed parent and pollen
  parent, as in real plants).
- **How it plays:**
  - The plant you start from is the **seed bearer**; the partner gives pollen. Same taps as today.
  - **Body colour blends as now; the pattern (and its colour) is the bearer's.**
  - **Same pattern on both → something new** (the ring), whoever bears. **Plain × plain → plain** (D209).
  - **The picker shows the result before the bee flies:** "Spots, from Poppy", "Plain", or for a same-pattern pair
    "Something new, not spots" (B2-1) `[PLACEHOLDER: words; Arthur's look]`. Never odds.
  - Combo: start from the spotted friend. Plain purple: start from the plain one.
  - D212 holds: both are busy for the visit.
- **Feels:** "I'll have Poppy carry it, so it gets her spots and Moss's blue." A plan that works.
- **Phase:** all. Replayability: every pairing has a direction; the puzzle is walking a colour toward a goal while
  holding a pattern, generation by generation.
- **Pros:** no chance in patterns at all; nothing to calculate (goal 2); keeps plain lines; one rule replaces the coin;
  it's also the tie-break B1-3 needs, so B1-3 can be added on top later without undoing anything.
- **Cons:** the puzzle is light (goal 3 only partly met): a pattern is one choice away. Order matters, so the picker
  must show it, or it's a hidden rule.
- **Resembles:** Pokémon's "the egg takes the mother's species". Difference: any friend can carry, chosen per pairing,
  and it sets only the pattern; colour mixes from both.
- **Size:** small.

### B1-3. KC's dominant/recessive, made visible: carriers — the puzzle option
- **Identity:** a pattern can go quiet for a generation and come back; you can see who carries it.
- **How it plays:** four rules, and **the picker always shows the result**, so nobody has to work them out:
  - **A pattern meets plain: it goes quiet.** The child is plain-bodied but **carries** it, shown on them as a small,
    visible mark ("carries spots") `[PLACEHOLDER: Arthur's look]`. Never hidden.
  - **A pattern meets itself again (shown or carried): it shows.** Spotted × a spots-carrier → spotted; two carriers →
    spotted ("it skipped a generation!").
  - **Two shown the same → something new** (the ring, as built).
  - **Two different patterns:** the bearer's shows, the other's is carried (B1-2's rule as the tie-break).
  - Plain × plain with no carriers → plain (D209 holds for true plains).
- **Feels:** "Plum carries Poppy's spots. Pair her back with Poppy... spots on purple!" And the delight of two
  plain-looking friends making a spotted one, which you saw coming.
- **Phase:** early to end. Replayability: real multi-generation planning, a puzzle with no dice.
- **Scored against "no player maths":** it passes **only because the picker shows the outcome and the carrier mark is
  visible**. The player learns the rules by seeing them, never needs a grid. Shown as a Punnett square or with odds, it
  fails (that's B1-4).
- **Pros:** answers K30's "control, but still a puzzle" most fully; the combo is a two-step plan, which is more pride
  than one tap; "skips a generation" is a story players tell.
- **Cons:** a second trait state on every friend, and four rules to learn instead of one; amends D209's "plain ×
  plain stays plain" to "true plains"; the combo KC wanted now takes two pairings, not one; another mark on busy
  bodies (Arthur). Medium, while the slice is still finding its fun.
- **Resembles:** Mendelian carriers in many breeders (and real genetics). Difference: no odds anywhere; the carrier
  shows; the result is known before the bee flies.
- **Size:** medium.

### B1-4. Punnett squares with odds (KC's idea, as stated) — not recommended
- **How it plays:** each friend holds two hidden-or-shown copies; the picker shows a 2×2 grid with 25/50/75% chances.
- **Pros:** real genetics; a known puzzle.
- **Cons:** a lookup table and percentages (KC's "no player math"); still a roll, so "roll 10x and never get it"
  stays true at 25%. It fails goals 2 and 4. Recorded so the idea isn't lost.
- **Size:** medium.

*Set aside from round 1: B1-3 "patterns layer" (passive, heavy art; it doesn't answer control).*

**B1 recommendation: B1-2 now.** It gives KC control with no dice and no maths, and it's the smallest change. **B1-3
is the stronger answer to "still a puzzle"**, and it builds on B1-2 (its tie-break is B1-2), so the path is: feel
B1-2, then add carriers if patterns feel too easy. If KC wants the puzzle from the start, B1-3 is a good pick; I'd only
ask that it never shows a grid or odds.

---

## B2. How more patterns arrive, with honest expectations (Paige can call)

### B2-1. The ring, made visible and honest — recommended
- **Identity:** two friends with the same pattern make something new, and the game tells you it won't be the same.
- **How it plays:**
  - The ring as built: spots × spots → stripes, and on.
  - **Honest before the bee flies (K31):** the picker shows a same-pattern pair as **"Something new, not spots"**
    `[PLACEHOLDER: words]`. You know you won't get pink-dotted spots; you don't know what you *will* get. The surprise
    is kept, the wrong expectation isn't formed.
  - **The first time** you have two flowering friends with the same pattern, the gardener says one line
    `[PLACEHOLDER: "Two spotted ones... when spots meet, they never stay spots. I wonder what they'd make."]`.
  - Each new pattern's first seed gets a gardener line on opening.
  - A backcross counts: your spotted friend × their spotted child.
- **Feels:** "It won't stay spots... what, then?" then "stripes!" The KC moment, without the "darn".
- **Pros:** built; only words and the picker label are new; K15's chase leads somewhere.
- **Cons:** it may run out within hours (rough path with B1-2: stripes ~30 min); Simon's run decides. Spot colours
  are still one colour (below).
- **Size:** small.

**The pattern-colour gap (KC's "purple corn with pink spots"):** today a pattern's colour never changes except when
the ring steps, and every spot starts as T2's one outside colour. So pink spots aren't reachable by any rule. Two
honest paths, neither needed for the slice: (a) a second source of pattern colours (neighbours later, or B2-3's
dusted bees, each in its own colour); (b) a later rule where two *different* spot colours mix instead of stepping
(the first spots × spots, all one colour, would still give KC's stripes). I'd wait for play on B1-2 + B2-1 before
choosing; it's flagged so nobody promises pink spots in a line.

### B2-2. The ring, plus a safety net
- B2-1, plus each later pattern arrives by itself at a set pairing if the family lacks it. Passive; gives away
  discovery. Only if players never breed for stripes. Small.

### B2-3. Bold: the bees bring the patterns (needs B4)
- Each new bee arrives from outside **dusted with a pattern (and its colour) your family doesn't have**; its first
  visit puts it on the seed, as an addition the picker shows ("+ the new bee's stripes"). The ring still works for
  breeders; the bee brings the next missing one, never a dud. Cancelling puts the dust back (D213).
- **Pros:** makes KC's "something else pollinating nearby" literal; paces pattern arrivals; is the natural source of
  new pattern colours (the gap above); "which pair gets the dusted bee's first visit?" is an unsolved choice.
- **Cons:** a new mechanic and a second pattern source; not needed if the ring is enough. Medium.
- **Resembles:** Minecraft's or Stardew's bees, loosely. Difference: the bee carries a *look* into a family.
- 💰 A visiting dusted bee is on the [monetization list](../monetization-ideas.md).

**B2 recommendation: B2-1 now; B2-3 is the next layer** if the ring runs out or pattern colours need a source.
Paige can call B2-1 (it's honesty and words on a built rule).

---

## T2. The spots surprise that never overrides a plan (KC pick)

Today the 4th pairing's seed comes out spotted whatever the player planned (D207). With B1-2 or B1-3 the picker
*promises* a pattern, so a T2 that overrides it would break goal 4 every time. Options:

### T2-a. A stowaway: the present holds two — recommended
- **Identity:** the 4th pairing's seed opens with your planned child, exactly as shown, **and a second little seed
  tucked beside it, spotted.**
- **How it plays:** the wrapped seed (D214) opens as usual: the child you planned, as the picker showed. Then a second
  seedling peeks out: **the same parents' colour, wearing spots** in the outside colour, with KC's line: "You got
  spots! There must be something else pollinating nearby…" Both wait in the nursery; take one, both, or plant the
  stowaway later `[PLACEHOLDER: whether a stowaway can be passed on, with #102]`. The "can't be missed" rule stays: if
  the stowaway is never taken, the next present carries one.
- **Feels:** nothing taken away, something added: a present with a bonus inside. And the combo is shown at once: the
  very colour you planned, *with* spots.
- **Pros:** goal 4 fully met; makes the combo visible on its first appearance (KC's K11 wish); the outside line still
  points past the garden; reuses the sport code (`withSport` applied to a copy).
- **Cons:** one more friend in a Meadow that's already crowding (K28, #102); a "twin" is a new kind of moment (one
  rule: only the spots moment does it, so it never becomes an expected bonus or a pull).
- **Resembles:** double-yolk eggs, twins in breeding games. Difference: it's a one-time story beat, not a chance.
- **Size:** small.

### T2-b. Spots arrive on a seed nobody planned
- **How it plays:** after the 4th pairing, the gardener brings a seed "found by the fence", spotted, a primary or a
  blend `[PLACEHOLDER]`. Your pairings are never touched.
- **Pros:** no plan touched; nothing doubled. **Cons:** a new gift source; the spots belong to a stranger, not your
  family, so the combo is one generation away; feels given, not grown.
- **Size:** small.

### T2-c. Keep it, but honest: the picker says so
- From the 4th pairing on, until spots appear, the picker shows "might bring a surprise" on every pair.
- **Cons:** a "might" is a chance shown as a warning; the player can't plan around it; it fails goal 4. Not
  recommended.

**T2 recommendation: T2-a, the stowaway.** It turns KC's feel-bad into the combo he wanted, with nothing lost.

---

## B3. T2's count, 4 or 5 (Paige can call; D210)
- **Keep 4 — recommended.** With T2-a nothing is overridden, so an early surprise costs nothing. The first combo
  lands ~10 min after (the spotted stowaway's flower), ~17–20 busy. Count 5 pushes it to ~24, and the one-at-a-time
  player past an hour.
- **Numbers to test first (KISS), with Simon:** the metric becomes **"the first spotted friend can pair"** and
  **"stripes open"**: count 4 vs 5 × the later flower 10 vs 5 min `[PLACEHOLDER]`. If the first combo is slow, the
  flower time is the lever. This folds into K22's timing pass.
- Under B2-3, the count becomes "which pairing brings the 3rd bee".

---

## B4. A bee count instead of nursery spots (#100; Paige can call)

### B4-1. Bees, mechanically the same — recommended
- Start with **2 bees**; a 3rd arrives after the 3rd pairing, a 4th after the 10th (the spot numbers, `[PLACEHOLDER]`),
  by themselves, with a line. No coins, no hive, no building.
- **Each bee climbs its own ladder** (10 s ... 15 min), so Simon's numbers stay valid; a new bee is quick.
- D212: one bee per plant. The bee is out from start to time-up (D214 already says it leaves then).
- **A wrapped seed waits in the nursery,** now just where seeds lie, with room for all (and for T2-a's stowaway); it
  doesn't hold a bee. Cancelling (D213): the bee comes home, its rung goes back one.
- **The one difference:** a ready seed no longer blocks the next pollination (follows from D214; only returners
  notice).
- **Resembles:** breeding pens and caves. Difference: the limit is a creature you watch, and it's never bought (the
  💰 extra bee is listed, not designed in).
- **Size:** small to medium.

### B4-2. Bees share one ladder
- One rule ("visits get longer as the Meadow grows"), but a pace change and a sim rerun. KC asked for "mechanically
  the same". Small.

**B4 recommendation: B4-1.**

---

## Pollinate mode meets B1-2 (for Arthur and Paige)
Arthur recommends option 2 (KC's mode with a docked partner tray). B1-2 fits it with no extra taps:
- **The plant you tap first carries the seed.** The ring on the starter means "carries the seed" `[PLACEHOLDER:
  words]`, not only "picking".
- **Each chip in the tray shows the result:** body colour swatch + pattern ("Plum, spots"; "Something new, not
  spots"). Tiles on the Meadow keep only their busy/resting pill, as Arthur has it.
- **A swap in the tray header** ("Poppy carries ⇄") flips who carries the seed in one tap, so wanting the other
  order never means cancel and start again. The chips' results update. Still 3 taps for the common case.
- **Arthur's option 4 (start from a nursery spot, two seats):** under B4-1 spots aren't the limit, so its door would
  become "tap a free bee". The first seat filled carries the seed, with the same swap.
- **If KC picks B1-3,** the chips also show "carries spots" where a child would; order matters only when two
  different patterns meet, so the swap is used less.

---

## Scored against the goals
| | 1 Combo | 2 Control, no maths | 3 Puzzle | 4 Shown = got | 5 Next thing | 6 KISS | 7 Own |
|---|---|---|---|---|---|---|---|
| B1-1 pattern beats plain | ✓ | ~ passive; coin for 2 patterns | ✗ | ~ | — | ✓✓ | ✗ |
| **B1-2 bearer's pattern** | ✓ | ✓ | ~ light | ✓ | — | ✓ | ~ |
| B1-3 visible carriers | ✓ (two steps) | ✓ (picker shows it) | ✓✓ | ✓ | — | ✗ medium | ~ |
| B1-4 Punnett odds | ~ | ✗ table + odds | ✓ | ✗ | — | ✗ | ✗ |
| **B2-1 ring, honest** | — | ✓ | ✓ | ✓ "not spots" | ✓ | ✓✓ | ~ |
| B2-3 bees bring patterns | — | ✓ | ✓ | ✓ | ✓✓ | ✗ new | ✓✓ |
| **T2-a stowaway** | ✓✓ | ✓ | — | ✓✓ | ✓ | ✓ | ✓ |
| T2-b a found seed | ~ | ✓ | — | ✓ | ✓ | ✓ | ~ |
| T2-c "might" warning | — | ✗ | — | ✗ | ✓ | ✓ | — |

## Who decides
**KC picks (two):**
1. **B1, how patterns pass on:** B1-2 the seed takes the carrier's pattern (recommended now), or B1-3 visible
   carriers (KC's dominant/recessive without the maths; more puzzle, medium). B1-1 and B1-4 are on record.
2. **T2, the spots surprise:** T2-a a spotted stowaway beside your planned child (recommended), or T2-b a found seed.

**Paige can call (KC can override):** B2-1 with the honest "not spots" label (B2-3 parked as the next layer); B3 keep
4, with Simon's run in K22's timing pass; B4-1 bees as a relabel; the pollinate-mode swap (with Arthur); all words
(mine, names last).

## Recommendation
**B1-2 + T2-a + B2-1 + keep 4 + B4-1.** What the picker shows is what you get; the only surprises are additions (the
stowaway) or honestly flagged ("something new, not spots"). KC gets the combo by choice, on the first spots moment
itself. If B1-2 plays too easy, B1-3's carriers stack on top; if the ring runs out or pattern colours need a source,
B2-3's bees stack on B4-1.

## Pushback on the question
- **On K30 (Punnett squares):** I agree with Paige. The goal is right, a puzzle you control; the grid and odds are
  not. B1-3 is that goal without the grid.
- **K15 isn't a problem to design away;** a chase that dead-ends would be. B2-1's honest label and hint handle it.
- **Pink spots:** no rule today makes them. That's fine for the slice, but no line, hint or preview should promise
  pattern colours mix until we pick a source.
- **#94, later:** with a second kind, "the seed is the bearer's kind" is exactly Pokémon's rule. Look for our own then.

## Discussion
_(KC's and Paige's pushback, and my replies)_

- **2026-12-11, round 2 (KC's play, triaged by Paige):** K29/K30 (randomness, Punnett) → B1-3 and B1-4 added, B1-2
  kept as recommended; K31 (expectations) → B2-1's "not spots" label and the pattern-colour gap; K27 (spots override a
  solid) → the new T2 section; pollinate mode × B1-2 → new section. Paige's pushback on Punnett squares agreed.

## Decision
**2026-12-11.** KC (verbatim in the [playtest log](../playtest-2026-12-10.md), "Answers to batch B (revised)"):
**T2-a → D216** (KC decision). **B1:** KC wants B1-3 explored as genetics 101 and no throwaway code; Paige: no B1-2
stepping stone, Desireé scopes B1-3 (a two-copy model; deterministic carriers vs true odds vs "the pod is the Punnett
square"), then KC picks (**D218**, PM decision on KC's direction). Paige's calls (**D220**, KC can override): B2-1 with
the honest label, B3 keep 4, B4-1 bees, pollinate mode option 2 built with the UI/UX pass. Two seeds per pairing,
across the game: #105, for Desireé. See [open-questions.md](../open-questions.md).
