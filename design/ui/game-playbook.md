# Game playbook (for Arthur)

Read before any layout, wireframe or spot-check. Only what the running game doesn't show. Kept by Paige (first draft
2026-12-12). Arthur proposes edits to Paige; he does not edit it. "Pending" = not decided. Links, not copies.
Current state: [pick-up-here](../pick-up-here.md), [backlog Now](../backlog.md).

## The game
A cozy, real-time garden game in the browser. Plants are **friends**: you pair two to get a seed, a seed becomes a
sprout and grows through stages (real time, no ticking chores), the friend has a personality, a look and a lean, and
they give you dew or nectar. Nothing dies, nothing punishes; players return because something is ready. Heart: plants
that feel like friends, and watching them grow. The slice today is one small place and a handful of friends, with
placeholder timings ([D266](../open-questions.md)).

## The places
**One scene, two zones** ([D280](../open-questions.md)), **stacked: Nursery band on top, Garden bed below** ([D283](../open-questions.md); side by side is rejected): a **Nursery** area where a friend grows, from pod to bloom, and a
**Garden** area for bloomed friends. No separate screens, no navigation between them; the dock card works as now.
- **Built (part 1):** titled Nursery over Garden; a bloomed friend waits in the Nursery with "Ready: move", Move goes to the first free of 12 Garden spots (3 columns). Pests never touch a bloomed friend. **Not built:** locked / "Take a seed" empty Nursery places, the per-spot ladder.
- **Meadow is dropped** from screens ([D275](../open-questions.md)). Code names (`mothers`, `meadow`) stay
  ([D276](../open-questions.md)); don't show them.

## Flows, in order
1. **First minute:** the master gardener offers three old plants (elders); you pick one and get its seed. It is
   **fast on purpose** (sprout 3 s, blooms 6 s after you name it): a pride beat in about 3 minutes
   ([D210](../open-questions.md), [D279](../open-questions.md)). Gardener lines are in `src/game/content/firstFriend.ts`.
2. **First friend:** name them, they bloom, the bee asks who to visit; you pair and the next seeds come. The unpicked
   elders wait with a bundle and the condition written on it; one gives its gift when a child of theirs blooms
   ([D243](../open-questions.md)). Spots arrive at the 5th pairing ([D210](../open-questions.md)).
3. **Friends 2-3:** much slower (sprout 15 s; stages 20-40 s, then 30-60 s). This is where the player first has time
   to fill: tending, gathering, naming. Timings are placeholders.
4. **A typical check-in:** open, see who is ready, tend a pest, gather dew/nectar, name or move a bloom, pair the bee
   again, close. A return after 4 h notes a return; after 24 h a huff (no penalty).

- **Walk-and-tend test (throwaway, [D314](../open-questions.md)):** you carry plants and seeds; several friends call at once (cap 3 showing); not part of the main game.
- **Juggle slice keys/breeding (D318-D319):** Space/E is the action key (pick up or give); passing a cell does nothing. Coming (F): a ghost preview of the child, a meeting book of friends met.
  - **Juggle revision ([D316](../open-questions.md)):** a ~2-minute day with 6 plants; the end card lists who still waited. Breeding is a gift: a helped friend glows, tap it, carry the gift (shown in hand) to a second glowing friend, a bee comes, a seedling sprouts in a free cell. No nursery, box or sprigs there. Art cues needed: glow on valid targets, gift in hand, bee, sprout hint, a clear droop for quiet friends (batch 3).

## Stage ladder and what you do at each
Pod, pollinating, Seed, cracking open, Sprout, stretching, Leafling, growing, Bud, opening, Bloom
([D267](../open-questions.md); words placeholder). The pill shows noun + time; the card shows `action -> next noun`.
- **Lean ask:** a friend asks sun or shade once; the answer sets what they give (shade: dew, sun: nectar). Missing it
  costs nothing: **Open-handed** and **Settle later** ([D273](../open-questions.md)).
