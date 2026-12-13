# Stack review: Catch, Route, Seek, and is a web game still right? (Devin, 2026-12-13)

Answers [the brief](2026-12-13-stack-review.md) (#131), for KC's D305 picks. Analysis only; no code changed. Numbers about phone frame rates are my judgement, not measured; the experiment at the end is what measures them.

**Recommendation in one line: stay on web and the current stack; if Catch or Seek feels stiff, add one canvas or SVG layer inside React (not Phaser, not an engine). Run the dew-drop experiment first.**

## A. Can the current stack deliver Catch, Route and Seek?

What the code is today (read, not guessed):
- **All state is one React tree.** `App.tsx` holds game state; a `setInterval` calls `tick` every 1 s, which sets `now` and re-renders from the top. Every action also does `JSON.stringify` to localStorage (`saveGame`). Fine for taps; wrong for a 60 fps loop.
- **No drag or pointer-move code exists.** Only `pointerdown` for outside-close. No `touch-action` rules, no pointer capture. Real-time input is new ground.
- **The bee and all motion are CSS keyframes** on an emoji (`bee-in`, `bee-route` in `garden.css`, `meadow.css`): fixed paths, started by a state change. Nothing is driven per frame.
- **Plants are inline SVG** (`PlantArt.tsx`, `art/plantBodies`), tinted per plant. Good for a few dozen; each is DOM nodes with masks.

| Shape | In current stack? | Where it strains | Cheap mitigation inside the stack |
|---|---|---|---|
| **Catch** (dew drop falls, slide the can under) | Yes, with one change | The 1 s tick re-render and React state per frame would jank; the drop needs a smooth fall and a can that follows a finger | Move the drop and can into a small component that runs its own `requestAnimationFrame` loop, writes `transform: translate3d` through a ref, and touches React state only once, at the catch (a result: early, on time, late). Pointer events with `setPointerCapture`; `touch-action: none` on the play area |
| **Route** (turn a mirror, slide a pot) | Yes, easiest of the three | Hit areas on a phone (small targets, fat fingers), and scroll conflicts while dragging | Snap-to-slot dragging with large targets, pointer events, `touch-action: none` only on the puzzle area. Beam as one SVG path recomputed on drop, not per frame |
| **Seek** (find the ladybug in the scene) | Yes | A scene with many moving things; many SVG plants plus a hidden mover. It is mostly tapping, so input is easy | Keep the scene mostly static; the ladybug is one transform-animated element; large tap area. Beyond about 50 animated nodes, one canvas layer |
| **The bee flying around** | Fixed paths yes; free flight is the strain | Today's keyframes cannot react to the player; a bee that follows or dodges needs per-frame code | Same rAF-outside-React pattern; transforms only (compositor, no layout) |

**Where the line is:**
- **Stay in the DOM** while there is at most one skill object in flight plus the bee, and the scene is mostly still. That covers all three picks.
- **Add one canvas layer** (plain `<canvas>` in a React component, no library) if you want particles (dew sparkle, a beam), many things moving at once, or a free-flying bee. Cost is small; React keeps all the UI.
- **Whole scene as a canvas** is not needed for these three. It would also throw away the SVG plant art and accessibility for little gain.
- **Phone caveats:** the artifact preview is an iframe; touch events and 60 fps on a mid-range phone are likely fine for transforms-only motion, but I cannot confirm it from here. Re-renders of the full tree at 1 Hz are already a risk on a phone ("the phone layout is clunky"); the rAF-outside-React rule avoids making it worse. Safe-area, address-bar resize and pinch-zoom need `touch-action` and a fixed play-area size.

## B. Candidates

| | Phone and private link | Saves | Dawn notifications | Server later | Reuse of `src/game/` | Team cost | Slice stays thin? |
|---|---|---|---|---|---|---|---|
| **1. Stay (DOM, CSS, React)** | Today's flow, one refresh | localStorage as is | Web push needs a service worker on a real HTTPS origin; **not possible from the artifact preview** (it is not our origin), so it waits for real hosting | Fits D2 as designed | 100% | Zero new learning | Yes |
| **2. React + canvas layer** (plain canvas, or PixiJS ~150-250 KB) | Same link, bigger bundle only with Pixi | Unchanged | Same as 1 | Same as 1 | 100% (it only draws state) | Small. Plain canvas: none. Pixi: one library to learn | Yes, one component |
| **3. Phaser inside the web app** | Same link; about 1 MB bundle; fine for the file limits | Unchanged, but Phaser wants to own state and scenes, so a bridge to React is needed | Same as 1 | Same | Rules reusable, but you would write a second UI in Phaser | Medium-high: two UI worlds, bridge code, agents must know Phaser | No: everything (UI, panels, text) is rebuilt or duplicated |
| **4. Web-exported engine (Godot)** | Heavy export (tens of MB wasm), slow first load, may exceed the artifact file limits and iframe rules | Own save API; localStorage via JS bridge | Weak on web; push still needs the browser side | Possible, awkward | About 0%: rules are TypeScript, the engine is GDScript or C#; a rewrite of 7.6k lines of rules | High: binary scene files and an editor the agents cannot read or diff well | No |
| **5. Native / app-first** (Capacitor wrap, or a mobile engine) | Loses the one-link refresh; needs builds, a developer account, TestFlight or APK for KC's phone | Fine (native storage) | Best: native push, dawn alarms | Fits, same as web | Capacitor: 100%; mobile engine: about 0% | Capacitor: medium, mostly later; engine: high | No for now |

**Reuse:** `src/game/` is about 7.7k lines of non-test code plus 61 test files, and it is pure: the only "window" hit is a local variable name in `pests.ts`, not the browser. It runs unchanged under options 1-3 and 5 (Capacitor), and on a server later. Only a different-language engine (4) throws it away.

**Recommendation: option 1, with option 2 as the planned escape hatch.** Neither costs a migration. Phaser buys little here: what Catch, Route and Seek need (a fall, a drag, a tap) is a few hundred lines in a React component, and Phaser would split the UI in two. An engine or a native app answers questions we are not asking yet.

## C. Is a web game still right?

- **What would make it wrong:** the dew drop feels sticky on a real phone even after the rAF fix (late touch response, dropped frames); the audience needs a daily dawn notification and that cannot be delivered (web push from our own HTTPS origin, which iOS only allows for an installed home-screen app); or friends and family will not find or keep a link and want an app store icon.
- **What would make it right:** one link, no install, instant updates, free to iterate, easy for KC's wife and friends to try. It matches "find the fun first": the cheapest place to learn whether doing an order is fun. Everything we would need to move later (rules, content, saves) stays portable.
- **My honest recommendation:** yes, web is still right for the slice and the alpha. Notifications are the one real web weakness; they are a later feature (wrap with Capacitor if needed, 100% reuse), not a reason to move now. Do not decide on native before the fun is found.

## The cheapest experiment (do not build yet)

**One Catch need, the dew drop, in the current stack, played on KC's phone from the private link.**
- **What:** one grown friend swells a drop on a leaf; it falls in about 1.5 s; KC drags the can under it with a finger; result is early, on time or late (smaller reward, never a fail). Drop and can live in one `DewCatch` component with its own rAF loop and ref transforms; React is told only the result. The rules side is one pure function from timing to a result.
- **Size: small** (roughly one component, one hook, one rules function, a few styles; no save change if the result only feeds the existing dew count). **Risks:** `touch-action` and scroll conflicts on the garden panel; frame pacing inside the artifact iframe; the 1 s tick re-rendering the parent while the loop runs (the component must not depend on `now`); tuning "feel" is subjective, so KC plays about 20 drops, not 3.
- **Stay if:** the can tracks the finger without visible lag, the drop falls smoothly, KC catches it on purpose within a few tries, the twentieth drop is still a little satisfying, and nothing scrolls or zooms by accident.
- **Look harder at moving (first try the canvas layer, then reconsider) if:** the drop stutters or the can trails the finger even with transforms-only rAF; KC cannot tell early from on time; or it only feels fine on desktop. Then repeat the same experiment with a plain canvas layer. Only if that also feels bad on the phone is the web itself in doubt (then Capacitor to test the native webview before any engine).

## Raised to Paige
- **Scope:** the slice should not include the free-flying bee; keep its fixed keyframe paths. Free flight is the main thing that would push us to a canvas.
- **Tradeoff:** notifications cannot be tested from the artifact preview at all; they need hosting on our own origin (a separate, later task).
- **Existing risk:** the full-tree 1 s re-render plus a full JSON save per action will be felt on a phone once real-time input lands; I recommend keeping skill components off `now` and off per-frame saves (no refactor needed for the experiment).
- **Not measured:** frame rate, bundle size and iframe limits are estimates; the experiment gives the first real numbers.
