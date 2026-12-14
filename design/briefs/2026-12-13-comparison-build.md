# Brief: the one-tap comparison build (Tap, Catch, Pick on the dew need)

**Date:** 2026-12-13 · **For:** Devin (build), KC (plays) · **Status:** Approved by KC to run first ([D306](../open-questions.md)); scope = PM call, KC can override ([D307](../open-questions.md))
**Links:** [replay engine, section 4 and the Decision](../proposals/2026-12-13-replay-engine.md) · [Option A, sections 1-3, 7](../proposals/2026-12-13-option-a-design.md) · [stack review](2026-12-13-stack-review-devin.md) (stay on web; no free-flying bee)

## Intent
KC: run the one-tap comparison first, and "I'm reluctant it'll be fun." So it must say **whether any mode is fun**, not only which wins. Every number and word is `[PLACEHOLDER]`.

## Who and why now
KC, on his phone, over about 10 dawns. It decides whether skill stays (R1) or goes (R3, the fallback), before anything else is built on Option A.

## What success feels like
KC can say, after 10 dawns, which mode he reached for, why, and whether any visit was fun. Each visit takes under a minute; nothing punishes, nothing wilts.

## 1. The smallest build
**One need (dew) for one friend, three ways to meet it, chosen on the order card each visit** (a small dev-tagged strip, plus "Ask the bee"). The card is **not wired into the real garden or its save**: it is an isolated test like the dew prototype, with its own small localStorage key, so it can be thrown away. Opened from the Dev panel and from its own link in the preview.

| Mode | What you do | What you get (a different KIND, not better) |
|---|---|---|
| **Tap** | One tap on the friend. | Plain dew; the mark comes from *manner*: **Quick** if answered this dawn, **Patient** if it waited a dawn ([D305](../open-questions.md)). |
| **Catch** | The built catch, retuned: two visibly different drops (big and slow, small bright and quick), more than one in the air, a narrower can, a little drift, so it **can be missed**. A miss splashes on the ground; another drop comes; no penalty. | The kind you caught sets the mark: big slow = **Patient**, small bright = **Quick**. |
| **Pick** | Three drops hang; you **choose** which kind to take; it is always caught. One optional fast bright drop drifts past, ignorable, and gives a small extra find (a nectar). | The kind you picked sets the mark, same as Catch, but by choice, not skill. |
| **Ask the bee** | Hand the need to the bee (the built errand, short). | The **bee's temper mark lands, not yours** ([D306](../open-questions.md)): the bee has one fixed temper (**Together** by default). |

**The loop (what ~10 dawns need):** one friend, the built first friend, with the existing four stage looks and voices. Each dawn is one visit and one dew order, then the wait. After the **bloom** the friend gets a one-line "who they became" from the marks (most marks wins; tie: the latest), and a **new sprout of the same kind starts**, marks cleared (faked: no seeds, no bench). So 10 dawns is about 2.5 friends, and the marks can differ between them. The **last bloom's temper stays on a small line** ("the last one: Spicy").
- **The mark row:** three little slots on the friend card (Quick, Together, Patient), filled petals, **no numbers**; Arthur's look is later, plain is fine.
- **The dawn clock** is a setting: `[PLACEHOLDER: 30 s]` / 2 min / real `[PLACEHOLDER: ~8 h]`. After the order, the card shows "dawn in 24 s". An extra "skip to dawn" button in the Dev strip. It never fails anyone.
- **One elder wish:** one line from a built elder voice, `[PLACEHOLDER: "something calm, like the first one you raised"]`. Met when a friend blooms **Patient**; the elder then says a built-style thank-you. It is a pull toward a mark, nothing more.
- **A tiny tally:** a dev line "Tap 3 · Catch 4 · Pick 2 · Bee 1" and the last 10 visits as one row of letters, kept in the same key. No telemetry.

**Reused as built:** the can and its dew catch loop, FX and tuning knobs (`src/ui/prototypes/`), dew and the shade-lean fiction, the bee errand (its flight and timing, shortened), elder and bee voice lines, the four stage looks, the cradle row for the friend card, the Dev panel entry. **New:** the mode strip, the Pick screen, two drop kinds and the retuned catch, the mark row and mark rule, the dawn clock setting, the wish line, the tally. **Skipped or faked:** seeds, breeding, a second friend kind, beds, the lens, pests, the jar, nectar economy (the find is a counter only), saves in the real game.