- **Pest:** at most one per stage, cap 3 per friend, the same away or here ([D264](../open-questions.md)). The card shows
  both outcomes up front plus a first-time-safe note. **Tend** sends the one helper (busy about 10-15 s, tending only
  restores normal pace) or **Ignore it**, which leaves a mark of what they lived through ([D265](../open-questions.md),
  [D279](../open-questions.md)). An untended pest goes when its stage ends.
- **Can (watering can):** a small honest speed, once per stage per friend, costs dew; it **can bite** (a fixed,
  visible smaller wait) ([D268](../open-questions.md)). Once used or empty it stays **disabled with its reason**, not hidden ([D290](../open-questions.md); #122 pending). Numbers are placeholders.
- **Naming:** at Sprout you name them ("ready to name"); some pieces of copy still say "sprout" (small leftover).
- **Bloom, then move to the Garden zone:** Move takes the first free Garden spot (12 spots, placeholder); pests only touch growing friends in the Nursery ([D284](../open-questions.md)). A bloomed friend waits in the Nursery until moved; whether waiting friends count for unlocks, and auto-move, are pending ([#120, #121](../open-questions.md)).

## Unlocks and what is HIDDEN
- **Friend 2's first flower opens dew and nectar** (chips, jar buttons, dish, guest book); **friend 3 reaching the Leaves stage opens the lean ask** (the ask runs from the leaves to the bloom; PM call, KC can override) ([D281](../open-questions.md)). Hidden until then; once opened never re-hidden. The reveal is quiet: chips appear plus a toast. Friend 1 gets dew/nectar Open-handed once open; Settle later only after leaning opens.
- **Elders only give a seed**: no jars, dishes or lean on them ([D282](../open-questions.md)).
- **The first friend is fast on purpose** and shows no early choices to hide; teaching is the gardener overlay's job.
- **Not built yet, don't draw as live:** the lens (dew sink; options pending, #125), the bee's second task (#124), the bee's tasks and icons ([D270](../open-questions.md)),
  neighbors-only gifts, other pest kinds, a second helper, the wish and butterfly.
- Nectar is spent at the **nectar table**: one dish, one friend, a guest visits; about 3 guests first
  ([D271](../open-questions.md)).

## Screens that exist today ([D274](../open-questions.md), layout B2)
- **Top bar:** garden name, then chips for **dew**, **nectar** and the **guest book**; no separate title row.
  Chips appear only after the unlock above.
- **Scene (one, built):** stays visible while you act; the bee flies and bees are tappable (pop-over: name, knack, state, time left, a voice line and a mood line, [D291](../open-questions.md)); two zones, Nursery over Garden ([D280](../open-questions.md)).
- **Speech bubble:** one tail, centred on desktop; opens below the plant from the second Garden row (assumes 3 columns, [D292](../open-questions.md)); zone titles match in size.
- **Docked right column (desktop):** the friend card (name, stage pill, lean, pest, tend/Ignore it, can, gather, dish,
  move). On **phone** the same card is a popover over the scene instead of a column.
- **Gardener overlay: planned, not built** (bottom-centre, [D278](../open-questions.md); two kinds, flavour and tutorial; rules pending, #123). Until it exists the gardener row is dropped, so gardener lines have no home yet.
- **Buttons have three states:** enabled, disabled with a reason, hidden; no click may error ([D272](../open-questions.md)).
- Placeholder art and words stay unpolished unless an action is blocked (standing rule, D215).

## Words
- **In use:** friend, Nursery, Garden, dew, nectar, jar, lean, tend, Ignore it, can, guest book, nectar table, Open-handed,
  Settle later, the stage words above, Rooted (D127), they/them for plants and bees (D269).
- **Dropped:** Meadow on screens ([D275](../open-questions.md)); "mother" on screens; unfurling, Germinating, Young plant
  for stages ([D267](../open-questions.md)); coins and honey as the loop currency (paused, [D268](../open-questions.md)).
- **Pending:** the word for the dish line (the old "draws"; Arthur picks); the nectar table's final name; the gardener's fragment and a "Nursery panel" line still use old copy.
