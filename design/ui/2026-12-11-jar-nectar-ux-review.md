# UX review: Meadow jars, nectar table, the can, Open-handed (2026-12-11)

**Question:** KC: the dew/nectar slice is "pretty bad and hard to fully test". POC rule: clarity and states, not pixels.

## What's wrong (from the working tree)
1. **Gather and dish buttons are `aria-disabled` but still fire `onClick`.** Every blocked tap runs the action and returns an error ("Ana needs a moment", "jar is full"). The "blocked" look and the real rule are two different things. That is why it is hard to test: you can't tell what is meant to work.
2. **The block reason is invisible.** `dishBlock` has the reason ("Needs 6 nectar (the jar has 2)") but `NectarDish` never shows it. The can (`BiteButton`) does it right: real `disabled` plus a reason line under it.
3. **Blocked state is the button's whole label.** "💧 Refilling · 0:23" replaces "Gather dew", so you can't see the verb.
4. **Dish label is 12+ words:** "Set out a dish · 6 nectar · draws 🦋 butterflies, 🐦 hummingbirds". It also reads wrong ("draws").
5. **Every friend has all three buttons stacked** with no grouping; the jar line, guest book and field are three loose lines above the field.
6. A friend with no lean gets no gather button at all, so the card is silent about why.

## (1) Button rules: one pattern for all
**Rule:** a button is either **enabled** (tap always succeeds), **disabled-with-reason** (real `disabled`, reason in a small muted line directly under it, same as the can), or **hidden** (the button has no meaning for this friend at all). A tap on a disabled button does nothing and never toasts an error. Each rule below is a pure function the UI and the action both call, so they can't drift.

| Button | Hidden when | Disabled when (reason line) | Enabled label |
|---|---|---|---|
| Gather dew / nectar | friend can't give that jar (wrong lean; Open-handed gets two, see 3) | refilling: "Ready in 0:23". Jar full: "The dew jar is full" | "💧 Gather dew · +3" / "🌼 Gather nectar · +3" |
| Set out a dish | no lean and not Open-handed, or a dish is out here (swap to the wait line) | one dish out elsewhere: "A dish is already out for Pip"; too little: "Needs 6 nectar · jar has 2" | "🍯 Set out a dish · 6 nectar" |
| (dish waiting) | never | shown as a status line, not a button: "🍯 Dish is out · guest in 1:42" | n/a |
| Welcome guest | no dish here, or guest not yet arrived (status line instead) | never | "👋 Welcome your guest" |
| Can bite | not in a stage (already so) | "Needs 10 dew · jar has 4", "Already used this stage", "Nothing left to save" | "💧 Pour on the dew · 10 dew · saves about 2m" |
| Settle later | friend is not Open-handed, or already settled | never (one tap, see 3) | "Settle later" (secondary, small) |

Notes: gather's **refill wait moves to the reason line** so the verb stays. The no-lean case does **not** hide the dish with a silent gap: a lean-less friend is Open-handed now (D273), so only an already-settled friend with a lean gets a lean. Everyone can set a dish, so "noLean" copy goes away. Disabled uses the existing disabled style (44px min, outline kept, `--color-disabled` text with an icon still present).

## (2) Words
- **Dish line:** keep the button short, move guests to a line under it. Button: "🍯 Set out a dish · 6 nectar". Under it (muted): "Likely to visit: 🦋 butterfly, 🐦 hummingbird". "Draws" replaced by **"Likely to visit"** (alternates: "Welcomes", "Calls in"; rejected: "attracts", too clinical).
- Waiting: "🍯 Dish is out · a guest comes in 1:42". Arrived: "A guest has come by!" then the button.
- Welcome toast: "🦋 A butterfly visited Pip. Sipped slowly, then danced a little circle round the dish." (fine as is.) Already in the book: add "(already in your book)" so a repeat isn't a silent no-op.
- Guest book: "📖 Guest book · 1 of 3 · 🦋 · ❔ ❔" (unmet shown as ❔ with label "not met yet") so the goal is visible.

## (3) Open-handed card: two choices, plainly
**Option A (recommended, small): two sibling buttons, one verb each.** A friend with no lean shows a tag "Open-handed" in the trait lines (same place as the sun/shade lean) and the gather row becomes two half-width buttons: [💧 Gather dew · +2] [🌼 Gather nectar · +2], sharing one refill (one visit, one pick): once either is tapped both go to disabled with "Ready in 0:23". Under them, a muted line "Open-handed: pick dew or nectar each visit (a smaller share)". Below that, once-only secondary "Settle later" with a line "Settle later: pick a lean (sun or shade) for good". Tapping it opens a two-choice chooser in place (not a dialog): [☀ Sun · shares nectar] [🌙 Shade · shares dew]; the choice records a toast "From now on, Pip shares dew." Back = cancel; no confirm dialog, because it is stated in forward-looking words up front. Taps: gather 1, settle 2.
**Option B (medium): a toggle** "Gives: ( ) Dew (•) Nectar" then one Gather button. Tidier card but gather takes 2 taps when switching, and the toggle state hides what you're about to get. Rejected for check-in speed.
**Option C (small): one button with a popover** "Gather…" asking dew or nectar. 2 taps every visit. Rejected.

Settled words (placeholder; Desireé to confirm): "From now on, Pip shares dew." / "From now on, Pip shares nectar." Reason for a smaller bite is told once in the muted line, not in every label. Accessibility: both buttons carry the emoji and the word, never color alone.

## (4) Meadow grouping
**Option A (recommended, small): one "Pantry" strip above the field.** A single `details-box` with three rows: jars on one row ("🫙 Dew 6 / 30 · 🍯 Nectar 12 / 30"), the dish status line ("🍯 Dish out beside Pip · guest in 1:42", or "No dish out"), and the guest book line. Then the field. Each friend's card shows only actions for that friend: gather, then dish, grouped in a "Share" row, then gift. The pantry is always shown once any jar has a giver, so numbers sit where the eye lands first.
**Option B (medium): a Pantry tab or drawer** one tap away. Cleaner Meadow but adds a tap to every check-in and hides jar totals. Rejected: the dew is needed for the can in the garden, so it must stay near.
Also: the can already shows "jar has N" in its reason; add the dew count to the can button's row ("jar: 6") so the cost is checkable without leaving.

## Recommendation
Ship the single rule (enabled / disabled-with-reason / hidden) first (small, fixes testability and the error toasts); then Open-handed A and the Pantry strip A (small each). Rule logic belongs in pure functions (`gatherBlock`, `dishBlock`, `welcomeReady`) used by both the UI and the action.

## Discussion
Devin note: a stricter test hook is easy now: every button carries `data-state="enabled|disabled|hidden"` and its reason line `data-role="<button>-block"`.

## Decision
Pending (KC).