## 2. How KC plays and judges it
Play about 10 dawns (use the 30 s clock and the skip button, a few per sitting). After each visit, note one line:
1. **Which did I choose** (Tap, Catch, Pick, Bee)?
2. **Did I want to**, or was it the least bad?
3. **Was I bored** (never, a bit, yes)? Anything I wished it did?

**Reading it:**
- **Tapping from about visit 3** (almost every visit): the skill is a toll, **R3** (no skill games).
- **Still choosing Catch or Pick about half the time by visits 6-10** `[PLACEHOLDER: half]`, and you can say what you got: skill earns its place; keep it elective.
- **Choosing the bee a lot:** the handoff matters; test whose mark lands next.
- **If Pick beats Catch:** change Catch to the Pick shape for every need.
- **The fun question, regardless:** was any visit fun? **If no mode was, R3 does not rescue it**: the problem is deeper (marks and wishes not pulling), so we stop building needs and go back to Desmond and KC. Honest limit: ~10 dawns at 30 s tests the *feel of repeating*, not the 60th visit.

**Paper check (no build, Desmond can do it now):** ten consecutive visit cards for this slice's friend (what is asked, what I'd choose, what changed since last visit, the wish), plus what R3 would change on each. KC reads them: does visit 10 differ from visit 4 in a way that matters?

## 3. Out of scope
The free-flying bee (stays on fixed keyframe paths); neighbours; goals beyond the one wish; more than one need; more than one friend kind, and any beds, seeds or benches; Route and Seek; sound and art polish; the stale tests; real-game save; web push; the dawn at 8 h being playable-tested. **One small fix is in:** the bucket-landing animation (KC: "a little weird when the drop lands in the bucket"): the drop should vanish into the can's mouth with a small splash, with no sliding or overlap (Arthur may spot-check).

## 4. Size and order
Small to medium; three steps, each one KC can play on his phone (build with `--mode meadow-bloom-dev`, republish "Garden (preview)" by file upload). Each done = `npm run typecheck` green; no tests written.
1. **The three modes, playable alone.** Mode strip, retuned Catch (two kinds, can be missed), Pick, Tap, the landing-animation fix, and the tally. *Play:* open from the Dev panel, do Tap, Catch and Pick a few times each; is Catch now non-trivial but gentle, does Pick read at a glance?
2. **The dawn clock and the friend.** Clock setting, skip button, friend card with the four stage looks and the mark row, the bloom line, the next sprout, the last-temper line. *Play:* 4 dawns to a bloom and a second sprout; do the marks make sense?
3. **The bee handoff and the wish.** "Ask the bee", its mark, the wish and its thank-you, the 10-visit row. *Play:* the full ten dawns and the notes in section 2.

**Risks and tradeoffs:**
- **Tuning "can be missed but gentle"** is subjective: expose a few knobs in `dewCatchTuning.ts` and let KC say "too easy / too hard" after 20 drops.
- **Isolated** means no look at how it feels inside the real garden; that is accepted (cheaper, throwaway).
- **30 s dawns** compress the wait; the test is of repetition, not of coming back each day.
- **The mark rule must stay unmissable** (a petal fills as each visit ends), or KC will not feel the result.

## Questions (a recommended default each; Devin builds the default unless KC says otherwise)
1. **Is the mode strip on the order card (a choice every visit) fine for a dev setting?** Default: yes, since the tally needs the per-visit choice.
2. **The bee's temper:** Together, as default. Other: Eager or Spicy.
3. **The wish text and its trigger:** the default above (a Patient bloom).
4. **Dawn length KC plays with:** 30 s, with the skip button.
5. **Isolated build with its own key, not the real save:** default yes (PM call, D307).

## KC's feedback on step 1, and a pause (2026-12-13)
KC played step 1: "The first one is just a click. No decisions. Even if different types it's just a fancy menu. Second one is just another fancy menu. Click the types you want and it'll fall into the bucket. The third is just chase around and catch the one you want. They're just reskinning a menu into a shallow game. It's making a menu into a game, not making a game." He asked whether the test was meant to show that mechanics work. Main session's diagnosis (not a decision): the only decision in every mode is "which mark do I want", a menu; a single need alone has no goal, limit or trade-off, so it cannot be a game, and the comparison could only ever favour Tap. Desmond's paper check had flagged the same. **Steps 2 and 3 are paused** until KC decides the direction (see #132).
