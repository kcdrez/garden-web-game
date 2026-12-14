# Company garden slice: seats, neighbour rules, overnight crossing (Desmond)

Brief: [discovery test](../briefs/2026-12-13-discovery-test.md) · Merges: [Option B company garden](2026-12-13-rethink-core-direction.md) + [why-a-pick-matters Option C](2026-12-14-why-a-pick-matters.md) · KC's reaction (D329): Little Alchemy-like, deterministic, old in 3 min; rethink A falls flat; "place plants, crossing happens to you" is the most game-like · Context: D324, #132/#140 stay KC's. Not decided. All numbers `[PLACEHOLDER]`.

## The question this tests
**Is arranging fun without growth stages and without picking pairs?** Secondary: can names, voices and lens lines carry attachment when you never watch a plant grow?

## Goals
1. **Arranging has a reason:** after 3 arrangements KC can say why he put this one beside that one.
2. **The crossing is something that happens to you:** he plans, leaves, and is surprised in the morning.
3. **A child is traceable:** one line on screen says whose it is and why (a parent speaks).
4. **No one right layout:** two sensible arrangements feel different, not graded.
5. **He hesitates over a keeper:** he names a plant he would not send to the meadow.

## Targets (how his next play says "yes")
- Rearranges at least a few times before ending the day, without being told to.
- Predicts a child's kind of rule before opening it, at least once.
- After 5 dawns, can name a plant he kept and why (parent, voice, look).
- Never reaches for a list or chart; reads the table by faces and lines.
- Does not say "Little Alchemy" or click at random.

