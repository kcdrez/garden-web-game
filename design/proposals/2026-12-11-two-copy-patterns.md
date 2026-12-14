# Two copies of every pattern: carriers, odds or the pod (Desmond)

**Date:** 2026-12-11 · **Asked by:** Paige (scope B1-3 after KC's pick, D218; #105 with it) · **Brief:** none of its
own; the [first-friend slice brief](../briefs/2026-12-11-first-friend-slice.md) and Paige's weighing in **D218** stand in
for one · **Source:** [batch B](2026-12-11-patterns-and-bees-batch-b.md) (B1-3, B2-1, T2-a) · **Decisions it builds
on:** D209 (plain × plain stays plain), D212 (one pollination at a time), D214 (wrapped seeds), D216 (T2-a, the
stowaway), D218 (a two-copy model; "no player maths" lifted for this system only), D220 (B2-1, bees) · **Open
questions:** #98, #102 (crowding), #105 (more than one seed per pairing) · **KC's words:** [playtest log](../playtest-2026-12-10.md),
"Answers to batch B (revised)" · **Code read:** `src/game/patterns.ts`, `sport.ts`, `hatch.ts`

## The question
KC: "id like to explore pundent square b1-3 though. good for kids to learn about it, fun for adults who know genetics
101 ... i dont want to create throw away code". Paige (D218): build the lasting part, the model (every friend holds
two copies of the pattern trait), and choose how the player meets it. Also #105: KC on T2-a, "this opens the door of a
pairing can make two seeds. is that a rule we're applying across the game? i think im okay with that."

## Goals
1. **Genetics 101, honestly (KC):** two copies, dominant and recessive, a real Punnett square underneath. What a kid
   learns here is true in a biology class.
2. **Control, no dice (K29):** a player who has set up the right pair always gets what they intended. "Roll 10× and
   never get it" must not happen.
