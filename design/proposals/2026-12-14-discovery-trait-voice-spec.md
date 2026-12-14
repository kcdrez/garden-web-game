# Discovery test: trait and voice spec (Desmond)

Brief: [discovery test](../briefs/2026-12-13-discovery-test.md) · Proposal: [discovery-first, Option A](2026-12-13-discovery-first.md) · KC: [D326](../open-questions.md). A spec for Devin's one prototype row, not a direction change. Everything is `[PLACEHOLDER]`; names last. Nothing here touches the real save, `colour.ts` or the pairing rules.

## The rule of thumb
A child is **legible after, unforeseeable before**. The colour blends (so you can guess roughly), the shapes are *mixed* (so you can't), and a rare odd one lives in between. No ghost, no count, no list.

## 1. Traits (what a child is)
`Child = { colour, leaf, petal, glow, voice, quirk, parents: [id, id], name }`

| Trait | Values | How a child gets it |
|---|---|---|
| **Colour** | hue/sat/brightness | `blendColour(a, b, rng)` as it is (hue midpoint ±4), then a **wobble** the prototype adds: hue ±12, sat ±8, brightness ±8, kept in `LINE_SEEDS.bounds` and `clearOfSoil`. Without it siblings are near-twins (±4°) and the second pairing can't surprise. |
| **Leaf** | round, pointed, frilly, long | Per part: **take one parent's** (coin flip), or **1 in 5** an *odd* one: a leaf neither parent has. |
| **Petal** | round, pointed, ruffled, tall | Same rule, rolled on its own, so leaf and petal can come from different parents. |
| **Glow** (the one mutation) | on / off | **1 in 12** a child is born with it: petals shimmer faintly, and its reveal has an extra beat. If a parent has it, each child gets it on a coin flip (so you can *breed toward* it). Not guaranteed, never bought, no pity counter. |
| **Voice** | spicy, eager, generous | One parent's, coin flip; **1 in 5** any of the three (the existing `PAIRING.anyPersonalityOneIn`). |
| **Quirk** | 1 of 8 (section 3) | Rolled at hatch; the child's own, not inherited. |
| **Pattern** | plain | Always plain in this test. [PLACEHOLDER: patterns are the Looks slice's; adding them dilutes the question.] |

**The elders** (existing hues, `MEADOW_START.friends`): Old Rowan red, round leaf, pointed petal, spicy. Old Linden yellow, frilly leaf, ruffled petal, eager. Old Yew blue, long leaf, round petal, generous. *Pointed* leaf and *tall* petal start on nobody, so they only ever arrive as odd rolls. That is the "I never saw that one" moment.

**Honest weak spot:** three plain primaries make the first three colours guessable (orange, green, violet) to anyone who has seen a colour wheel. The surprise has to come from the wobble, the shapes and the odd roll, not the hue. If KC's first child feels predictable, widen the wobble before adding anything.

## 2. The reveal (what the bee brings)
Wall-clock seconds, with the dev speed-up. Placeholder total about 30 s:
1. **Bee flight** (existing animation, about 6 s): the two parents are free again the moment the bee leaves, so you can start another pairing while this one grows.
2. **Seed** wobbles on the shelf; the parents gossip (one line each, about 8 s).
3. **Colour** shows (about 8 s), the seed opens to a sprout in its colour. A parent may react.
4. **Shape** shows (about 8 s), leaf then petal. A parent reacts (section 4).
5. **Voice** (about 8 s): the child's first words and its name. If `glow`: a soft shimmer and one extra line (section 4).

Up to **3 seeds growing** at once. Nothing is lost or decays while you're away; a seed waits at its stage. A bloomed child goes on the **Bred shelf** and can pair onward at once.

## 3. Voice: mixed lines plus one quirk
A child's lines are **mixed per moment**: for each moment (first words, watered, grown, paired) the child uses its voice's set, except one moment (rolled at hatch) that uses the *other* parent's voice. So Linden's eager child sometimes sounds like Rowan. First words reuse the existing `sprouted` lines in its voice, then add the quirk once.

The quirk is a small habit the child keeps, said after some lines. [PLACEHOLDER: all eight]
1. *Hums* a note first: "Mm-hm. …"  2. Ends with **"…probably."**  3. Counts: "One, two. …"  4. Asks the sun a question first.  5. Says **"as I was saying"** to nobody.  6. Whispers the last word.  7. Greets the bee by a made-up name.  8. Says "Noted." after anything.

## 4. Parent reactions (the writing budget lives here)
A parent claims what the child took from them, in this order, **first match wins**: a **shape** (the child's leaf or petal is theirs), else the **voice**, else the **colour** (closer to them than to the other parent), else **odd** (the child took nothing recognisable). Shown at the shape stage; one line, the claiming parent speaks. `{shape}` is the word for the shape.

| Claim | Spicy | Eager | Generous |
|---|---|---|---|
| **shape** | "Those {shape}s? Mine. Obviously." | "It has my {shape}s! Look, look!" | "They have my {shape}s. How lovely." |
| **voice** | "Hm. It talks like me. Poor thing." | "It sounds like me! Hi, me!" | "That sounds like me. I do hope that's kind." |
| **colour** | "Well, the colour's clearly mine." | "That's my colour! Nearly!" | "A bit of my colour. It suits them." |
| **odd** | "Where did *that* come from? Not me." | "I don't know that one! Who's that?" | "That's no one I know yet. Hello, you." |

Both parents also get one line at the **end of the reveal** (the child has spoken): spicy "Don't let it go to its head." / eager "Say something else! Say it again!" / generous "Look at you. Look at you." **Glow beat:** the nearest parent says "It's glowing... is it supposed to glow?" (spicy: "Show-off.")

## 5. The Bred shelf (one line each)
`{Name} · {A} × {B} · {A}'s {shape}s, {B}'s {colour name}` from the same claim rule (colour name from `COLOUR_NAMES`; odd: "a shape of its own"). One line, no silhouettes, no count, no "x of y".

## What Devin needs
Pure rules (take `now`/`rng`, no browser), in the prototype's own folder: `breedChild(a, b, rng)` and `claimFor(child, a, b)`. Reuse `blendColour`, `clearOfSoil`, `colourNames`, the pairing bee flight and `VOICE.sprouted`. Name: reuse the existing name picker if it fits, else "Little {A}" `[PLACEHOLDER: names last]`. Placeholder art: a leaf and a petal each drawn from a shape id, colour as a tint. Typecheck only.

## Genuine forks for KC (my lean first)
- **Shape rule.** (a) **coin flip per part, as above**: no hidden genetics to learn; (b) two copies per part, like patterns: carried traits and "it skipped a generation" surprises, but it needs the lens-style explaining the test is trying to avoid. (a) for the test; (b) is the first thing to try if children feel too thin.
- **Wobble size.** ±12 hue is my guess. Too big and colour stops reading as inherited; too small and siblings look alike. Tune from your first three children.

*For Paige (playbook):* no change to the real game; this is a prototype row only.

## Discussion
(none yet)

## Decision
Pending.