## Non-goals
- No decision on #132/#140 or D324; CLAUDE.md untouched. No new mode: a **test row** beside the existing ones.
- No growth stages, no per-plant timers, no watering loop in this row.
- No scores, "synergy points", odds, player math, or a best-layout hint.
- No new content beyond: 3 friends, 4 seats, 3 rule sentences. No art/layout calls (Arthur's).
- No penalties: a plant sent to the meadow is fine, never lost; nothing wilts; missing a dawn costs nothing.

## The slice (one visit, one dawn)
- **Table:** a row of **4 seats** (ends have one neighbour, the middle two have two; that difference is the puzzle). Start: 3 friends (corn, radish, pumpkin; first friend from the existing intro) and one empty seat.
- **Neighbour rules, one each, in words and a face, no numbers** (kept to a sentence on the card):
  - Corn, tall: "likes a small one beside me; can't stand another tall one."
  - Radish, shy: "wants one quiet side: a wall or an empty seat."
  - Pumpkin, sprawler: "wants room; happy with one empty seat beside me, or one friend who doesn't mind."
- **Your part:** drag friends between seats any time. Each shows a **mood face** (content / fretting) and, on tap, its sentence. Neighbours banter in the friends' existing voices ("Shade's nice, but you're in mine."). That is the only feedback: no readout.
- **Dawn (R3):** the bee crosses **one pair of neighbours who are both content** (the happier; a tie is random). If nobody is content, the bee crosses the pair that is *least* unhappy and the child's line says so, kindly ("They weren't comfortable, but they tried.").
- **Child arrives whole** with a name, a **blended colour**, a **mixed rule** (the want of one parent, tightened or softened by the other: e.g. shy + sprawler = "wants room on both sides, never an empty seat on only one"), and a voice from its parents' personalities. The line names the cause: "Mostly mine, but the roundness is theirs."
- **Seat it or send it:** it takes the empty seat; if there is none, you send a friend to the meadow (existing destination, still visitable) or send the child. Space is the stake; nothing is lost.
- **Real time:** your arranging is free and instant; only **dawn takes real time** (~8 h `[PLACEHOLDER]`). Dev speed-up and a dev "morning" button for KC's test. Never a paid skip (it would be paying to escape pain the game made).

## Why it avoids a solved layout and lookup-table feel (B's own cons)
- **Contentment is local and mutually exclusive:** with a row of 4 and one empty seat, not everyone can be content, so you pick whom to favour and whom to cross. There is no layout that satisfies all rules, and no number to optimise.
- **Two wants fight:** a content pair and the pair *you hoped for* rarely coincide; you trade comfort against the child you want.
- **Each child rewrites the table:** the new friend has a new rule, so yesterday's arrangement is stale. "Best" does not stay.
- **Variance sits in the mix, not in nothing:** the same pair gives a different colour and a different tightening each time (goal 3, 4).
- **Rules are readable on sight:** each is one sentence plus its face and follows the plant's look (tall corn shades, round pumpkin sprawls). No table to look up, no hidden interaction.
- **Honest weak spot:** with 3 parent rules the mixes are few (about 6 by hand), so the rule variety runs out in the slice; blended colour and voice carry novelty. Rule count grows with content, not mechanics; the slice only has to show the pull.

## What is lost: watching a plant grow
- The heart in `CLAUDE.md` is "plants that feel like friends, and the joy of watching them grow". This slice keeps the first half and drops the second.
- What carries attachment instead (all existing): **the name**, **voices** (parents, neighbours, the child), **lens lines** (what a friend notices about the one beside them), **"child of X and Y"** as memory, and **the meadow** where those you cannot keep go on living.
- What does not carry: the tending, the small pride of "I raised this". This is the real risk; the test target 5 (a keeper he hesitates over) is how we see whether it holds. If it does not, a growth beat can return later, as a thing the *child* does after arriving, not a stage you work.

## What built code and content carries over
- **Carries:** pairing and colour blend (`looks.ts`), personalities, voices, lens lines (`personalities.ts`), friends and first friend (`friends.ts`, `firstFriend.ts`), meadow destination (`meadow.ts`), bee and hive (`hive.ts`), clock and dawn (`time.ts`), the bred-shelf one-liner (D329).
- **New (slice only):** a seat row with neighbour adjacency, a mood face per friend, a rule sentence per friend, a rule-mix for a child, a dawn crossing, a test-row entry.
- **Paused, untouched:** juggle batches 3-4, the stage loops, errand jars, bed/plots.

## Real forks (one, how the crossing is chosen)
- **A (recommended): moods choose.** Bee crosses the happiest content pair. Goals 1, 2, 4 well. Resembles Stardew/Viva Pinata proximity breeding; different: contentment of the neighbours, voiced, decides it. **Cons:** you steer indirectly, may feel unfair if opaque (mitigate with the child's line).
- **B: the empty seat.** The child grows in the empty seat from whoever flanks it. You choose the pair by where the gap is. Clear and cheap; but it is **pair-picking again** (the part KC says went stale) and moods become decoration. Goal 2 weak.
- **C (bold): the whole row crosses.** Every content pair leaves a seed; you meet 1-3 in the morning and keep one (a litter, see why-a-pick-matters B). **Pros:** the strongest pick and most surprise per dawn. **Cons:** sorting seeds is the "wall of text" risk; more reveal steps; space pressure from day 1.
- **Recommendation: A**, one child a morning, so the dawn is one calm moment. C is the next test if A feels too thin; B only as a fallback for the idea of "a gap you set".

## Size
Medium: the seat row, mood rules and mix are new; everything else exists. Test row only; the juggle code stays.

## If this works, it is closer to... (not a decision)
- **D324 ("a different game"):** yes. The garden becomes a living table of characters; growth stops being the heart and relationships replace it. It would soften "OGame timers" to one dawn clock. If it works, KC could tune D324 into "friends, not growers"; if it falls flat, the loop is not the fix and #132/#140 reopen.
- **The board game:** seats, neighbours and one rule per piece are the shape of a board. I have not re-read the board-game repo, so this is a hunch for KC to check; the slice could double as a paper prototype.

## Discussion
(none yet)

## Decision
Pending.

*For Paige (playbook):* test row only. If tried: the player arranges 4 seats by dragging; no growth stages; one bee crossing per dawn; the child arrives whole, seat it or send it to the meadow; dawn is the only real-time wait.
