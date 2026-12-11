# Patterns and bees, batch B: passing patterns on, the next patterns, T2's count, a bee count (Desire)

**Date:** 2026-12-11 · **Asked by:** Paige (batch B, a fork for KC) · **Brief:**
[first-friend slice](../briefs/2026-12-11-first-friend-slice.md) (no separate brief for batch B; Paige's routing in
[open questions](../open-questions.md) "Pick up here", #94, #98, #100, D210) · **Triage:**
[quick check, K8 / K11 / K15 / K18](../playtests/2026-12-11-first-friend-quick-check.md) · **KC's notes, verbatim:**
[playtest log](../playtest-2026-12-10.md), "First-friend slice play" and "More notes, same day" · **Sim:**
[Simon's spots minute](../sim/2026-12-11-spots-minute.md) · **Batch A:** [D212–D214](2026-12-11-pollination-batch-a.md)
(A1-3, giver vs bearer, parked here) · **Code read:** `src/game/patterns.ts` (`inheritPattern`), `sport.ts`,
`hatch.ts`, `nursery.ts`, `pairingLadder.ts`, `MEADOW_START` and `FIRST_FRIEND` in `content.ts`

## The questions
- **B1 (K11, #94):** how do patterns pass on? KC: "Hybrids lose spots? Sad, I was looking forward to the combo. Maybe
  something worth investing in sooner than later."
- **B2 (K8, K15):** how do more patterns arrive after spots? KC: "How to get more patterns? Probably not defined yet"
  and "I can't get anything else to get spots... once spots appear, most users will want to do that nearly
  exclusively because its the fun new thing you just unlocked." Primaries are never locked (D198).
- **B3 (D210 held):** T2's count, 4 or 5, in light of B1 and B2.
- **B4 (K18, #100):** "what if instead of limited to polinating slots in the nursery you have a bee count. its
  mechanically the same but more thematic?" Does each bee climb its own ladder, how new bees arrive, where a wrapped
  seed (D214) waits. D212 (one pollination per plant) holds.

## What happens today (built, so we're fixing the right thing)
- In the slice every plant is corn, so KC's "hybrid" is a **cross of two colours** (a plum from red × blue), not the
  old radish × pumpkin hybrid. #94's cross-kind hybrids only return with a second kind.
- `inheritPattern`: plain × plain → plain (D209); the same pattern on both → the next one on the ring
  (spots → stripes → rings → patches → dipped → plain), in the two pattern colours mixed; **anything else → one
  parent's pattern, 50/50.** So a spotted × plain cross is a coin flip, and KC lost the flip.
- The ring already *is* a path to more patterns (two spotted friends make stripes), but **nothing on screen says so**,
  and it needs two spotted friends raised to flower (10 minutes each at the later raise) at a 50% chance each.
- Why "nothing else gets spots": only the one spotted friend can pass spots on, and they first need 10 minutes to
  flower. Every other pair is plain × plain, which stays plain by design (D209).

## Goals (all four questions)
1. **The combo, on purpose:** a patterned friend can give their pattern to a child of a new colour, when the player
   wants that.
2. **A choice, not a coin:** before the bee flies, the player can see what pattern the seed will wear, or that it's
   "something new". KC rejected chance where he wanted choice (K2, D199).
3. **A next thing after spots:** more patterns come from play, found without a chart or a table. A hint, not a recipe
   list.
4. **Chasing the new thing is fine (K15):** it should lead somewhere, never be a dead end. Plain and the primaries
   stay available (the elders and G1's offers are plain, always).
5. **KISS:** the smallest change to the built rules; numbers first where it's a numbers question (B3).
6. **Cozy:** nothing lost, nothing that works like a pull, nothing paid near a roll.
7. **Garden-native and our own.**

**Targets** `[PLACEHOLDER: for Simon's next run]`: the first combo (a seed in a new colour wearing spots) opens by
~20 play-minutes for a busy player and in session 2 for a returner; the second pattern (stripes) is bred within the
first day by a typical player, without being told the recipe outright.

**Non-goals:** a second kind and cross-kind hybrids as parents (#94's other half: note at the end); neighbours (the
spots line only points at them); G3 colour memory (D206); the pollinate-mode UX (Arthur); batch C (idle vs active,
personalities' mechanics, K16/K17); art; any currency.

---

## B1. How patterns pass on

### B1-1. Numbers only: a pattern beats plain
- **Identity:** spots win over plain, every time.
- **How it plays:** change the 50/50 share to 100% for a patterned × plain pair: the child always wears the pattern (in
  its own colour, as now) on the blended body. Two *different* patterns stay 50/50; the same pattern still steps the
  ring.
- **Feels:** "Poppy's spots on a purple body, every time." Easy to learn.
- **Phase:** early to mid. Replayability: low on its own; every child of a spotted friend is spotted.
- **Pros:** one number; gives KC the combo at once; the simplest rule to read ("patterns are strong").
- **Cons:** spots then **spread by themselves**: you can't make a plain purple from a spotted parent, so the choice
  KC wants becomes a passive effect. Two different patterns are still a coin flip later. K15's "nearly exclusively"
  stops being a choice and becomes the default.
- **Resembles:** dominant genes in most creature breeders. Difference: none worth claiming.
- **Size:** small (one constant).

### B1-2. The seed takes the pattern of the plant it grows on — recommended
- **Identity:** the friend you start from carries the seed, and the seed wears their pattern. (Real botany: the seed
  parent and the pollen parent.)
- **How it plays:**
  - The plant you start a pollination from is the **seed bearer**; the partner gives pollen. Picking them is the same
    two taps as today (and in Arthur's pollinate mode: the first plant you tap carries the seed).
  - **The child's body colour blends as now.** **Its pattern is the bearer's**, with the bearer's pattern colour.
  - **Same pattern on both → the next on the ring,** as built, whoever bears. **Plain × plain → plain** (D209). The T2
    spots seed is unchanged.
  - **The picker shows it before the bee flies,** on each partner: "Spots, from Poppy" or "Plain", and for a
    same-pattern pair "Something new?" `[PLACEHOLDER: words; Arthur's look]`. No numbers, no chance.
  - Want the combo? Start from your spotted friend. Want a plain purple? Start from the plain one.
  - **D212 holds:** both plants are busy for the visit. Batch A's A1-3 "the giver isn't busy" is **not** part of this.
- **Feels:** "I'll have Poppy carry it, so it gets her spots and Moss's blue." A plan that works. The surprise moves to
  the colour and to the ring's "something new".
- **Phase:** all. Replayability: every pairing has a direction, a small real choice that grows as patterns multiply;
  it gives K17's min-maxers something to plan without adding numbers.
- **Pros:** no chance in patterns at all (fits KC's taste); keeps plain lines possible; one rule replaces the 50/50,
  so it's smaller than it sounds; answers K11 and half of K17 together; true to plants.
- **Cons:** order now matters, so the picker *must* show it (if it's hidden, it's a hidden rule, which is worse than a
  coin). Loses the small thrill of a 50/50. One more idea to learn ("who carries the seed").
- **Resembles:** Pokémon's "the egg is the mother's species". Difference: any friend can carry, chosen per pairing,
  and it sets only the pattern; colour still mixes from both.
- **Size:** small (the rule in `inheritPattern`, which parent is the starter, one line in the picker).

### B1-3. Bold: patterns layer
- **Identity:** a child can wear both parents' patterns at once.
- **How it plays:** patterned × plain → the pattern; two different patterns → **both, layered** (spots over stripes);
  same pattern → the next on the ring. A plant wears at most two.
- **Feels:** a riot of looks; the combo you asked for, and then some. Very generative (KC, D182: "generative
  configurations").
- **Phase:** mid to end. Replayability: the looks space grows from 5 patterns to ~15 pairs.
- **Pros:** the biggest looks space for the least rule; every pairing of patterned friends adds, never loses.
- **Cons:** passive (no choice; everything trends toward busy two-pattern bodies); a lot of art (two masks on one
  body, both 3:1 readable); plain fades fast; "which layer is on top" is a hidden rule. Too early for a slice.
- **Resembles:** layered "genes" in some pet-breeding sims. Difference: thin; the art carries it.
- **Size:** medium to big (art).

**B1 recommendation: B1-2.** It gives KC the combo *as a choice*, removes the coin from patterns, and keeps plain
lines alive. B1-1 is the fallback if KC finds "who carries the seed" one idea too many in play.

---

## B2. How more patterns arrive (primaries never locked)

### B2-1. The ring, made visible — recommended
- **Identity:** two friends with the same pattern make a new one; the game hints, you find out.
- **How it plays:**
  - The ring as built: spots × spots → stripes, stripes × stripes → rings, and on.
  - **The hint, not the recipe:** the first time you have two flowering friends with the same pattern, the gardener
    says one line (`[PLACEHOLDER: "Two spotted ones... I wonder what they'd make."]`), and the picker shows that pair
    as "Something new?" (B1-2). What it makes is only seen when the seed opens (D214's present).
  - **Each new pattern's first seed** gets a gardener line on opening, like the spots line.
  - A backcross counts: your spotted friend × their spotted child makes stripes.
- **Feels:** "Two spotted ones... what happens?" Then the reveal. Pride: you bred it, nobody gave it to you.
- **Phase:** early to mid. Replayability: four patterns after spots, each with any pattern colour, on any body.
- **Pros:** **already built**; only lines and the picker hint are new; answers K15 (spots lead somewhere, so chasing
  them is right); nothing locked; patterns are looks, not power, so no solved pick.
- **Cons:** **it may run out fast.** With B1-2, my rough path: spots at ~7 min, the spotted friend flowers ~17, a
  spotted child ~18, flowers ~28, stripes ~30. An eager player could see all five in a few hours. Needs Simon's run
  before we know; if too fast, the later raise and the ladder are the numbers to slow it, not a new mechanic.
- **Resembles:** Animal Crossing's flower breeding. Difference: nothing hidden in genes; the rule is on the pair, and
  the hint tells you where to look.
- **Size:** small.

### B2-2. The ring, plus a safety net for players who don't breed for it
- **Identity:** if you never make the next pattern, it turns up on its own, later.
- **How it plays:** B2-1, plus each later pattern also arrives as a T2-style sport at a set pairing if the family
  doesn't have it yet (stripes at the 15th `[PLACEHOLDER]`, rings at the 30th...). Reuses `withSport`.
- **Feels:** casual players still get surprises; breeders get there first.
- **Pros:** reuses built code; nobody is stuck at spots.
- **Cons:** passive; it gives away the discovery for players who would have found it a session later; more set
  counts to tune.
- **Size:** small.

### B2-3. Bold: the bees bring the patterns (needs B4)
- **Identity:** "something else pollinating nearby" is a new bee, and it arrives dusted with a pattern.
- **How it plays:**
  - Bees are the limit (B4). **Each new bee arrives from outside wearing the dust of a pattern your family doesn't have
    yet** (the 3rd bee: spots, which *is* the T2 moment; later bees: the next one missing).
  - **That bee's first visit** puts its pattern on the seed, on the blended body. After that it's a plain bee, and the
    pattern passes on by B1's rule.
  - The ring still works: breeders can get stripes before the striped bee; then that bee brings the next one missing,
    so it's never a dud.
  - Cancelling a dusted visit (D213) puts the dust back.
- **Feels:** "A new bee! What's that on its wings?" Anticipation tied to coming back; a bee you know by its dust; KC's
  line made literal.
- **Phase:** early to mid. Replayability: pattern arrivals paced by bees; "which pair gets the dusted bee's first
  visit?" is a fresh, unsolved choice each time.
- **Pros:** merges four things into one: KC's bee count, T2's count (the 3rd bee *is* spots), the spot unlocks, and
  K8's "how do more arrive"; thematic; paces the content so it doesn't run out in an afternoon.
- **Cons:** a new mechanic (bees as individuals with dust) and a second source of patterns next to the ring; breaks
  the Looks rule "everything a child can get is on a parent" (the dust is visible on the bee, so it stays visible
  state, but it's a new place to look); only as good as the bee's look (Arthur). Not needed to answer K8 if the ring
  is enough.
- **Resembles:** bees pollinating in Minecraft or Stardew's bee houses, loosely. Difference: here the bee brings a
  *look* into a family; no game I know uses a pollinator as the carrier of new traits.
- **Size:** medium.
- 💰 A visiting dusted bee could be a paid extra (see the monetization list).

**B2 recommendation: B2-1 now.** It's built, it answers "how do I get more" with a hint, and it makes K15's chase
lead somewhere. **B2-3 is my favourite next layer** if Simon or play shows the ring running out too fast, or if KC
wants bees to matter more than a relabel. It stacks on B2-1 without undoing it.

---

## B3. T2's count, 4 or 5 (PM call, D210; KC can override)

With B1-2, **the spots moment is the start of a chain, not the end of one**, and the wait KC felt wasn't the count:
it was the 10-minute flower before the spotted friend could pass anything on.
- **B3-1. Keep 4 — recommended.** Spots at ~7–8 min busy (Simon). The first combo lands ~10–12 minutes later (the
  spotted friend's flower), so ~20 min busy, which is the brief's old 15–20 target for the *meaningful* beat. Count 5
  would push the first combo to ~24 and the one-at-a-time player to well over an hour.
- **B3-2. Count 5.** Spots ~8–12 busy, after the first cross is raised. Better if KC feels spots crowd the first cross;
  his play didn't say so.
- **Numbers to test first (KISS), with Simon:** the metric moves from "spots land" to **"the first combo opens"** and
  **"stripes open"**. One run: count 4 vs 5 × the later flower 10 vs 5 min `[PLACEHOLDER]`. If the first combo is too
  slow, the later flower time is the lever, not the count.
- Under B2-3, the count becomes "which pairing brings the 3rd bee" (today the 3rd spot opens after the 3rd pairing,
  so the 3rd bee's first visit is the 4th pairing or later: the same beat, one number fewer).

---

## B4. A bee count instead of nursery spots (#100)

### B4-1. Bees, mechanically the same — recommended
- **Identity:** the bees are your helpers; how many you have is how many pollinations run at once.
- **How it plays:**
  - **You start with 2 bees;** a 3rd arrives after the 3rd pairing, a 4th after the 10th (the spot numbers as built,
    `[PLACEHOLDER]`), by themselves, with a line ("A new bee's found your Meadow" `[PLACEHOLDER]`). No coins, no hive,
    no building (D185, D211).
  - **Each bee climbs its own ladder,** as each spot does now (10 s, 30 s, 1, 2, 5, 10, 15 min). A new bee is quick.
    This keeps Simon's numbers valid.
  - **D212:** one bee per plant. The bee is out from the start to time-up (D214 already says the bee leaves then).
  - **A wrapped seed waits in the nursery,** which is now just where seeds lie, with room for all; it **doesn't hold
    a bee**. Opening stays one tap (D214).
  - Cancelling (D213): the bee comes home, its rung goes back one.
- **The one real difference:** today a spot is busy until the seedling is taken; with bees, a ready seed no longer
  blocks the next pollination. That's a little more generous to returners (presents never cost a bee) and follows from
  D214. Busy players see no change.
- **Feels:** bees you can see flying out and back; "two bees home, one out"; a new bee is a small event.
- **Phase:** all; and it sets up B2-3 later for free.
- **Pros:** KC's own idea; more garden, less UI; the count is visible on the Meadow, not in a list of empty slots.
- **Cons:** the per-bee ladder has no in-world reason (it doesn't need one on screen); presents can pile up (no nag,
  no badge count, as D214).
- **Resembles:** breeding pens or caves in Dragon City and its kin. Difference: the limit is a creature you watch,
  not a building, and it never costs anything.
- **Size:** small to medium (rename the limit, seeds no longer hold it; Arthur's bee look).
- 💰 An extra bee is already on the [monetization list](../monetization-ideas.md) (cute-first, option B).

### B4-2. Bees share one ladder
- **How it plays:** as B4-1, but every visit's time comes from the Meadow's total pairings, not the bee's own count.
- **Pros:** one rule ("visits get longer as your Meadow grows"); no "why is this bee faster?".
- **Cons:** a pace change: a new bee is no longer a quick burst, and Simon's numbers need a rerun. KC asked for
  "mechanically the same".
- **Size:** small.

**B4 recommendation: B4-1.** It is KC's "mechanically the same", and the one difference comes from D214, not from
bees. Paige can call it; it's a PM call per #100 unless KC sees the pace change as his.

---

## Scored against the goals
| | 1 Combo | 2 Choice | 3 Next thing | 4 Chase leads on | 5 KISS | 6 Cozy | 7 Own |
|---|---|---|---|---|---|---|---|
| B1-1 pattern beats plain | ✓ | ✗ passive | — | ~ forced | ✓✓ | ✓ | ✗ |
| **B1-2 bearer's pattern** | ✓ | ✓ | — | ✓ | ✓ | ✓ | ~ |
| B1-3 layers | ✓✓ | ✗ | ✓ | ~ | ✗ | ✓ | ~ |
| **B2-1 the ring, visible** | — | ✓ | ✓ | ✓ | ✓✓ | ✓ | ~ |
| B2-2 ring + safety net | — | ~ | ✓ | ✓ | ✓ | ✓ | ~ |
| B2-3 bees bring patterns | — | ✓ | ✓✓ | ✓ | ✗ new | ✓ | ✓✓ |

## Who decides
**KC picks (two):**
1. **B1, how patterns pass on:** B1-2 the bearer's pattern (recommended), B1-1 a pattern beats plain, or B1-3 layers.
2. **B2, the next patterns:** B2-1 the ring with a hint (recommended now), or B2-3 bees bring them (bold; it also
   settles B4 as bees). B2-2 only if KC wants a safety net for players who never breed for it.

**Paige can call (KC can override):** B3 (keep 4; Simon runs the first-combo minute with the later flower 10 vs 5);
B4 (B4-1, bees as a relabel with each bee's own ladder; seeds wait in the nursery and don't hold a bee); the hint's
and the picker's words (mine, names last).

## Recommendation
**B1-2 + B2-1 + keep 4 + B4-1.** The smallest set that gives KC the combo as a plan, makes the chase after spots lead
to stripes, keeps primaries and plain lines open, and turns the nursery spots into bees with no change in pace.
Then let play and Simon's run say whether the ring runs out too fast; if it does, B2-3 is ready and builds on B4-1.

## Pushback on the question
- **K15 isn't a problem to design away.** Players chasing spots right after they appear is the game working; the
  risk is only a chase that dead-ends. B2-1's hint is the fix, not limiting spots.
- **"How to get more patterns" was half answered already (the ring);** the real gaps are the coin flip and that
  nothing tells you. Both are small. I'd rather fix those than add a mechanic first (KISS).
- **#94 for later:** when a second kind arrives, B1-2 extends naturally ("the seed is the bearer's kind"), but that's
  the Pokémon rule exactly. I'd look for something of our own then, not adopt it by default.

## Discussion
_(KC's and Paige's pushback, and my replies)_

## Decision
Pending.
