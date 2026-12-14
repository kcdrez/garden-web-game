# Bees as friends: personalities, knacks, and bee-to-plant talk

Desireé, 2026-12-11 (round 2). No separate brief (KC's direction is below). Related: [mechanics goals](2026-12-11-mechanics-goals.md)
(1C foraging bee, dew and nectar, the lens and the can), D217 (+ amendment), #108 (bee ladder), D259/D261/D265 (colour
untouchable). **KC's direction:** bees are friends with personalities and mechanics; bees and plants talk ("he pollinated me,
he's like a godfather to me"); the garden becomes a family, not only plants. **KC's round-1 answers:** shape = B (knacks) with A
(voices and talk) inside for the slice, C (the bee grows with the family) as the long-term goal; bees are they/them in the
slice, "KC chooses per bee" later; knacks scale to about **5 garden tasks per bee** over time; knacks **may** change odds.

## What exists to build on
- `MEADOW_START.bees`: 1 bee, a 2nd after the 5th pairing, a 3rd after the 10th (#108), each on its own flight ladder.
  Nameless, voiceless, no trait. Pollination is the pairing (`PAIR_VERB`).
- `personalities.ts`: eager / generous / spicy = a voice (`VOICE` lines) plus a small knack (`bonus`). Bees reuse the shape.
- `hive.ts` / `pace.ts`: only the parked old Hive (a "Busy wings" bee knob from the harvest loop). Nothing live to reuse; no
  bee table yet. Live tending: the helper (ladybug), pests, marks. Chosen in round 2: dew and nectar, lens, can, foraging.

## Goals, targets, non-goals
- G1. **A bee is someone:** a name, a voice, a face, a knack; they/them for now (KC chooses per bee later).
- G2. **Dialogue is the reward:** bee and plant say what they are to each other at each beat (sets out, back, bloomed).
- G3. **A strength and a weakness as a simple comparison** (icons that are bright or dim), shown *before* you send, no tables.
- G4. **A real choice each trip; no best bee** (a trip is one bee, one task: the others wait).
- G5. **Scales to about 5 tasks per bee** without rewriting the bees: a new garden mechanic adds a task, not a new system.
- G6. **Odds are allowed on free, cozy things** (see the question below); never on colour or parentage; never paid.
- G7. **Cozy:** no bee is lost, hurt, ranked, or comes back with nothing (a bad knack means small, not none); no nag.
- G8. **Thin first slice,** garden-native, built on the existing ladder and jars; Simon sizes every "quicker/bigger/likelier".
- *Non-goals now:* other creatures, bee breeding, a bee collection screen, changing as-built flight numbers.

**The odds question (reopened).** Odds on *what*? Safe: **find chance** (a wild seed in a forage trip), **pest chance** (a watching
bee makes a pest less likely to land), **a keepsake chance**. Rules: free, shown as a picture ("sharp eyes", "lucky"), never
empty-handed, never a paid roll. Colour, pairing outcome and parentage stay untouchable. Is there a strong reason to touch
them? Only one: bees *are* the breeding verb, so a bee with no link to breeding may feel detached. My answer: link by *timing and finds*
(the flight, the wild pollen), not by outcome; a lever on colour is the min-max D259/D265 ruled out. Q3 below.

## Round 1 (brief)
A named bees with voices; B bees with a strength and a weakness (George quick but small finds, Sarah slow but big finds);
C a bee whose knack grows with the friends they pollinated. KC: B+A for the slice, C as the long goal.

---

## Round 2: the bee spec model

**The five tasks (a roadmap; each arrives with the mechanic it needs, so nothing is built early)**
1. **Pollinate:** the pairing flight. The knack is the trip's *time* (quick or slow). *Live now.*
2. **Forage (1C):** the find on the way home: dew, nectar, or a wild seed. Knack: *size* of the find and the *chance* of a wild
   seed. *Arrives with the dew slice.*
3. **Gather:** go round the older friends and bring their dew home while you're away (the 1A chore, done for you, capped).
   Knack: how much one trip carries. *Arrives with dew.*
4. **Watch:** keep an eye on a growing friend: a keen bee makes a pest less likely to land and tells you early when one
   does; a careless one is the guest who wanders in. Knack: pest chance (the odds question). *Arrives with pests tuned.*
5. **Nurse:** sit with a pod or bud: the can's small bite of a stage (once per stage) or an earlier end to a rest. Knack: how
   big the bite. *Arrives with the can.* Later fits: **Carry** (spread wild seeds to build the dappled patch, 2B), the
   **Hum** (more keepsake lines). The ladybug and the dew helpers stay *helpers* for now (they tend; bees travel).

### Option 1. Strength and weakness per task (fixed, written per bee)
*Identity:* each bee has one task they're good at and one they fumble; the rest are ordinary.
- *Shows:* the bee's card is a row of the tasks that exist: a bright icon (good), plain (ordinary), a dim one (fumbles). The
  trip prompt shows the result in pictures first ("quick wings", "big basket"); dialogue is self-aware ("I'm no good at
  carrying, but look what I found!"); plants comment ("George is quick but he never brings anything").
- *Slice, three bees (names are placeholders):* **George** good at Pollinate, fumbles Forage (quick flights, small finds).
  **Sarah** good at Forage, fumbles Pollinate (slow flights, big finds). **Dot** (the 3rd, at the 10th pairing) good at Gather,
  fumbles Watch (she brings your dew home, but pests get past her). Each new task adds one icon; each bee gets a good or
  fumbled mark on it when the task ships.
- *Feels:* each bee is a person with a style you can name. *Replay:* sending a different bee to the same job reads differently.
- *Pros:* readable at a glance (G3), tiny data (one row per bee), scales by adding an icon (G5), no sums. *Cons:* all knacks
  are written by us (the same three forever); with 1-2 bees the choice is thin until the 5th pairing. *Size:* medium.
  *Resembles:* worker traits in colony sims; ours are named friends you send, no queue and no assignment screen.

### Option 2. A style that works on any task
*Identity:* each bee has a style (not a task): **Quick** (shorter trip, smaller result), **Big-basket** (longer, bigger),
**Lucky** (sometimes a surprise find, never empty), **Steady** (always the same, a sure small find), **Keen-eyed** (notices things).
- *Shows:* one badge on the card; the style bends *every* task; the trip prompt shows its effect for the task you pick.
- *Pros:* scales to any number of tasks for free; adds the "lucky vs steady" taste choice (the odds, shown as a style).
  *Cons:* abstract (a style is less of a person than a good-at); the bee stops being "good at pollination, bad at collecting"
  as KC said, since every task bends the same way. *Size:* small-medium. 💰 no.

### Option 3. (Bold) Knacks are learned from the friends they raised
*Identity:* a bee's knacks are not written: each friend a bee pollinates teaches them a little of their own nature, so no two
bees are alike and a bee is a record of your family.
- *Plays:* the three voices map to tasks (the eager friend's godchildren grow quick wings, the generous friend's grow big
  baskets, the spicy friend's grow sharp eyes; mapping is a placeholder). The bond is the row of "godchildren" on the bee's
  card; the knacks brighten by *how many of each kind* they pollinated. The player steers softly by which bee pairs which
  pair, but it can't change a pod's colour or parentage, only the bee's own makeup. Old friends say things about their godbee.
- *Feels:* "George was raised by my eager ones, so he's fast"; bees and plants raise each other (C). *Phase:* mid to end;
  replay: every save has different bees. *Pros:* the deepest dialogue source and the right long-term shape for the family.
  *Cons:* big; steering could become "pair eager ones to farm quick bees" (a solved pick: mitigate by capping each knack the same,
  and by the bee having several tasks to balance); can't be read at a glance on day one; needs a lot of lines. *Resembles:*
  Stardew heart events and Pokemon-like growing; ours is a bond whose shape you can read off the picture. *Size:* big.

**Scores (G1..G8; ✓ yes, ~ partly):**
- 1: ✓ ✓ ✓ ✓ ✓ ✓(odds only on forage and watch) ✓ ✓ · 2: ~ ✓ ~ ✓ ✓ ✓ ✓ ✓ · 3: ✓ ✓ ~ (hard to read at first) ✓ ✓ ✓ ✓ ✗ (big).

**Recommendation: Option 1 for the slice, with its data shaped so Option 3 can replace the hand-written marks later**
(the card, the icons and the trip prompt stay; only *how a mark is earned* changes). Option 2's "lucky vs steady" is worth borrowing as
a single *forage* knack (a lucky bee, a steady bee). Pushback: do not give every bee a weakness at *Pollinate*: the pairing is the
game's heart, so only Sarah is slow there, and George's weakness (small finds) must still bring something every time.

## How it fits (kept short)
- **1C and nectar:** forage is task 2; the sun friends' nectar is a bee's treat and a use for the second jar. **Flights:** the as-built
  ladder is the *ordinary* pollinator; knacks are relative to it. **Content:** one `BEES` table (name, voice, ratings per task) and a
  `bee` slot on each pod ("Pollinated by"). Bee lines follow `VOICE`'s pattern. No pairing odds touched.

## Thin first slice
1. Two bees: George (from the start) and Sarah (at the 5th pairing, as built), they/them, each with a name, a voice and a card of
   two icons (Pollinate, Forage). Dot waits for dew's Gather.
2. Lines: sets out, back, bee-to-plant and plant-to-bee ("godfather") per voice; "Pollinated by George" on the friend's card.
3. Pick a bee when both are home. Everything else (tasks 3-5, Option 3's learning) ships with its mechanic.

## What else could join the family later (not designed)
The ladybug (already the helper), a butterfly, a robin, a worm, a snail, a toad, the weather. Same pattern: voice, knack, lines.

## Questions for KC (open-questions format)
1. **Spec model?** a. Option 1 (strength and weakness per task) for the slice, Option 3 the goal. b. Option 2 (styles). c. Option 3 now.
2. **Task roadmap:** Pollinate, Forage, Gather, Watch, Nurse (Carry, Hum later). a. Yes. b. Change the list (say what).
3. **Odds:** a. Only on free finds and pest chance, never colour/parentage (recommended). b. Also on the *kind* of wild pollen a pairing can
   draw (a find route, not parentage). c. Never; knacks are time and size only.
4. **Does every bee have exactly one strength and one weakness?** a. Yes at first. b. Allow bees with no weakness (a plain one).

Decided for you, override if you want: knacks never touch colour, parentage or the pod's outcome; a fumbled knack is small, never none;
no bee is lost or ranked; flights stay as built until Simon sizes them; names and which bee gets which knack are placeholders;
other creatures wait.

## Discussion
(KC round 2, 2026-12-11: B+A now, C later; they/them for bees in the slice; ~5 tasks; odds allowed in theory. Revised above.)

## Decision
Pending.
