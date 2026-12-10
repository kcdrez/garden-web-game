# Speaking plants: how a kept plant's voice looks (#36, V2)

**Date:** 2026-12-11 · **Owner:** UI designer · **For:** KC (PM scopes) · **Status:** proposal, KC decides
**Source:** [friends words proposal](../proposals/2026-12-11-friends-words.md): V2 "the friend speaks", W1 words
(no "friend" on screen), the voice rules and the 30-line script (13 essential lines), and the designer's questions.
**Brief:** none for this one. KC's round 1 answer stands in: *"I like the bolder option (V2) but need to see mocks
for it. That makes it more personal."*
**Board (glance first):** [speak-board.png](mockups/speak-board.png) · page: [speak-board.html](mockups/speak-board.html)
**Mockups:** the real build in a mid-game save, with the details popover rewritten in place
(`mockups/speak-render.cjs` + `speak-state.cjs`; run with the dev server up). Pip is a Generous radish. All
words are `[PLACEHOLDER]`.

## The question
KC wants a kept plant to speak in their own voice. What does the voice look like on screen, where does it sit,
how long does it stay, and does it stay calm? Also: do "named" and "who they are" share one bubble or come as two
beats? And four layout questions from the game designer (gift label, personality line, stage row, keep button).

## The feel
**A plant talking to you, never a pop-up talking at you.** The voice should feel like a small, warm surprise
next to their face: you keep a radish, and the radish answers. It should never feel like a notification, never
make you wait, and never ask for anything. A plant that's quiet just shows their last line. Nothing blinks, and
nothing comes back to nag.

Two rules carry it on screen:
1. **The voice has one look everywhere:** a rose-edged speech bubble (`--color-friend` 2px edge on
   `--color-surface`, radius 16, a tail toward their face). It's the only rose-edged rounded box with a tail, so
   "this is them talking" reads at a glance, and with colour off (the tail and the quote marks carry it).
