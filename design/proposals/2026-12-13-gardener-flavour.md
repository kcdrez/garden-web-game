# Gardener overlay: the flavour kind (D295, follows [2026-12-12-gardener-overlay](2026-12-12-gardener-overlay.md))

**Brief:** none; intent is backlog "gardener overlay's flavour kind". KC chose Option 1, the quiet gardener (D295): flavour fades after ~6 s, is always dismissable, never blocks. Option 3 (the gardener only points; plants and bees talk) is KC's ideal for later. Rules and words only, no look (Arthur's lane). The tutorial kind (`GardenerNote.tsx`, `gardenerLine` in `firstFriend/labels.ts`) is built and teaches; flavour only notices.

## 1. Trigger rules

**Moments that can fire a flavour line** (Meadow builds): `sprout` (a friend's seed comes up), `bloom` (a friend opens), `pest` (a pest lands: aphids or thirst), `bee` (a bee comes home), `errand` (a treat errand finishes), `pairing` (a pairing seed is made), `lens` (a friend has just said their pattern), `idle` (nothing happened for a while).

**Hard rules, in every option**
- Never shows while a tutorial line is up, a friend's speech bubble or bee pop-over is open, or a card or modal is open. If one of those is up when a moment fires, the flavour line is dropped, not queued (it would be stale by the time it could show).
- A tutorial line that appears while flavour is showing replaces it at once.
- Tap clears it; it never takes a tap from the scene (same click-through as the tutorial overlay).
- Two moments at once: the higher one wins, the other is dropped. Order: `bee` and `errand`, then `bloom`, `pairing`, `lens`, `pest`, `sprout`, `idle`. [PLACEHOLDER: order, judged in play]
- Nothing is lost by missing a line; no state is saved about a missed line.

**Option A: firsts only.** Each kind speaks once, ever (first sprout, first bloom, first pest, and so on). No cooldown or cap needed, one line per kind for the whole game. Needs a saved set of heard kinds (save v43) or deriving "first" from existing state. Pros: rarest, can never nag. Cons: after the first hour the gardener is silent for good, and the lens and pairing lines arrive once and are gone.

**Option B: sometimes (recommended).** Every kind may fire again, but the gardener is a quiet neighbour:
- cooldown 90 s between any two flavour lines `[PLACEHOLDER: 90 s, felt in play]`
- cap 4 lines per visit `[PLACEHOLDER: 4, felt in play]`; the counter lives in ui state like `gardenerDismissed`, not saved
- the same kind can't fire twice in a row `[PLACEHOLDER: judged in play]`
- the first time a kind ever happens it skips the cooldown (but still obeys the hard rules)
- `idle` fires only after 60 s of nothing `[PLACEHOLDER: 60 s]`, once per visit at most
- Pros: the gardener stays a character; stable pick (below) keeps repeats varied. Cons: needs a visit counter, and 4 may still be too many or too few.

**Option C (bold): only when you pause.** Flavour never interrupts a tap. It waits until the scene has been still for ~5 s `[PLACEHOLDER: 5 s]`, then says the highest waiting moment from the last 30 s `[PLACEHOLDER: 30 s]`. Cap and cooldown as B. Pros: feels like a neighbour who waits until you look up. Cons: delayed lines can feel unconnected to the moment (a bloom noticed 5 s late), more timing code.

**Recommendation: B.** It keeps the gardener alive past the first hour without a trigger-happy neighbour, and costs no save change. Fall back to A if KC finds any line unwelcome; C only if B feels interrupting. Pushback: flavour on `pest` is the risky one (a joke while something is wrong). The lines below are warm and never alarmed, but KC may want `pest` dropped from the list.

**Option 3 compatibility:** every line is keyed by its trigger and written as a *noticing* ("look at that"), not as instruction, so the same trigger can later be spoken by the plant or the bee. The data carries a `speaker` field that defaults to the gardener (see §3); moving to Option 3 means changing the field per trigger, not the rules.

## 2. The gardener's voice

A retired neighbour who leans on the fence and is simply glad to be there. Short, warm, a little dry. They notice something and enjoy it; they never tell you what to do, never explain a rule and never count anything. One or two short sentences, no numbers, no exclamation pile-ups (one at most). Friends are named only where the line gets `{name}`.

Selection: **rule A2**, `variantIndex(count, [trigger, subject, momentTime], order)` from `src/game/variants.ts`. `subject` is the friend's name or the bee's number. `order` = how many flavour lines of that trigger were shown this visit.

**sprout** (a seed comes up; `{name}` the friend)
1. "There she is. A new one pokes through."
2. "Well, look who's up. Hello, {name}."
3. "A little green head. They always surprise me."
4. "Up already. Nobody ever told them to hurry."

**bloom** (`{name}` the friend)
1. "{name} is open. Isn't that something."
2. "Oh, that's a good one. I'll just stand here a minute."
3. "Every time, and I still stop to look."
4. "Look at the colour on {name}."
5. "Funny how a bloom makes the whole meadow feel bigger."

**pest**
1. "Something's nibbling in there. It happens in the best gardens."
2. "A little visitor on the leaves. Plants have seen worse."
3. "Mm, a bit of trouble. It does pass."
4. "That one looks a touch thirsty."

**bee** (a bee comes home)
1. "Bee's back. Dusty to the knees."
2. "There she goes, home again. Busy little thing."
3. "Hear that humming? That's a happy bee."
4. "She's been all over the meadow, by the look of her."

**errand** (the errand finishes)
1. "Your bee's back from her wander. I do wonder what she found."
2. "She's carrying something home. Go and see."
3. "A long trip, that one. She looks pleased."
4. "Someone's been out exploring."

**pairing** (a pairing seed is made)
1. "Two good friends, and now a new little seed. That's how it goes."
2. "Well, that's a nice surprise."
3. "I wonder who this one will take after."
4. "A bit of both of them in there, I'd say."

**lens** (right after a friend says their pattern)
1. "Hm. {name} said something worth remembering."
2. "Funny, the things they notice about each other."
3. "That's a thing to keep in your pocket."
4. "You can learn a lot, just listening."

**idle** (a quiet while)
1. "Quiet in the meadow. I like it."
2. "Nothing to do and all afternoon to do it."
3. "A breeze, a bee, a bit of sun. Not bad."
4. "I could stay here all day."
5. "Everything's growing, so we may as well sit."

Checks: no Coins, Honey, numbers, costs or timings; no imperatives about the game (the two "go and see" and "keep in your pocket" lines are gentle asides, not steps, and KC can cut them). `pest` line 4 names thirst without saying what fixes it; the tutorial and card own that.

## 3. For Devin

- **Data shape** in a new `src/game/content/gardenerFlavour.ts` (re-exported from `content/index.ts`):
  `FlavourTrigger = 'sprout' | 'bloom' | 'pest' | 'bee' | 'errand' | 'pairing' | 'lens' | 'idle'`;
  `GARDENER_FLAVOUR: { speaker: Record<FlavourTrigger, 'gardener'>; lines: Record<FlavourTrigger, string[]>; rules: { cooldownMs; capPerVisit; idleMs; fadeMs; priority: FlavourTrigger[] } }`. Index 0 is the safe fallback. `{name}` is replaced like `FIRST_FRIEND.gardener` lines do; only `sprout`, `bloom`, `lens` use it. All numbers `[PLACEHOLDER]` per §1.
- **Pure rule** in a new `src/game/gardenerFlavour.ts`: `nextFlavour(moments, visit, now): { trigger; text } | null`, which applies priority, cooldown, cap, no-repeat and `variantIndex`. No browser code, `now` passed in.
- **UI state** in `src/ui/uiState.ts`: `flavourShown: { trigger; at }[]` for the visit, beside `gardenerDismissed`; not saved. A cleared or faded line also counts against the cooldown.
- **Moment feed:** moments come from existing state changes, not new saved state: sprout and bloom from stage changes (`stageMoments`, `pests.ts` stage bounds), pest from `pestHere`, bee and errand from `errand.ts` (`pendingFind`, `foragingBees`), pairing from `pairing.ts`, lens from `lensLines.ts` `afterWatering` (`said`), idle from the clock. Option A alone would add a saved "heard" set (save v43).
- **Files that change:** `src/ui/firstFriend/GardenerNote.tsx` (second card, fades after `fadeMs`, tap clears, same click-through; tutorial wins), `src/ui/firstFriend/labels.ts` (a `flavourText` helper, the "said" screen-reader text must use the same pick), `src/ui/uiState.ts`, `src/ui/MeadowRoom.tsx` (pass the visit state), `src/ui/App.tsx` or the actions file for the clock tick, `src/game/content/index.ts`. Update the placeholder note in `GardenerNote.tsx`'s comment. A voice-bubble-open check needs the bubble state exposed to `MeadowRoom`. `copyRules.test.ts` should cover the new strings against the Coins/Honey rule (stale tests wait, per KC).
- Playbook: flavour lines are one at a time, fade by themselves, never block and never appear over a friend's speech or a tutorial line.

## Discussion
(none yet)

## Decision
**KC, 2026-12-13: approved, Option B with the recommendations** (pest lines kept, both nudges kept). Recorded as [D300](../open-questions.md), with the two build changes noted there (no first-ever skip; a moment waits for a toast to go).
