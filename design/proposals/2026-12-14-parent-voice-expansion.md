# Parent-voice expansion (Desmond)

Brief: [discovery test](../briefs/2026-12-13-discovery-test.md) · Builds on: [trait and voice spec](2026-12-14-discovery-trait-voice-spec.md) (section 4) · KC's words: [real gardening](../real-gardening-feelings.md) · Decisions: D326, D327, D328 (Q1 asked for this; the PM times the build, see D328). Everything is `[PLACEHOLDER]`; names last. Propose only.

## What we saw
KC reads the parent's line every time "to see what it said about the new one". The pull is *curiosity about being seen*: the parent is the one who tells you what the child took, and it is the only place the game says it. It is the real-gardening "saving seeds, the next generation from the same plant" feeling in words.

## Goals
- Keep the pull: **each new child is worth reading about**, pairing 1 and pairing 20.
- Make plants feel like friends with **opinions and memory**, not a trait readout.
- Reuse what exists (claims, voices, shelf line); **no new screens first**.
- Lineage reads naturally ("child of X and Y"), and a tree can grow out of it later.

## Non-goals
- No player math, no lookup tables, no stat that lines "explain".
- No best parent, no "solved" pairing. No punishment, no jealousy that hurts a plant.
- No full family tree, no new currency, no dialogue trees to learn.
- Not the Looks/patterns slice; not real writing quality (placeholder lines).

## Smallest slice that tests the pull
Add **two new moments** to the existing reveal and watch whether KC still reads: (1) **the other parent answers** the first one ("Hm, mine is the colour, thank you."), (2) **a sibling line**: when a second child of the same pair arrives, a parent compares ("This one's nothing like the last."). Roughly 12 new lines, no new data. Success: KC still reads both without prompting and can say which plant said what.

## Options

### A. Parents talk to each other (small)
- **Identity:** the two parents *banter about the child*, claiming and conceding, instead of one parent speaking.
- **How it plays:** same claims as spec section 4, but the claim has a reply from the other parent in their own voice (spicy concedes grudgingly, generous insists, eager gets excited about the odd). The sibling line above comes free. Nothing else changes.
- **Feels:** you are eavesdropping on a family; each pairing reads like a scene.
- **Phase:** early (first ten pairings). Replay: a different pair is a different scene.
- **Pros:** tiny; the smallest test of the pull; uses voices that exist. **Cons:** 3x3 voice pairs means lines can repeat by gen 5; only as good as the writing.
- **Overlap:** none notable; talking NPCs are common, but plants reacting to *their own child's traits* is ours.
- **Size:** small. Lineage: neutral; parents already known.

### B. They remember (medium, my pick after A)
- **Identity:** ancestors keep speaking: tapping a plant on the shelf, its **parents and grandparents chime in** about it, from what they know.
- **How it plays:** shelf card shows "child of X and Y"; tapping X or Y walks up the chain (D328 a). Each ancestor says one line when you stop on them, using their own voice and a stored memory of the claim they made ("I remember that one, it had my round leaves"). Old Rowan can be a great-grandparent and still say "Mine, all of them. Ten generations of mine." when a shape survives.
- **Feels:** pride and warmth: a line of friends, the pumpkin pie from one seed. Players keep a plant because of who it came from.
- **Phase:** mid game (gen 3+, where names went dull per D327). Replay: your family stories differ.
- **Pros:** answers D327 (names dull by gen 3) with meaning, not a generator; the walkable line is exactly what D328 wants to test. **Cons:** needs the shelf retest first; stored claim memory per plant is real data; risk of reading as a family-tree UI by stealth.
- **Overlap:** Spore/Pokemon breeding show ancestry as data; here it's friends' voices, no stats.
- **Size:** medium. Lineage: **this is the "child of X and Y" line**; the later tree is the same data drawn out.

### C. Tastes (medium)
- **Identity:** each plant **loves one shape or colour and says so**; their reaction shows what *they* wanted, so you learn tastes by listening.
- **How it plays:** a hidden favourite per plant (e.g. loves frilly). When a child has it, the parent glows with a bigger line; when it has the opposite, a gentle "Not my favourite, but I love them." Pairing someone who loves tall petals with a tall one feels like a gift. Learned over time, never shown as numbers.
- **Feels:** knowing a friend well; choosing pairings to please someone.
- **Phase:** mid. Replay: tastes differ per save.
- **Pros:** gives pairing *intent* beyond curiosity. **Cons:** pull toward "satisfy the plant" can read as a checklist; hidden data players can't see (breaks "visible state" unless shown on the card as one word); "never disappoint" crosses the cozy line if written clumsily.
- **Overlap:** Animal Crossing villager gift preferences; ours is about breeding choices, not gifts. Honestly close, so keep it light.
- **Size:** medium.

### D. Bold: the voices are the only readout (small to medium)
- **Identity:** **drop the shape and colour words** from the shelf and reveal; the family *tells* you what the child took, or doesn't.
- **How it plays:** the shelf card says only "child of X and Y" plus the child's own first words; you read leaf and petal off the sprite, and learn what each plant *thinks* it passed on. Parents sometimes are wrong ("It's mine!" about a shape that came from the other). You learn the truth by looking.
- **Feels:** like squinting at a seedling and arguing about whose it looks like. Real gardeners do exactly that.
- **Phase:** early to mid. Replay: reading plants carefully replaces reading labels.
- **Pros:** breaks the shared assumption that lines must be accurate; makes the pull the *whole* readout. **Cons:** an unreliable narrator can feel like a bug; players who want the facts get frustrated; breaks "visible state" unless the sprite is enough (art must carry it).
- **Overlap:** none that I know of; closest is unreliable narrators in story games.
- **Size:** small in code, large in writing and art risk.

## Recommendation
**Do the smallest slice (A's two moments) first**: cheap, and it directly asks "is the pull real beyond one line?" If KC keeps reading, **move to B** (walkable line plus remembered claims) once the shelf is retested, per D328. Hold C (overlaps villager gifts, adds a hidden stat) and D (fun, but risk of reading as a bug) for the mid-game phase and a later question. Don't build the tree until players walk the chain by hand (D328).

## Pushback and weak spots
- The pull may just be **novelty of seeing a first line**. The slice tests that: if banter on pairing 5 is skipped, the pull is shallow.
- Writing is the cost of every option. Lines should *claim a trait*, not explain a rule; otherwise it turns into a hidden lookup table.
- D328 says wait for the retest; I read that as the order of build, not of design.

*For Paige (playbook):* no change to the real game; test row only. B would add a "child of X and Y" line on the shelf card.

## Discussion
(none yet)

## Decision
Pending.
