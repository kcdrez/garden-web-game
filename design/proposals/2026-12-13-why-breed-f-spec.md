# Why breed, Option F: spec for Devin (Desireé)

Brief: [why-breed-f](../briefs/2026-12-13-why-breed-f.md) · Proposal: [why-breed](2026-12-13-why-breed.md) (F = ghost + B + C, D318). Throwaway slice, all `[PLACEHOLDER]`.
Not a new mechanic: it makes the existing pollen path deliberate and readable, then gives the child a place to land.

## 1. The explicit gesture (two steps, Space/E only)
Nothing happens on walking or arriving (D319). Both steps are an action press, so walking past a glowing friend cannot breed.
1. **Carry:** Space/E at a **glowing** friend (no call to answer) picks up their pollen. The hint reads "Space or E: carry Corn's pollen". Already built (`takePollen`); change only the hint.
2. **Give:** walk to a different glowing friend. **Standing there shows the ghost card** (section 2) and the hint "Space or E: make Little Corn". Space/E confirms. Walking away just hides the card; pollen stays carried. `givePollen` is only called from the confirm press.
- **Put it down:** Space/E at the same friend you took from (or a non-glowing one) drops the pollen with "Pollen set down." Nothing lost, no timer.
- Tap on a friend walks there and shows the card; a second tap or Space/E on the spot confirms (tap acts at the destination, D319).
- First-timer path: a glowing friend wears a 🌼; the hint says what the press does. No tutorial text.

## 2. Ghost preview (before committing)
- A small card above the target friend, one glance: **face** (look emoji, drawn faded/translucent), **personality tag** as the existing voice icon + one word ("calm", "loud", "cool", "easy": placeholder words for stoic/panicker/sulker/patient), **name** "Little Corn". Plus a half-line of history: "Corn's face, Radish's calm."
- The ghost also shows faded on the free cell where the seedling would grow (`freeCell`).
- No numbers, no odds: the result is exactly what the card says (look from the pollen friend, personality from the target friend, as `makeChild` does today).
- Order is a choice: pollen from A to B gives A's look and B's personality. Swapping gives the other child; the card makes that visible. No hidden best pick.

## 3. The meeting book
- **Where:** a small book button (📖) in the header next to the tool; opens a panel over the field. It is also visible as a thin strip? No: one button only. Never blocks play.
- **Look:** a grid of silhouettes: 6 looks (columns, the six starting emojis) x 4 personalities (rows). 24 cells, grey outline of the emoji; the 6 starting friends are already filled. No counts, no "6/24".
- **Fills:** when a child **sprouts to a friend at the next morning**, its cell fills with the face, name beneath, and a gentle pulse. A cell that matches a ghost you are previewing glows softly ("new!") so the player can aim: the card shows a small 📖 star if this child would be new to the book.
- Saved with the visit save key (`juggleTendStore.ts`). Playtest judges whether 24 feels like a checklist; fallback is 6 x 2 for the slice.

## 4. History, small want, morning line
- Each child stores `history` ("Corn's face, Radish's calm"), `want` (a friend id: the nearest friend of the child's own personality that isn't a parent, else the look parent) and `met` (bool).
- **Want:** the child glows softly with a 💬. Space/E at the child with free hands carries "hello from Little Corn" (replaces pollen; one gift carried). Space/E at the wanted friend delivers it: both say a line, `met` true. Optional, only in spare time, no call, no timer.
- **Morning (arrival):** the morning note says one line from the newest child only: "Morning. Little Corn joined: '<line>'". Day-end stays 3 lines; the end text only gets "Something small is growing." (unchanged). A met child's next morning line uses the "met" line instead (the child may speak at the morning after being met, once).
- Lines (placeholders, max 12 words each; `{w}` = wanted friend, `{p}` = parent):
  - **Panicker:** arrive "I'M HERE! Is this the garden?! It's so BIG!" / "Hi hi hi! Are you {p}'s friend too?!" · want "Can I meet {w}?? Please please!" · met "I MET {w}!! Best morning EVER!"
  - **Stoic:** arrive "...hello." / "Mm. {p} said you were kind." · want "...would like to meet {w}." · met "Met {w}. Good."
  - **Sulker:** arrive "Hmph. Another new place." / "I suppose it's nice here." · want "Not that I care, but... {w}?" · met "{w} was fine. Don't tell anyone."
  - **Patient:** arrive "Hello. Lovely to be here." / "{p} sends their love, I think." · want "Whenever you like, I'd love to meet {w}." · met "{w} was lovely. Thank you for walking me."
- Unmet want is never mentioned as a failure; it keeps showing 💬 and the same want line. Nothing lost.

## 5. Art for Arthur (list only)
Ghost card (translucent face, tag, 📖 new star); faded seedling ghost on the grass cell; 🌼 pollen badge and carry state; 💬 want glow; book button and panel; book silhouette cells (24) and fill pulse; 6 look silhouettes.

## 6. Devin batches (existing JuggleTend files)
- **Batch 1, gesture and ghost (small):** `juggleTendRules.ts` (give only on confirm, drop-pollen, hint state), `juggleTendBreed.ts` (`previewChild(g, id)`, shared with `makeChild`), `juggleTendView.ts` (hint text, ghost view data), `JuggleTendCell.tsx` (card), `juggleTend.css`. Add `history` to `Friend`. Tests: none (idea phase), typecheck only.
- **Batch 2, book and child life (small-medium):** `juggleTendGarden.ts` (`book`, child fields), `juggleTendStore.ts` (save book), new `JuggleTendBook.tsx` + button in `JuggleTend.tsx`, `juggleTendDay.ts` (`nextDay` adds the morning line, fills the book), `juggleTendWorld.ts` (lines and personality words, `hello` carry), want/delivery in `juggleTendRules.ts`.

## 7. KC's playtest should judge
- Did you breed only on purpose, never by walking past? Could you do it unaided in two steps?
- Did the ghost make you choose a pair ("I want a calm one that looks like Corn")?
- Did the book pull you into spare time, or read as a checklist/another task?
- Did the child feel like someone (history, want, a morning line), and did the day-end stay light?

## Decision
Pending (spec only; Option F approved as D318).
