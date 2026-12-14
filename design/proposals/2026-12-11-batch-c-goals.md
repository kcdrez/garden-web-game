# Batch C, goals first: what kind of game, what personalities do, friends leaving, near-twins (Desmond)

**Date:** 2026-12-11 · **Asked by:** Paige (backlog Now, item 5: batch C, #97, #101, #102; goals first, options only
after KC confirms) · **Brief:** none yet. This goals draft is the input; Paige writes the brief from what KC confirms
· **Open questions:** #97 (with K5, K16, K17, K21, K1/K4, K3), #101, #102; #103 noted only · **Builds on:** D190
(R2 raise), D195 (Chat), D205 (G1, PC1: elders never leave), D211 (coins and water hidden), D217 (breeding is the
game), D219 (one place), D221–D223 (the pod; one friend per pairing by default) · **KC's words:**
[playtest log](../playtest-2026-12-10.md), "First-friend slice play" and "round 2" · **Code read:** `content.ts`
(PERSONALITIES, VOICE, FIRST_FRIEND), `voice.ts`

---

## KC's part (short)
Confirm or change the goals below, then answer these. Options come after.

1. **The rhythm (#97).** After the first session, is the game **"a few real decisions, then leave and look forward
   to coming back"** (my draft goal G1)? Or should it stay **active**: many short timers, sessions of 30 min or more?
   And while bees are out, is "close the tab" fine, or should there always be something small to do with your
   friends (D193's "actions outside breeding")?
2. **Personality's job (#97, K17, K21).** Should personality be **a trait you breed for and plan around** (inherited,
   with a visible effect on what a friend does, so min-maxers and carers both care)? Or should it stay **who they
   are** (voice, story), with the min-max depth living in looks and the pod?
3. **Can a friend ever leave the Meadow (#101, #102)?** If yes, only **by your choice and as a happy send-off**
   (never taken from you), or not at all, and we solve space and sameness some other way?

---

## #97: idle-like or active; personality vs min-max

### Where we are (my read)
In the Meadow builds every step is a short timer (10 s to 10 min) with a tap at each end: plant, sprout, a Leaves tap,
flower, pair, open. The first session is a burst (spots at ~6:32 in Paige's quick check). That is why it feels like an
active tycoon. But it isn't idle either: nothing grows a number while you're away. **I'd push back on the framing a
little:** "idle vs active" isn't the real axis. The real axis is **decisions per visit vs taps per visit.** Idle games
have few of both; tycoons have many of both. The game the brainstorm describes ("come back because you look forward to
it") wants **many decisions, few taps**: you come back, open presents, meet who arrived, plan the next pairings (the
puzzle), send the bees, and go. KC's own Phase 4 note already describes the curve he liked: "1s, 5s, 30s, 1m, 2m, 5m,
'oh I get this game, I have to wait longer'… I'll walk away and come back."

Personalities today are passive multipliers carried over from the harvest game (Eager grows 15% faster; Generous's
+15% gift value does nothing now that gifts are hidden; Spicy has no effect). They're inherited 50/50, 1 in 5 any.
So K17 is right: there's nothing to plan around, and the labels ("Spicy corn", "Says what they think") repeat the voice
without meaning anything (K21).

### Goals (draft, for KC to confirm)
- **G1. Plan, leave, look forward.** Each visit after the first session is a few real decisions, then the game is
  glad to let you go. Anticipation lives in the wait. (KC's Q1 decides this one.)
- **G2. Each phase has its own feel.** Early: an active burst to learn the loop and meet your first friends (dense is
  fine). Mid: the planning puzzle on longer timers (minutes, then hours). End: collection, family lines,
  neighbours. The move from active to plan-and-leave is designed, not an accident.
- **G3. One system, two readings (K17).** Whatever personality does, the carer sees *who they are* and the min-maxer
  sees *what they're good for*, **in the same thing**. No hidden stats layer that carers miss, no story layer
  min-maxers skip.
- **G4. A personality means something you can say in one line and see happen (K21).** No percentages needed to
  understand it. If a word on a friend doesn't change anything, it's flavour and the screen says so, or it goes.
- **G5. No solved pick.** Each personality is the best choice somewhere and not elsewhere.
- **G6. Every tap is a choice or a reveal (K5).** A tap that is neither (today's Leaves step) gets a choice, becomes a
  reveal, or is cut.
- **G7. Voices are friends, not slogans (K1, K4).** The elders are calmer and each distinct; lines come from
  moments and relationships (who you paired them with, who they're related to), so they don't wear out.
- **G8. Nothing blocks the core action for resource reasons** (KC: water stopping a hybrid "feels bad"). Anything
  spent comes back as a successor that serves breeding (D217), in its own brief.

### Targets (draft; numbers are placeholders for Simon's timing pass and KC's play)
- Session 1: 15–30 min of active play reaching a first friend, a first cross and spots (as today).
- From day 2: a typical visit is **2–5 min with 2–4 real decisions** `[PLACEHOLDER]`; by week 1 the longest waits are
  **hours** `[PLACEHOLDER]`.
- **Zero** taps in a raise with neither a choice nor a reveal.
- Every personality has **at least two situations**, each with a different personality as the best pick.
- A min-maxer can plan a pairing for a mechanical goal **using only what's on screen.** A player who ignores every
  mechanic still gets every story beat and never feels behind.
- A line repeats at most **once in [N] times seen** `[PLACEHOLDER]`; no two elders share a line.

### Non-goals
- **Not idle:** no number that grows while you're away, no offline income, no prestige resets.
- **Not a tycoon:** no throughput chains, nothing that rewards taps per minute.
- **No forced check-ins:** no decay, nothing lost for coming back late (as always).
- **No stat sheets or percentages** to make min-maxing work (D218's exception covers the pod only).
- **Not the gardener dialogue system's design or UI** (K3). Paige waits for these goals; once G1 is set, its job is
  clear: an idle-leaning gardener speaks on returns and long gaps, an active one walks you step by step.
- **Not rewriting every line now** (names last). This batch sets the rules for lines; the words come after.
- **Not designing coins or water back.** Any successor resource gets its own brief.
- **Not neighbours** yet.

---

## #101: elders leaving, and the other primaries

KC: "Once a primary color is made, the elder of that color isn't needed (I believe) anymore so I think it can leave
the meadow?" Today the elders never leave (PC1, D205), and G1 brings the two unpicked primaries, one per return. **One
correction to "isn't needed":** under the pod (D221, D222) the elders are the only friends you *know* carry two plain
copies, so they're the cleanest partner for testing whether a friend carries a hidden pattern (a real genetics "test
cross"). Their colours are also the only pure primaries; your own reds drift a little with each blend. So they're less
needed, but not useless. The real question is **what the elders are for after the tutorial**. If they have a job,
staying means something. If they don't, KC is right that they're clutter, and their story could end in a send-off the
player chooses. A friend who leaves on their own, after you made "their" colour, would feel like loss: I'd rule that
out. (#103 is linked: the lineage line skips elders today, though they're everyone's roots.)

**Goal question for KC:** after the tutorial, should the elders **have a lasting job** (mentors, the family's roots, a
known-pure partner), or should their story **end in a send-off you choose** once you've made their colour?

## #102: near-identical friends

KC: "If I have two red, or close to red, it's just making my meadow scrolling for little to no gain." With the pod
(four seeds, you raise one, the rest drift off) and one friend per pairing by default (D223), each pairing adds at most
one friend (two at the stowaway). That's slower than it could be, but bees still add up to a crowd within days, and
blends pull towards similar colours. There are two problems in one: **space** (scroll; part of the one-place sketch,
D219) and **sameness** (two friends who look alike don't feel like two friends, which hurts the heart). **Numbers
first:** before any new mechanic, Simon's timing pass should count friends kept by day 1, 3 and 7 for each player
profile, and how many are near-twins. And the pod already lets you choose at the source, so a pod could let you raise
**none** if nothing in it is new to you. That's small, and I'd check whether D221 allows it today.

**Goal question for KC:** which matters more: **every friend you keep feels distinct** (we steer at the source, so
near-twins are rare and a choice), or **keep as many as you like** (we give room and tools: grouping, or somewhere
friends can go)?

---

## Not in this batch
- **#103** (what the lineage line names, a cap on "great-", a tree view): a PM call. I'll draft it with #101, since
  the elders' role decides whether they belong in the line.
- 💰: nothing at the goals stage.

## Discussion
(KC's pushback and Desmond's replies go here.)

## Decision
Pending.
