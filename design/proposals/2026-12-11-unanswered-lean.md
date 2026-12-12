# A friend whose lean was never answered
**Status: decided, 1E + F, see D273 (KC, 2026-12-11).**

Brief: none for this (bug-shaped question from KC). Related: D267, D268 (lean 2A = the lean is their gift, 2C flavour), [mechanics goals](2026-12-11-mechanics-goals.md).
Code: `src/game/stageMoments.ts` (`canLean` open leaves..bud, closes at bloom), `dew.ts givesInto`, `nectarTable.ts guestsFor`.

## The question
The lean is asked at the leaves, open until the bloom. If the player never answers, a bloomed friend has no lean: no dew, no nectar, and the gather buttons show but error. Pick a random lean, or make "no lean" a valid, designed state?

## Goals
- G1 Every bloomed friend does something; no dead buttons or errors.
- G2 Friends feel like friends, not slot machines: nothing random decides what they are.
- G3 No punishment: skipping the question never costs the player anything they can't fix.
- G4 The lean stays a choice (D268 2A), and the bloom stays a moment.
- G5 No player math; the card shows plainly what a friend is.
## Non-goals
Rebalancing jars; deciding for KC; adding a currency.

## Options
**A. Random lean at the bloom.** Cheapest. Scores: G1 yes, G2 no (a die decides identity, and a player may get the shade friend they didn't want), G4 weak (choice removed by silence), G3 meh. Resembles a gacha-lite roll. Small.

**B. No-lean is valid: a "Balanced" friend (both jars, half share).** Unanswered friends gather from either jar at a smaller bite, and the card says "Undecided, still open". Scores: G1 yes, G3 yes, G4 good (a lean is later a real upgrade), G5 needs the share stated as a plain comparison, not a number. Risk: "never answer" becomes the solved pick if half-of-both beats one; tune so a lean is always richer in its own jar. Small-medium.

**C. Keep the question open past the bloom; the bloom itself asks.** A leanless friend blooms with the ask on the bloom card ("Which way did they grow?"), and gather buttons stay hidden until answered. Scores: G1 yes (buttons hidden, not errored), G2 yes, G3 yes (no deadline, nothing lost), G4 best: the bloom becomes the answer moment. Cost: a friend waits quietly with no gift until the player chooses; a rule change to "closes at bloom". Small-medium.

**D (bold). The friend answers for themselves, visibly, from what you did.** If you never chose, the lean is read from the spot's sun/shade (or what the friend "loves", already drawn at the bud) and announced at the bloom as their own story: "Pip leaned toward the shade on their own." Not random, deterministic and shown on the card before the bloom ("Looking sunward..."). The player can still nudge it before the bloom. Scores: G1 yes, G2 yes (a reason, not a die), G3 yes, G4 ok but quieter. Needs a legible rule or it reads as random. Medium; overlaps D268 2B (dappled patch).

## Recommendation
C, with B's wording as the safe floor: the bloom is the natural place to ask, nothing random, nothing lost, and the gather buttons simply aren't there until they have something to gather. Reject A: it makes identity a die roll. Pushback: "no lean" should never reach a button that errors; whichever option, hide or reword it. Open for KC: is the leaves-stage ask worth keeping, if the bloom asks anyway?

## Discussion
KC (round 2): C reads as "rewriting history"; leans B. Open question about keeping the leaves-stage ask is dropped.

## Round 2
Rule: no option asks about the past. The lean is a promise about the future ("who will they share with?"), not a memory.

**E. Open-handed: Undecided is a real identity with its own upside.** The unasked friend is "Open-handed" (card shows a small two-jar mark). At each gather the player picks the jar (dew or nectar) for that visit, at a smaller bite than a leaned friend gives in its own jar. A leaned friend gives the full bite in one jar only. Choice is every visit, not once. Resembles nothing notable; the "pick per visit" is ours. Small-medium.
**F. Settle later: the lean is an invitation, set once, any time.** Same Open-handed friend, but the card carries a quiet "Invite them to settle toward dew / nectar" (also available before the bloom). Wording is forward-looking: "From now on, Pip shares dew." Once only, and the card says so first. Small. Pairs with E (E is the state, F is the way out).

**B tested honestly vs "solved pick" (no player math, no solved picks):**
- Never answering is only solved if Open-handed beats a lean in the jar the player wants. Rule: a lean is always richer in its own jar; Open-handed is richer overall only if the player truly wants both jars.
- Real risk: most players want both jars, so everyone stays Open-handed and the lean dies. Fix by numbers first (bite size gap, lean's guest-book flavour). Simon should test the gap before any rule change (KISS).
- Plain comparison on the card: "Gives either, a little" vs "Gives dew, plenty". No numbers shown.

**Recommendation:** B as E + F: Open-handed is a named, designed friend; settling is a later, forward-looking, once-only choice. Drop C. Ask Simon for one sim of the bite gap.

## Decision
Pending.
