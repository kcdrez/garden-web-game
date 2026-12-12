# Bee voices: Pip, Mimsy, Bram (#118, D269)

**Brief:** none written; intent is [backlog Now #3](../backlog.md), D269 (B with dialogue; they/them) and D270 (knack = strength + weakness). Placeholders live in `src/game/content/beeFolk.ts` (`says`) and `src/ui/bees/beeWords.ts`. Size: S. Five moments each: **meet** (toast at first lift-off), **home**, **flying**, **resting**, **pop-over** (one line under the name when tapped; shown beside the knack words). Each line is short enough for a toast. Voices: quick = bright, clipped, always mid-thought; steady = slow, warm, unbothered. All they/them (bees speak in first person, so nothing to gender).

## Recommended: "Same garden, different pace"
| | Pip (quick) | Mimsy (steady) | Bram (quick) |
|---|---|---|---|
| Meet | "Pip! Hi! Seeds? I'll take them. Already going." | "Mimsy. Hello, friend. I'll get it there, no hurry." | "Bram. Short hops, big hums. Watch this." |
| Home | "Ready! Ready! Point me anywhere." | "Settled in. Whenever you are." | "Just stretching. Say the word." |
| Flying | "Zoom zoom zoom, nearly there!" | "Humming along. Lovely light today." | "Hop, hop, hop... the next flower, please." |
| Resting | "Just... a tiny... nap..." | (never tires; if shown) "Only watching the clouds." | "Wings tired. Back in a blink. Mostly." |
| Pop-over | "Fast legs, short trips. I like fast." | "Slow wings, long trips. I like slow." | "Quick hops, then a snooze. Good trade." |

- Pip and Bram share a knack but not a voice: Pip is eager and exclamatory; Bram is dry and a little boastful.
- Mimsy's resting line is only for UI that shows a "resting" state; steady bees have none today, so it's a spare.
- Pros: each line teaches the knack through voice, not numbers (no math). Cons: three voices means nine plus spare lines for Devin to wire; "Bram" and "Mimsy" read older-sounding than "Pip", which may be fine.
- Resembles nothing notable; the difference is that the weakness is voiced as charm, never as shame (cozy rule).

## Bolder: "Bees who talk about the plants"
Each bee names a *plant they just visited* (the flying/home lines pull the plant's name, like `doingWords` already does). Examples: Pip, flying: "Off with {plant}'s seed! Wheee." Mimsy, home: "{plant} was sweet today. Remembered it all." Bram, meet: "Bram. Ask me about {plant}; I'll be brief."
- Feels like the bee is a friend who cares about the garden, aiming at D269's long-term bond (C). Pros: ties bees to plant friends. Cons: needs a lookup of the last plant (small build, medium), awkward if no plant yet, and lines grow long. Size: M.

## Recommendation
The recommended set: it's wording-only and ships with the existing `says` and pop-over slots. Hold the bolder idea until bee task 2 (more tasks, more to say). Names and lines are placeholders until KC curates (names last).

**Playbook note:** no player action changes; bees gain a pop-over line and clearer lift-off toast copy only.

## Discussion
## Decision
Pending.