2. **The label beside it carries the mechanic** (the game designer's rule). You can skip every bubble and still play.

## Options

### A. Their voice lives in their details (recommended) · size: small
The bubble sits at the top of their details, right under the head, tail pointing up at their face. It shows
**their latest line**: a new line replaces it at the moment it happens, and it stays there (no timer) until the
next moment. Every moment in the script happens while their details are open (Keep, Collect, Water, Put down
roots), except two:
- **Full-grown** happens while you're away, so the line waits and shows the next time you open them. Nothing
  on the tile tells you there's a line waiting. That would be a nudge, and the voice rules forbid nudges.
- **Moved to the meadow** happens as the plot empties and the details close, so it gets a **voice toast**: the
  normal Undo toast, but on surface with their face in a rose circle, the line, and the plain words under it
  (`🌳 Pip put down roots in the meadow`). After that, the line stays as their latest line in their Meadow
  details.

Phone frames (390×844):
| # | moment | mock | what you see |
|---|---|---|---|
| 1+2 | named + who they are | [beat 1](mockups/speak-a1-named-beat1.png) → [beat 2](mockups/speak-a1-named-beat2.png) · [one bubble](mockups/speak-a1-named-one.png) | see "The key question" below |
| 5 | first gift collected | [speak-a2-gift.png](mockups/speak-a2-gift.png) | "That one's for you. There's more on the way." · toast `🎁 +16 🍯 from Pip` · Care box arrives with `New` (P2) |
| 6 | watered | [speak-a3-watered.png](mockups/speak-a3-watered.png) | "Ahh, thank you. My next gift will be sweeter." · the gift chip flips to `🎁 Mixed, more honey` with a one-time sunflower ring · `✓ Watered` |
| 7 | full-grown | [speak-a4-grown.png](mockups/speak-a4-grown.png) | "Look how tall I've grown." · full-size art · stage row `🌿 Grown · …` |
| 8 | ready for the meadow | [speak-a5-ready.png](mockups/speak-a5-ready.png) | "I think I'm ready." moves into the bubble (today's `.say` line) · Next step · `🌳 Put down roots` |
| 9 | moved to the meadow | [toast at the plot](mockups/speak-a6-moved.png) · [then in the meadow](mockups/speak-a7-meadow.png) | voice toast with Undo, placed at the freed plot (toast placement B) · their Meadow details keep the line |
| 11 | napping (N) | [as scripted](mockups/speak-a8-napping.png) · [softer alt](mockups/speak-a8b-napping-alt.png) | see "The napping line" below |

Desktop (1280): [named, beat 2](mockups/speak-d-a1-named.png) · [watered](mockups/speak-d-a3-watered.png) ·
[moved, voice toast + The meadow](mockups/speak-d-a6-moved.png) · [the well row](mockups/speak-d-well.png).
On desktop it's the same popover beside the tile. The voice toast goes bottom centre, as every toast does at 760px and up.

- **Pros:** the line sits right where your eyes already are after every action, right under their face, so it
  reads as *them*. It never covers a tile or a neighbour. No new timer: the line stays, so it passes WCAG 2.2.1
  with no extra rules, and you can read it at any speed. The watered line sits one box above the label it
  explains (the designer's "see the line and the label change together"). It reuses the popover, the toast and the
  placement rules, so the developer adds one component (`VoiceLine`) and one toast variant.
- **Cons:** you only hear them when you open them. A player who never taps a kept plant never hears full-grown.
  The bubble adds about 50 to 70px to a popover that's already tall on a phone (the Care box at its tallest
  reaches the dock; it still scrolls with the page, as it does today).
- **Taps:** **unchanged.** Keep = 3 (plot, Keep this radish, 💛 Keep), collect = 2, water = 2, put down roots = 2.
  No line ever needs a tap to dismiss. Hidden: nothing new; the voice replaces the `.say` line.

### B (bold). They speak in the garden · size: medium
The bubble rises **out of the tile itself**, over the bed, tail down to the plant, like a picture-book speech
balloon. You see plants talk without opening anything. On a return visit, a plant who grew up while you were
away greets you from the bed ("Look how tall I've grown.") the moment the garden loads. In the Meadow the bubble
sits over their card. The details keep a quiet copy of the line (the plain `.say` style) so nothing is lost when
it fades.

Mocks: [named, phone](mockups/speak-b1-named.png) · [full-grown on return, phone](mockups/speak-b2-grown.png) ·
[in the meadow, phone](mockups/speak-b3-meadow.png) · [full-grown, desktop](mockups/speak-d-b2-grown.png).

- **Pros:** the most alive version. The garden itself talks, so "plants that feel like friends" is visible from the
  first second of a visit, before any tap. It's the strongest answer to "more personal".
- **Cons:**
  - **It covers things.** A 150 to 210px bubble over a 4-column bed always hides part of a neighbour (in the mocks,
    the Pumpkin's name and timer, or the Carrot's Ready pill). On a phone that's the tile you came to harvest.
  - **It needs a timer and a queue.** It has to fade (9s, `--dur-callout-long`, paused on hover or focus, gone on the
    next tap), and only one plant can speak at a time, so with three kept plants growing up overnight, two wait.
    That's a queue to build and test.
  - **It's an ambient message on load,** the closest thing we'd have to a notification inside the garden. One a
    visit is charming; three in a row starts to feel like the plants want something, which brushes against the
    no-nagging rule.
  - **It's a second speech style.** The details still need a copy of the line, so B is A plus a scene layer.
- **Taps:** unchanged for actions, but the bubble can sit over the tile you meant to tap on a phone. Tapping
  anywhere closes it, so in the worst case that's +1 tap.
- *Resembles:* Animal Crossing villagers' overhead chatter. *Different:* ours only ever says something true about
  the plant's real state, and never asks.

## The key question: "named" and "who they are", one bubble or two beats?
- **One bubble** ([mock](mockups/speak-a1-named-one.png)): "Pip. I like that. Thank you. I love to share, so my
  gifts are a bit of everything." That's 86 characters over 3 lines on a phone. It reads as a paragraph, and the
  personality gets lost in the thanks. It also puts the reply to *your* act (naming) and the self-introduction in
  one breath, which feels scripted.
- **Two beats** ([beat 1](mockups/speak-a1-named-beat1.png) → [beat 2](mockups/speak-a1-named-beat2.png)):
  on `💛 Keep` the details turn into theirs with **"Pip. I like that. Thank you."** and the toast `💛 Meet Pip`.
  **1.2s later** (`--dur-voice-beat`), a second bubble slides in under the first: **"I love to share, so my gifts
  are a bit of everything."** Both stay, like two chat messages. No tap and no waiting: you can act on anything in
  the details straight away.

**Recommendation: two beats.** The first beat is the reward for naming them: they answer to their name. The
second is the introduction, with the `New` pill on "Generous" just above it. That's the moment KC asked to
"highlight better", and a pause before it is what makes it land. Under reduced motion both bubbles appear at once,
still as two bubbles. Later visits show only the latest line (beat 2 until a new moment replaces it).

## The napping line (does it read sad?)
[As scripted](mockups/speak-a8-napping.png): *"Napping in the sun. I'll wake when there's water."* Read next to the
state note ("the well is short…"), it doesn't read as sad, but it **does read as waiting for you**: "when there's
water" points at the player's well, a gentle "you didn't give me enough". That's close to the guilt nudge the voice
rules ban.
[Softer alt](mockups/speak-a8b-napping-alt.png): *"A nap in the sun. Your gift is safe with me."* It's calm and
true (the gift pauses, nothing is lost), and it says the one thing a player worries about. **I'd use the alt.** If
KC and the game designer prefer no line at all, the plain state note carries napping alone, as the designer
suggested. Napping is nice-to-have (N), so it can also wait for a later round.

## W1 strings in place
| where | mock | note |
|---|---|---|
| keep button + subline + New line | [as written](mockups/speak-p0-keep.png) · [shorter](mockups/speak-p0-keep-short.png) | as written, the subline **wraps to 2 lines** at 390 (270px of text in a 241px line). **`stays here · gets a name · brings gifts`** fits on one line (241px). The New line's pill goes inline at the start (`New` + sentence), as the old "New: …" did |
| name step | [speak-p0b-name.png](mockups/speak-p0b-name.png) | `💛 What's their name?` · name field · `💛 Keep`. Unchanged layout. Under V2 the personality is revealed *after* naming, by them, so the name step stays short |
| details head | every A frame | **Pip** ✏️ / **Generous** radish (`New` the first time per personality) / `Loves to share · gifts a mix of 🪙 🍯 📖` across the head band |
| Meadow heading | [phone](mockups/speak-b3-meadow.png) · [desktop](mockups/speak-d-a6-moved.png) | `🌳 The meadow`. I'd also switch the rail icon from 💛 to 🌳 so the place reads the same in both spots (💛 now means "keep") |
| Meadow card / details | [speak-a7-meadow.png](mockups/speak-a7-meadow.png) | the card stays name + state word + gift chip (no room for more at 112px). The details subline is `Generous radish · Rooted · 💧 Drinking`. It wraps to 2 lines on a phone, which is fine in the head |
| well row (More info) | [speak-d-well.png](mockups/speak-d-well.png) | `Everyone in the meadow: 4 💧/hr each. Napping and resting cost nothing.` · `1 free: the next one drinks.` |
| **one more string with "friend"** | [speak-b3-meadow.png](mockups/speak-b3-meadow.png) | the Meadow panel's note (`mothersNoteText`) says "Tap a friend for their gift and to rest them." It's not in the W1 table. I'd use **`Tap one for their gift or to rest them.`** (mocked) |

## Answers to the game designer's UI questions
1. **Gift label at 390px:** it fits. `🎁 Mixed, more coins` beside `ripe in 4h 48m` measures **163 + 94px in a
   302px row** (one row, no ellipsis, 45px spare). The emoji fallback isn't needed. On the tile the chip stays
   icon-only (🎁), as built.
2. **Highlighting the personality (name step):** under V2 the highlight moves out of the name step. The name step stays
   short, and the personality arrives as beat 2 of the voice, with the word **Generous** set in ink (800) inside
   the muted subline and a sunflower **`New`** pill beside it the first time you meet that personality. No ribbon
   or badge: the plant saying it *is* the highlight.
3. **Personality line:** one muted line (`--text-sm` 700) **across the full width of the head band**, under the face
   and name, not squeezed into the text column beside the face. At 390 it fits on one line (`Loves to share · gifts
   a mix of 🪙 🍯 📖`). It's always there, so it never needs a tap. More info keeps the numbers.
4. **Stage row:** **text**, not a strip. It's one line in a box you already scan, and a three-step strip would add a
   second visual language for a stage that changes nothing in test 1 (the designer's own pushback). One fix:
   **`🌿 Grown · can move to the meadow in 4d 20h` wraps at 390** ([mock](mockups/speak-a4-grown.png): the time
   breaks onto 2 lines). Shorten it to **`🌿 Grown · to the meadow in`** + time. `🌱 Young · full-grown in` + time
   fits. Revisit a strip when Grown gains its verb and the stages mean more.
5. **Keep button subline:** see W1 above. As written it wraps, so use `stays here · gets a name · brings gifts`. The
   `New` pill sits on the button's top edge (as built since #78) and doesn't touch the words.
6. **Care box:** "Care" works beside "Pip's gift" ([mock](mockups/speak-a2-gift.png)). The tile's corner mark stays
   petal-shaped (dashed = not watered, solid water-soft = watered), screen-reader names `watered` / `not watered`.
   Under P2 the mark and the box appear together after the first gift, with `New` on the box.
7. **More info:** a label column (`Gift chances` / `Gift size` / `Generous`), as in the designer's example. It's
   two columns of short facts, and labels let the eye skip to the one you want. Not mocked this round.

## Spec for A (goes into the style guide once KC approves)
- **Voice bubble** (`.voice`): not a control, so no ink outline and no lift (storybook rule). `--color-surface` bg,
  2px `--color-friend` edge, `--radius-voice` 16px, padding `--space-4` (8px) × 14px, `--text-md` 700, line height
  1.35, `--color-text`, straight (not italic: italics are harder to read and the quote marks already say "speech").
  Curly quotes are part of the string. A tail (9px wide, 11px tall) on the top edge, 26px from the left, pointing at
  the hero face. A second bubble in the same moment stacks 6px below, with no tail.
- **Where:** the first thing in `.details-body` for a kept or rooted plant. It replaces the `.say` line (`"I think
  I'm ready."` becomes a voice line).
- **New line arriving:** a 4px `--color-friend-soft` halo for the first `--dur-pulse` (1.2s), then plain.
  Motion: fade + 6px rise from the face over `--dur-base` 200ms, `--ease-out`. Beat 2 starts `--dur-voice-beat`
  1200ms after beat 1. **Reduced motion:** no rise, no halo animation, and both beats appear together.
- **Voice toast** (moment 9): the toast's shape, but on `--color-surface` with a 2px `--color-friend` edge and
  `--radius-xl`. Then a 44px face circle (`--color-friend-soft`, 1.5px rose edge), the line (`--text-md` 800), the
  plain words under it (`--text-sm` 700 muted), and `↩ Undo` (accent). Same times and placement as the Undo toast
  (`--dur-toast` 4s, pauses on hover and focus; phone: at the plot).
- **Gift label flip** (moment 6): the chip gets a 3px `--color-accent` ring for one `--dur-pulse`, then plain.
  Under reduced motion the ring shows for the same time without fading.
- **Screen readers:** the bubble's container is `role="status"`, so a *new* line is read once as "Pip says: I like
  that. Thank you." A line already showing isn't re-read when the details reopen. The voice toast reads "Pip says:
  So much room. Thank you for all of it. Pip put down roots in the meadow."
- **Contrast:** text on surface 14.6:1. The rose edge on surface is 5.7:1 and on paper 5.3:1 (UI shape, needs 3).
  The rose edge isn't the only cue: the tail and the quote marks carry "speech" without colour, so it reads the same
  under protan, deutan and tritan, where the rose shifts toward grey-blue but keeps its outline.
- **New tokens:** `--radius-voice` 16px, `--dur-voice-beat` 1200ms. Colours reuse `--color-friend`,
  `--color-friend-soft` and `--color-surface`.
- **Icon table changes:** 💛 "friend" becomes **"keep"** (the keep button and the name step). The Meadow uses
  🌳 "meadow" in the rail and the heading. The speech bubble has no emoji.

## Inspiration, and what's ours
Drawn from picture-book speech balloons and Animal Crossing's villager chatter. What's different: our plants speak
only at real moments in their own life, every line is true to the state shown beside it, they never ask for
anything, and a quiet plant simply keeps its last line. There's no chat log, no mood meter and no "talk" button.

## Recommendation
**A, with two beats for the first meeting, the shorter keep subline, the shorter Grown row, and the softer napping
line.** A puts the voice where your eyes already are, next to their face, at no tap cost and with no new timer.
It's the calm version of "more personal". B is the more magical one, but on a 4-column phone bed it covers the tile
you came to tap, and it needs a fade timer and a speaking queue. Both cost more than they give in test 1. If KC
wants a taste of B, the cheapest piece is the **voice toast** A already uses for moment 9, which already puts their
face and voice over the garden for one moment.

**Size:** A is small (one `VoiceLine` component, one toast variant, two tokens, the strings). B is medium (adds a
scene layer, a fade timer, a one-speaker queue and collision with tiles).

## Discussion
- **UI designer, 2026-12-11:** the A spec is in the [style guide](style-guide.md) (§4 "Voice", "Kept plant words", "Care box"; §5 icons; §6 motion; §8 taps). Two changes from the spec above while moving it: the voice toast uses `--shadow-toast` only (no new raw shadow), and the screen-reader line for beat 1 drops the leading name ("Pip says: I like that. Thank you."). The two tokens are listed in §6 for the developer to add to `theme.css` (that file is on a developer branch).

## Decision
**KC decision, 2026-12-11** ([D50](../open-questions.md)): **A** is the base, with **two beats** for the first meeting, the **softer napping line** and the **W1** strings; this doc's shorter keep subline and Grown row stand.
**PM decision, KC can override, 2026-12-11** ([D51](../open-questions.md)): **B goes to Stretch.** KC loves it, but on a phone it covers the neighbouring tile, needs a fade timer and a speaking queue, and several greetings on load start to feel naggy. A's voice toast (moment 9) is the taste of B for now. Revisit after KC plays A.
**Before the developer starts:** the A spec above goes into the style guide (voice bubble in §4, voice toast variant, gift-label flip ring, motion and reduced motion in §6, the two new tokens in `theme.css`, the icon table's 💛 = keep and 🌳 meadow, the Meadow note string).

## Spot-check (UI designer, 2026-12-11)
Build: branch `worktree-agent-ac860c0e2cd41803b` (4 commits on main, head 2127f65). Checked at 390×844, at 1280×800,
and at 390 with reduced motion, through keep → name → both beats, first gift, watering (Generous and Eager), short of
water, Grown, ready, put down roots, and their Meadow details. Napping wasn't reached in my save (the rule is unit-tested).
**Overall it matches the spec closely:** the bubble, the tail, the two beats (1.2s apart, together under reduced
motion), the halo, the head band note, the `New` pill, the stage rows (both one line at 390), the Care box and its
three states, the `🌳 The meadow` heading and rail icon, and the voice toast's layout all match §4, §5 and §6.

**Must fix before merge**
1. **The voice toast grows a stray speech-bubble tail.** The toast root gets the class `voice`, so the bubble's
   `.voice:first-child::before/::after` tail draws on it: a rose tail 26px from its left edge. On a phone it happens to
   point near the plot, but not at it; on desktop (bottom centre) it points at nothing. The spec has no tail on the
   toast. Fix: give the toast its own class (e.g. `toast-voice`) or scope the tail to `.voice-lines > .voice:first-child`.
2. **The gift label is cut off at 390 at the moment that matters.** A watered Generous plant shows
   `🎁 a bit of everything, extr…`, and it pushes `ripe in 9h 59m` onto two lines, right under "My next gift will be
   sweeter." The §4 flip spec and every mock use `Mixed` / `Mixed, more honey` (the friends-words before → after table:
   `Mostly honey` / `Coins & honey` / `Mixed` / `Mixed, more honey`). This build is what makes the flip a featured moment, so
   the label should ship with it. Small: `giftLabel` and its tests and snapshot. If the PM rules the shared set out of
   scope, the fallback is to let the chip wrap rather than truncate, never an ellipsis on the label that teaches watering.
3. **The name field's screen-reader label still says "Friend's name"** (name step and rename). W1 says `Their name`.
   One string, two places.

**Follow-up (fine to merge without)**
- **More info's `Generous: bigger harvest`:** wrong (it's crops from their seeds, sold for more), but it's one tap
  away and not new to this build. It belongs with the game designer's perk/seeds wording and More info's label column
  (answer 7, never mocked). Do both together next.
- **Toasts cover the bottom of a tall popover on a phone.** `+16 🍯 from Pip` and `💧 Pip is watered.` sit over the
  Care box's effect line for 4s, and after beat 2 `💛 Meet Pip` covers More info. It's toast placement, not new here, but
  the voice made the popover taller. Revisit with the bottom sheet.
- **A stray space before punctuation after a currency icon:** `more 🍯 .`, `(more 🍯 ).`, `gifts mostly 🪙  and 🍯`.
  It's the icon's inline spacing; trim it after the icon when punctuation follows.
- **The gift toast** reads `+16 🍯 from Pip`; the script table has `🎁 +16 🍯 from Pip`. A copy nit.
- **Their Meadow details replay the roots line with a halo** (and screen readers hear it again) right after the voice
  toast said it. Harmless; mark the line heard when the toast shows if it bothers in play.

**The developer's own calls**
- **No Undo on the watering toast:** agreed. The spec says no Undo; the a3 mock was wrong.
- **4px top margin on the voice column:** agreed. It's the mock's value, and the tail's tip just meets the head band.
- **The toast face is an emoji at `--icon-ui`:** agreed. `--icon-ui` is 28px, which is what the spec asks for; the real
  plant art can come with the art pass.
- **Invented `[PLACEHOLDER]` strings:** all fine as placeholders. "Collect a gift first" never shows (Care is hidden
  until watering opens); "They're staying here." and "They need a name." keep W1's no-"friend" rule; "All seats taken:
  the next to put down roots naps." reads well. The Eager note `Can't wait to grow · gifts mostly 🪙 and 🍯` fits one
  line at 390 and matches the Generous pattern. Lowercase "meadow" in Next step is consistent with W1 until #50
  (capitalise) is decided. List them in open questions for KC as usual.
