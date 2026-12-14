# Lens lines: friends tell you what they carry (D297, Option C)

**Question:** when does a friend say what hidden pattern copy they carry, and what do they say?
**Intent:** [the lens, Option C](2026-12-12-the-lens.md); [D297](../open-questions.md) (KC: C, A is the fallback). No brief; the task came straight from the PM.
**Proposal only.** Devin builds after KC picks a trigger.

## What is hidden today
Only the **pattern copy** (D221-D223): a plain-looking friend can carry spots, stripes, rings, patches or dipped (`PATTERN_RING` in `looks.ts`; `hasPatternCopy` in `patterns.ts`). Colour is visible, so there is nothing else to tell. Voice sets: `eager`, `generous`, `spicy` (the Meadow builds use all three; the normal game rolls the first two).

## 1. The trigger: when a friend says it
Rules for all options: said **once per friend**, in their speech bubble like any voice line, **never blocking**, no dew, no price. Only friends who carry a hidden copy say it (a plain friend with none stays quiet, so nothing is ruled out by silence).

- **Option A: after being watered a few times (recommended).** The friend's third watering `[PLACEHOLDER: 3 waterings, Desireé; a feel number, Simon/play can move it]` adds the line after the usual "watered" line. *Feels:* "I looked after them and they trusted me with a secret." It is KC's own wording ("a friend you tend a lot"). *Surprise:* intact; you learn about a friend, never about a pod. *Cost:* small, one counter per friend (reuse whatever counts waterings) plus a `told` flag.
- **Option B: when the bee visits them (the `paired` moment).** A second line right after "A bee! It tickles." *Feels:* sweet and timely. *Cons:* it is told exactly when it matters, so it comes close to the rejected pod preview (the player learns what the pod can hold, just before opening). It also rewards pairing, not caring. *Size:* smallest, no counter.
- **Option C (bold): at bloom, unprompted.** When they become a flower, one last line. *Feels:* a gift at the finish. *Cons:* too late for most breeding plans; plants that never bloom never tell; no link to caring. *Size:* smallest.

**Recommendation: A.** It rewards care, which is the heart of the game, tells you early enough to plan, and keeps pods a surprise. If a friend never reaches the count they simply keep their secret, which is fine and gentle (no punishment, nothing missed forever).
**Pushback:** a line said once and then gone is easy to miss on a phone. So keep what they said on their card as a small quote `[PLACEHOLDER: Arthur's look]`. That is the "marked icon" in A of the lens proposal, in words instead.

## 2. The lines
One template per personality, plus a word per pattern, so 3 sentences and 5 words, not 15 separate lines. `{pattern}` is the word below. Short, warm, no numbers, no "recessive" or "copy" jargon.

**Pattern words** (names last, Arthur may rename):
- spots: `spots` | stripes: `stripes` | rings: `rings` | patches: `patches` | dipped: `dipped petals`

**The tell** (said once):
- **generous:** "I wasn't going to say, but I think there's some {pattern} in my family."
- **eager:** "Oh! A secret! There's some {pattern} in my family!"
- **spicy:** "Fine, I'll tell you. Some {pattern} in my family. Don't act so surprised."

"Some" makes the plural words and "a dipped look" read right.

**Optional, a plain friend with nothing hidden** (A only, only if KC wants a "this one is just what they seem" signal; it would let a player rule out carriers, so I lean **no**):
- generous: "What you see is all of me." | eager: "I'm just me! All of me!" | spicy: "No secrets. I'm exactly this interesting."

**Optional second beat** (if a friend already wears their pattern, not a carrier): none needed.

## 3. For Devin
- **File:** `src/game/content/personalities.ts`, next to `VOICE`. Add:
  - `CARRIES_VOICE: Record<PersonalityId, string>` (the three templates, `{pattern}` for the word; no quote marks, the UI adds them, like `VOICE`)
  - `CARRIES_WORD: Record<Exclude<PatternId, 'plain'>, string>` (the five words; import `PatternId` from `looks.ts`)
  - Do not add `carries` to `VoiceLineId` / `VOICE`: its value depends on the pattern, not just the personality.
- **State:** one `told` flag per friend (saved), set when the line is spoken. Reuse the friend's existing watering count for the trigger; if there is none, add one counter. `[PLACEHOLDER: 3 waterings]` goes in a content constant (suggest `LENS_LINES = { afterWaterings: 3 }` in `personalities.ts`), not in logic.
- **Who says it:** only a friend whose `hasPatternCopy` is true and whose shown pattern is plain (a friend already wearing a pattern has nothing hidden to tell). Colour-only carriers say nothing.
- **Never blocking:** the existing bubble, no button, no pause; a tap on the card shows the saved quote.
- **Meadow builds:** same table; spicy is already a voice there. The normal game never rolls spicy, but the table covers it.
- **No tests** in the idea phase; typecheck only.

## Open for KC
1. Trigger: a. after 3 waterings (recommended); b. at the bee visit; c. at bloom.
2. Should a plain friend with nothing hidden ever say so? a. No, stay quiet (recommended); b. yes, with the optional lines.

## Feeds the playbook
New hidden-copy behaviour: friends who carry a hidden pattern tell you, once, in their own voice, after enough care; nothing is spent and no tool exists. Dew stays for the can only.

## Discussion
(none yet)

## Decision
Pending.