3. **Shown before the bee flies (D218's guard):** the picker shows what the pairing can give; nobody needs arithmetic
   to play.
4. **Still a puzzle (K30):** some looks take a plan across a generation or two.
5. **No crowding (#102):** the Meadow doesn't fill up faster than today.
6. **No throwaway code (KC):** the first build is the part every option keeps.
7. **Cozy and honest:** surprises add, never override (D216); nothing works like a pull.

**Targets** `[PLACEHOLDER: for Simon with the timing pass]`: zero pairings whose result wasn't shown before the bee
flew; the friends raised per hour of play no higher than today; the first carrier → spotted plan done within the first
day by a typical player.

**Non-goals:** the drawn 2×2 grid and any art (the UI/UX pass, D215); colour as a two-copy trait (colour keeps its paint
mix, D182 item 4); personalities (batch C); what happens to friends you don't need (#101, #102); neighbours.

---

## The model every option shares (the lasting part)
- **Every friend holds two copies of the pattern trait,** one from each parent. A copy is a pattern (plain, spots,
  stripes, …) with its colour.
- **What shows** is set by dominance (KC's pick 2 below). Each friend reads as **"shows X"**, and if their copies differ,
  **"carries Y"**. With two copies a friend never carries more than one pattern, so that's the whole label.
- **A pairing's square:** each parent gives one copy; four cells, one per combination. That's the Punnett square, and
  every option below reads from it.
- **The elders and G1's seeds are plain with two plain copies:** they carry nothing. Primaries stay never locked.
- **D209 holds at the copy level:** two friends with no pattern copy at all never make a pattern. (Two plain-looking
  *carriers* can make a spotted child: that's the point, and their "carries spots" mark shows it.)
- **T2-a's stowaway (D216) has two spots copies.**
- **Old Meadow saves:** a spotted friend becomes two spots copies, a plain one two plain copies.

---

## The fork: how the square becomes seeds

### Option A. Deterministic carriers (batch B's B1-3)
- **Identity:** simple rules that feel like genetics: two carriers always make a spotted child.
- **How it plays:** one seed per pairing; a short rule list decides it (a pattern meeting plain goes quiet; meeting
  itself again it shows). The picker shows the one result.
- **Feels:** clear and in control.
- **Pros:** one seed, no crowding; no dice; easy to read.
- **Cons:** **it isn't genetics 101.** Two carriers in a real biology class give spotted only 1 in 4; a kid who learns
  "always" learns it wrong, and an adult who knows Mendel sees it's off. It also doesn't use the square, so it is a
  different model, not the lasting one (goal 6).
- **Size:** medium.

### Option B. True Mendel, with odds
- **Identity:** the square, rolled: the seed is one of its four cells at random.
- **How it plays:** the picker shows the chances ("1 in 4 spotted, 2 carriers, 1 plain"); the seed opens as one of
  them.
- **Feels:** real genetics, and real luck: "come on, spots…"
- **Pros:** exactly genetics 101; one seed, no crowding; smallest build on top of the model.
- **Cons:** **it brings back the dice KC disliked** ("you could roll 10x and still never get what you intended"). 1 in
  4 means a run of six misses happens. Opening a present to see if you won the 25% is a pull, which is the loot-box
  edge batch A warned about. Fails goals 2 and 7.
- **Size:** small (on the model).

### Option C. Bold: the pod is the Punnett square — recommended
- **Identity:** a pairing makes a pod of four seeds, one per cell of the square; you see the ratio as seeds and choose
  the one you raise.
- **How it plays:**
  - **Before the bee flies,** the picker shows the pod's contents: "Spotted · carries spots · carries spots · plain"
    `[PLACEHOLDER: words; four seed marks later]`. That's the square, shown as the four seeds it will hold.
  - **When it opens** (D214's present, now a pod): four seeds, all in the pair's blended colour (rolled once, so the
    choice is about pattern, not colour jitter), each with its pattern and any "carries" mark. **Tap the one you want
    to raise.** That tap replaces today's Take: no extra tap.
  - **If all four are the same,** the pod opens straight to that seed (plain × plain always does): no needless choice.
  - **The others drift off on the wind** `[PLACEHOLDER: line; later they could reach neighbours]`. They were never
    anyone yet: no voice, no name (the voice comes at sprout). Nothing a player knew is lost.
  - The voice is rolled for the seed you pick, as now.
- **Feels:** "there it is, 1 spotted, 2 carriers, 1 plain, just like the square", then "I'll take the carrier, I'm
  building toward purple with spots." The ratio is something you hold, not something you calculate.
- **Phase:** all. Replayability: every pod is a small decision about which line you're building; the puzzle is getting
  the cell you want *into* the square (a spotted × true-plain pod may have no spotted seed at all).
- **Pros:** **genetics 101 and no dice at once** (goals 1, 2); teaches the ratio by showing it; same number of friends
  per pairing as today (goal 5); uses the square, so the model is fully kept (goal 6); answers #105 by a visible rule.
  **Our kind is corn:** a real ear of corn is how biology classes count Mendel's ratios (the kernels show 3:1), so the
  pod can become an ear when art comes, which is garden-native and true.
- **Cons:** a choice on every pairing that isn't all-alike (a few seconds; with no plan, a player may not care which).
  "Drift off" needs care so it never reads as loss. More picker text before the drawn grid exists.
- **Resembles:** Mendel's pea pods (real, and fine to borrow); Niche (a genetics survival game with dominant and
  recessive traits). Difference: no survival or culling, no chance at all, and the square is something you open and
  pick from.
- **Size:** medium (the model, the picker line, the pod's open card with a pick).

## Scored against the goals
| | 1 Genetics 101 | 2 No dice | 3 Shown first | 4 Puzzle | 5 Crowding | 6 Lasting | 7 Cozy | Size |
|---|---|---|---|---|---|---|---|---|
| A carriers, deterministic | ✗ | ✓ | ✓ | ✓ | ✓ | ✗ other model | ✓ | M |
| B Mendel, odds | ✓ | ✗ | ✓ as odds | ✓ | ✓ | ✓ | ✗ pull | S |
| **C the pod** | ✓ | ✓ | ✓ as seeds | ✓ | ✓ | ✓ | ✓ | M |

**Recommendation: C.** It's the only option that is true genetics without dice. Fallback B is cheap on the same model,
if KC finds the pick on every pod a chore; A I'd now drop, since it teaches the wrong ratio.

---

## Dominance: which copy shows (KC pick 2)
- **D1. Plain hides patterns (patterns recessive) — recommended.** A spotted friend has two spots copies. Spotted ×
  true plain → a pod of four carriers, all plain-looking; carrier × spotted → two spotted, two carriers; carrier ×
  carrier → 1:2:1. "Spots skip a generation" is the puzzle, and the stowaway (D216) already gives KC the first combo at
  the spots moment.
  - Cost: after the stowaway, the next spotted friend of a new colour is two pairings away (~+20 min busy,
    `[PLACEHOLDER]`; Simon checks it with the timing pass, the later flower time is the lever).
- **D2. Patterns hide plain (patterns dominant).** Spotted × true plain → four spotted seeds (all carry plain). The
  combo is one pairing, as KC first asked (K11); the puzzle starts only when you want plain back or a second pattern.
  Less puzzle, faster joy.
- **Between patterns (either way):** the newer pattern on the ring shows over the older (a friend with stripes and
  spots copies "shows stripes, carries spots") `[PLACEHOLDER: order]`. One fixed order, so there's no table to learn
  beyond "newer shows".

## Patterns beyond spots: "something new" in a two-copy world
Real Mendel never makes a new pattern, so the ring (B2-1, D220) needs one rule on top of the square:
- **A pod whose four seeds would all wear the same pattern (not plain) has one seed that's something new instead:**
  the next pattern on the ring, with two copies of it, in the parents' pattern colours mixed (as built).
- So spotted × spotted → **three spotted seeds and one "something new, not spots"**. KC's "oh, stripes!" stays, and so
  does his "purple corn with pink spots": the spotted seeds are right there. That fixes K31's disappointment by
  giving both, not by warning.
- Plain × plain never steps (D209). Stripes × stripes → three striped and one rings, and on; the last on the ring
  `[PLACEHOLDER: stops, or wraps to plain]`.
- **With option B (odds)** the same rule would make "something new" a 1-in-4 roll; another reason for C.
- **With option A** it's batch B's rule (two shown the same → new), one seed, the spots lost; K31 comes back.
- **Pattern colour, in passing:** a friend with two copies of one pattern in different colours wears them mixed. Today
  every spot is one colour, so nothing changes yet, but it's where pink spots can come from later (batch B's noted gap).

## #105: can a pairing make more than one seed? (Paige can call)
**Yes, as a door, by these rules** (agreeing with Paige):
1. **Only by a visible rule known before the bee flies** (the stowaway at T2; the pod's square). Never a chance of a
   "bonus seed": that's the gambling line.
2. **Seeds are many, friends are chosen:** by default a pairing gives you **one friend to raise**; extra friends come
   only from a named rule (D216's stowaway today). This keeps crowding where it is (#102).
3. **Seeds you don't raise aren't anyone yet** (no voice, no name), so letting them go isn't losing a friend.
4. **The door for later:** a named, visible reason to keep a second seed (for example a personality that "always
   saves one more", batch C's K17) is the kind of thing that may use it. Not designed now.

## Build split (Paige's ask)
1. **The model (lasting, first):** two copies per friend; dominance (KC's pick 2) and "newer shows"; the square; the
   all-alike step; the stowaway as two spots copies; old saves converted. Unit tests: 1:2:1 carrier × carrier; spotted
   × plain under D1 / D2; plain × plain never patterns; spotted × spotted → three plus one new. Same code for B or C.
2. **What the player sees now (text only):** "shows spots · carries stripes" on a friend's card; the picker's outcome
   line (C: the four seeds in words; B: the odds); C's open card with four seeds and a tap to pick.
3. **Later, with the UI/UX pass (D215):** the drawn 2×2 grid, carrier marks on bodies, the pod (or ear) art, the
   wind.

## KC picks (two)
1. **How the square becomes seeds:** **C, the pod** (recommended: genetics 101 with no dice) or B, odds (real Mendel,
   real luck).
2. **Which copy shows:** **D1, plain hides patterns** (recommended: carriers and "skips a generation", the puzzle) or
   D2, patterns show over plain (the combo in one pairing, less puzzle).

**Paige can call (KC can override):** #105's rules above; the "something new" pod rule; "newer shows" between
patterns; seeds not raised drift off; the pod opens straight through when all four match; the words.

## Pushback
- **On option A (mine):** I recommended it in batch B for control without maths. With D218 making genetics 101 a goal,
  it's the wrong ratio; I'd drop it rather than build a model we'd replace.
- **On D218's lifted rule:** the pod keeps the spirit of "no player maths" anyway: the ratio is four seeds you can
  see, not a fraction you work out. I'd still keep the drawn grid as an explainer, not a requirement to play.

## Discussion
_(KC's and Paige's pushback, and my replies)_

## Decision
**2026-12-11.** KC: "c pod / d1" ([playtest log](../playtest-2026-12-10.md)). **C, the pod is the Punnett square →
D221** and **D1, plain hides patterns → D222** (KC decisions). Paige's calls (**D223**, KC can override), all as
recommended: the all-alike pod's one "something new" seed; the last pattern on the ring stops (never wraps to plain);
newer shows between patterns; unraised seeds drift off; #105 by visible rule only, one friend per pairing by default;
words as drafted. Build split as above (model, then text, then art with the UI/UX pass). See
[open-questions.md](../open-questions.md).
