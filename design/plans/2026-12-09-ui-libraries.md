# UI libraries: should we use some to cut custom components? (2026-12-09)

**Question (KC, 2026-12-09):** are there UI libraries we should use to reduce custom components?
(1) alerts, toasts, confirm dialogs, popovers/tooltips; (2) utility components like inputs, buttons,
toggles/switches, tabs. "Basically anything to reduce our custom components with predefined ones."
**Scope:** research and recommendation only. Nothing installed, no code changed. Goes to the PM.
**Constraints:** Vite + TS + React 19 (D2, D28), no Tailwind; the look is D30 "Storybook hybrid"
(`design/ui/style-guide.md`, `src/theme.css`), so a library must take our tokens fully (ink
outlines, sticker shadows, our fonts) and later dark mode. Future: app port, server, push.

## 1. Inventory: what we have today (`src/ui/`)
| Piece | Where | How it works today | A11y gap today | Style guide / layout pass wants |
|---|---|---|---|---|
| Toast | `Toast.tsx`, `useToast.ts` (~15 lines) | one message, CSS fade 2.6s, ok/error | **no `aria-live`/`role="status"`**: screen readers never hear it | ink pill, **Undo** button, 4s (§4) |
| Confirm | `window.confirm` in `useGame.ts` (reset), `gardenActions.ts` (dig up), `potActions.ts` (dig up herb), `friendActions.ts` (let it stay, graduate) | native browser box | fine, but off-brand | **"Never native `confirm()`"**: Dialog only for Reset (focus trapped); dig up = inline two-step; undoable things = Undo toast |
| Tooltips | `[data-tip]` CSS `::after` in `style.css` (resources, herbs, pots, locked tiles, rest switch, harvest buttons); a few native `title=` | hover only | not keyboard- or touch-reachable, not announced | "nothing is hover-only (touch first, app port later)"; layout pass replaces most with words on buttons |
| Tab nav | `panels/TabNav.tsx` | buttons with `.selected` | no `role="tablist"`/`aria-selected`, no arrow keys | layout pass L1/L3: **tabs go away**, replaced by a place rail (a nav list with `aria-current`) |
| Kind tabs | `common/KindTabs.tsx` | buttons with `.selected` | no selected state for AT | wrap, no sideways scroll; a single-choice group |
| "Switch" | `mothers/RestSwitch.tsx` | two `aria-pressed` buttons in a `role="group"` | OK | labelled **"💧 Drink \| 🌙 Rest"** segment, ✓ on chosen, inside her details |
| Buttons | native `<button>` + CSS (`BuildButton`, etc.) | fine | fine (focus ring in CSS) | primary/secondary/danger stickers, all CSS |
| Inline details | `PotInfo`, `FriendInfo`, `WhoRests`, `WellMothersRow` (`aria-expanded`) | rendered under the garden | no focus move on open/close | **popover beside the tile** on desktop, **bottom sheet** on phone (L3) |
| Inputs | none (no text inputs, selects, sliders) | — | — | none planned |

**Read:** category (2) (buttons, inputs, switches, tabs) is native HTML plus our CSS, and the design
removes the tabs. A library would add nothing there. Category (1) is where the hard parts are, and
mostly it's work we haven't built yet: popover, sheet, dialog, and the Undo toast. Each needs focus
handling, Esc, outside click, return focus, positioning, and live regions. That's the code worth not writing.

## 2. Candidates
Versions, dates and downloads from the npm registry, 2026-12-09
(`registry.npmjs.org/<pkg>`, `api.npmjs.org/downloads/point/last-week/<pkg>`). Sizes are bundlephobia
min+gzip of the **whole package** (`bundlephobia.com/api/size?package=<pkg>`); tree-shaken imports are
smaller. Feature notes are from each project's docs (radix-ui.com/primitives, base-ui.com,
react-spectrum.adobe.com/react-aria, headlessui.com, ark-ui.com, floating-ui.com,
sonner.emilkowal.ski, react-hot-toast.com) as of my knowledge, not re-read today.

| Library | What | Headless? | Size (gz) | A11y | Maintenance (latest, weekly dl) | Fit |
|---|---|---|---|---|---|---|
| **Radix Primitives** (`radix-ui` umbrella, or `@radix-ui/react-*`) | Dialog, AlertDialog, Popover, Toast, ToggleGroup, Tabs, Tooltip… | **Yes**, `data-state` attrs to style | per primitive: Popover 23.7, Dialog 13.9, AlertDialog 14.1, Toast 12.7, ToggleGroup 8.1, Tabs 8.8 (shared internals; together roughly 35–45 [estimate]) | strong: focus trap/return, Esc, roving focus, live region toasts | 1.8.4, 2026-12-07; ~30M/wk umbrella, ~100M/wk dialog | **Best fit.** Has every piece we need, `asChild` keeps our `<button data-action>`; Popover does collision flip ("open on the side with room") |
| **Base UI** (`@base-ui/react`) | same set as Radix, plus Toast with stacking/actions | Yes | 162.5 whole pkg (tree-shakes) | strong | 1.9.0, 2026-10-09; ~34M/wk (old `@base-ui-components/react` is deprecated) | **Equal alternative.** From the Radix/MUI people, newer. Pick it if the PM prefers it; APIs are close |
| **React Aria Components** (Adobe) | everything incl. touch-aware press, i18n | Yes | 276.6 whole pkg (tree-shakes, but heavier per piece) | best in class, incl. mobile screen readers | 1.23.0, 2026-12-02; ~9M/wk | Good but heavier and more API to learn for our 4–5 pieces |
| **Headless UI** (Tailwind Labs) | Dialog, Popover, Tabs, Switch, Menu | Yes | 61.5 | good | 2.2.10, 2026-04-07 (8 months idle); ~10M/wk | No Toast, no AlertDialog; slower releases; Tailwind-oriented docs |
| **Ark UI** (Chakra team, Zag state machines) | big set incl. Toast | Yes | 290.9 whole pkg | good | 5.40.1, 2026-11-23; ~1.6M/wk | Fine, smaller community; no reason to prefer it over Radix |
| **Floating UI** (`@floating-ui/react`) | positioning + interactions only | Yes | 30.1 (`react-dom` part 9.1) | partial: you build focus/ARIA yourself | 0.27.20, 2026-07-11; ~38M/wk | Radix Popover already uses it inside; alone it leaves us writing the popover |
| **sonner** | toasts only, action button, `unstyled` mode | Mostly (unstyled option) | 9.2 | live region, pause on hover | 2.0.8, 2026-08-09; ~62M/wk | Good, but a second dependency when Radix Toast covers it |
| **react-hot-toast** | toasts only | Partly (headless hook) | 4.7 | live region | 2.6.1, 2026-09-16; ~5M/wk | Smallest; Undo action is DIY |
| **MUI** | styled kit (Material) | No | 160.4 | good | 9.6.0, 2026-11-23; ~16M/wk | **Skip.** Material look; we'd fight it into stickers |
| **Mantine** | styled kit | No | 199.5 | good | 9.9.0, 2026-12-04; ~4M/wk | **Skip.** Own look + PostCSS setup |
| **Chakra UI** | styled kit | No | 323.0 | good | 3.38.0, 2026-11-03; ~2.5M/wk | **Skip.** Heaviest, own theme system |
| **shadcn/ui** | copy-in Radix + Tailwind code | (Radix underneath) | n/a | Radix | — | **Skip.** Needs Tailwind; we'd strip its styles and be left with Radix anyway |
| **Native HTML** (`<dialog>`, `popover` attribute, CSS anchor positioning) | browser-built dialog/popover | Yes | 0 | `<dialog>.showModal()` traps focus, Esc, top layer | — | `<dialog>` is a fair option for the single Reset dialog. Anchored popovers rely on CSS anchor positioning, which I could not confirm is in every engine we need [verify]; React wiring is DIY |

## 3. Recommendation
**Adopt one dependency: Radix Primitives** (the `radix-ui` package; reason: *accessible focus, keyboard
and ARIA behaviour for overlays we'd otherwise hand-write*). Use only the overlay pieces, styled
entirely with our tokens through `data-state` and our class names. **Skip** styled kits, shadcn, a
tooltip library, and anything for buttons/inputs/tabs/switches.

| Today / coming | Replace with | When | Size |
|---|---|---|---|
| Plot / friend / mother details under the garden | **Popover** (desktop ≥1024) + **Dialog** styled as the bottom sheet (phone); same content component inside both | with the L3 layout build (if KC picks L3; L1 needs only Dialog for the phone sheet) | small–medium, and it's where most of the saving is |
| `window.confirm` for Reset | **AlertDialog** (focus trapped, Cancel + danger, per style guide) | any time; small | small |
| `window.confirm` for dig up / let it stay / graduate | dig up: inline two-step (style guide, no library). Let it stay / Graduate: **design question**, Undo toast or AlertDialog | when the designer specifies | small |
| `Toast` / `useToast` | **Toast** (live region, pause on hover/focus, Undo action) | when Undo lands | small; `say()` API stays |
| `RestSwitch`, Harvest-to segment, `KindTabs` | **ToggleGroup** (single), arrow-key roving focus, `aria-pressed` | optional, with the layout pass | small |
| `TabNav` | nothing: L1/L3 replace tabs with a rail (`<nav>` + `aria-current`). Radix **Tabs** only if tabs survive | — | — |
| `data-tip` tooltips | no library. Hover-only conflicts with "touch first"; the layout pass moves meaning into button words and details. Where an explanation must stay, use a tap-to-open **Popover** (already adopted) | with the layout pass | — |
| Buttons, inputs, switches | keep native + CSS | — | — |

**Migration order:** (1) AlertDialog for Reset (proves the styling path, tiny); (2) Popover + sheet
Dialog with the layout-pass details work; (3) Toast when Undo is built; (4) ToggleGroup if wanted.
**Total cost:** about 35–45 kB gzip added [estimate; measure with `vite build`], one dependency, and
no big-bang refactor, since each piece lands with the feature that needs it. **Code removed today is small**
(~15 lines of toast, 5 `confirm` calls). The real saving is the several hundred lines of focus,
positioning and ARIA code we won't write for the popover, sheet, dialog and Undo toast.
**Independent of any library:** add `role="status"` (`aria-live="polite"`) to today's toast. One line;
it's an a11y bug now.

## 4. Risks and tradeoffs
- **Portals and our CSS.** Radix renders overlays in a portal at `<body>`; rules scoped to `#app`
  (e.g. `#app button:focus-visible` in `style.css`) won't reach them. Either set the portal
  `container` to `#app` or move those rules to a shared class. Small, but do it on day one.
- **Click-through test selectors.** The play-test plan clicks `data-action` attributes; `asChild`
  keeps our own `<button data-action=…>` as the trigger, so selectors survive.
- **Popover vs a ticking page.** The UI re-renders every second; Radix keeps open state in React, so
  it won't flicker (that's why native `title` tooltips vanish today). Make sure the open state and
  anchor survive re-renders: stable keys on tiles.
- **App port.** A web-view port (e.g. Capacitor) keeps all of this. A React Native port would
  replace every DOM library anyway (Radix, Base UI, React Aria alike), so no option makes that cheaper.
  Server, accounts, push: no effect. Dark mode: unstyled, so it follows our tokens.
- **Vendor risk.** Radix had a slow patch in 2024–25 but is releasing actively (1.8.4 on
  2026-12-07). Base UI is the drop-in-shaped fallback if that changes; the surface we'd use (5
  primitives) is small enough to swap.
- **Scope creep.** Adopting a library is not a reason to restyle or rebuild working pieces. Each
  primitive comes in only with the feature that needs it, per the layout-pass build order.
- **Open for the UI designer:** Popover, Sheet and Undo toast specs (motion 160ms fade + 4px, sheet
  260/200ms, toast 4s) map onto Radix's `data-state` open/closed animations; no new visual decisions
  are needed from the library, but the designer should confirm the sheet-vs-popover breakpoint
  (layout pass says 1024px).

## Decision
**Pending (PM).** Recommendation: adopt Radix Primitives for overlays only (Base UI as equal alternative);
skip styled kits and anything for buttons/inputs/tabs/switches/tooltips.

## PM review (2026-12-09)
**Verdict: yes to Radix overlays, but only as each overlay arrives, and not as its own piece of
work.** The research is sound. Two things I agree with most: nothing for buttons, inputs, tabs or
switches, and no tooltip library ("touch first" means nothing should only work on hover). Styled
kits are out for good: they fight D30. A library on its own changes nothing KC can feel, so it's
never worth a commit by itself. It earns its place only inside a feature KC wants to play.

**Timing (PM decision, KC can override; logged as D31):**
- **Now, whatever else happens:** add `role="status"` to today's toast. It's a one-line a11y bug
  fix and belongs to the developer. It doesn't need the library.
- **If KC picks L3:** Radix **Popover only**, inside the layout pass's "before test 1" slice
  (desktop popover beside the tile). Test 1 runs on desktop, so the phone sheet (Dialog) waits
  until after test 1, as the layout pass says. Stop rule: if the popover and library setup take
  more than one commit plus fixes, stop and re-scope. Don't drift into the rest of the migration.
- **If KC picks L1:** nothing before test 1. A side inspector is a plain panel with no overlay.
  Dialog arrives with the phone sheet after test 1.
- **After test 1, with the features that need them:** Dialog as the phone sheet, AlertDialog for
  Reset, Toast with Undo, and ToggleGroup only if the Drink/Rest switch needs arrow keys.
- **Base UI vs Radix:** Radix. The APIs are close, so this is a coin flip, and Radix is the one
  the developer has mapped. Not worth KC's time.

**Conditions:**
1. Measure the real size with `vite build` on the first adoption, before and after. If it's over
   ~45 kB gzip for Popover alone, come back to me.
2. **Portals:** the tokens live on `:root` in `theme.css`, so portalled content gets them. Only the
   `#app`-scoped rules (focus ring, `style.css:282`) break. Move those to a shared class, or set the
   portal container to `#app`, in the same commit.
3. **Tap count must not get worse.** The layout pass promises "click another plot to move it".
   With Radix's outside-click, that second click must close the first popover *and* open the new
   one in one tap. Use `modal={false}` and check it with Playwright. If it takes 2 taps, that
   breaks L3's tap table.
4. Focus goes back to the tile on Esc or ✕. The popover never steals focus from an Undo toast.
5. The `data-action` click-through selectors keep working through `asChild`. The tester checks this
   in the test 1 run.

**What the plan missed: replacing `window.confirm` for Let it stay and Graduate.** This is an
experience question, not a library question. My view: **neither should ask "are you sure?"**
- **Let it stay** is the heart of B+ ("plants that feel like friends"). It's also feeling 1 in
  test 1 ("is it a real choice?"). Right now a grey browser box asks if you're sure at the very
  moment you make a friend. That's a speed bump, and it signals danger. It's also inconsistent:
  Sell, Bees and Notes sit next to 💛 in the harvest choice and don't ask.
- **Graduate** is a milestone, not a loss. She keeps giving, so it fails the style guide's
  "irreversible *and* costly" test for a Dialog.
- **Recommendation:** act at once and show an **Undo toast** ("💛 Pip stays · Undo", "🎓 Pip
  joins the mothers · Undo"). Undo is cheap in our design: state is a value and timers are
  timestamps, so undo = restore the state from before the action. That fits the no-punishment
  promise better than a gate does. The game designer may want a warmer "she has a name now" moment
  later. That's their call, and it's separate from removing the gate.
- **Accessibility catch:** an Undo button that disappears after 4 s is hard to reach by keyboard
  and screen reader in time (WCAG 2.2.1, timing). Pause on hover and focus (Radix does this), let
  the toast stay until the next action, or give action toasts a longer time. UI designer to set
  this. Let it stay has no other way back, so this matters more there than for harvest.
- The **dig-up** confirms become the style guide's inline two-step. No library needed. Reset gets
  the AlertDialog.

**Questions for KC:**
1. **L1 or L3?** This decides whether any library comes in before test 1. *Rec: L3 (UI designer's
   rec), so Radix Popover comes with it.*
2. **Remove the "are you sure?" box from Let it stay and Graduate, replaced by an Undo toast?**
   *Rec: yes. Build it in test 1 as one small commit after step 6, because the box sits right on
   feeling 1. It can use our own toast plus the `role="status"` fix. Radix Toast can replace it
   after test 1.* If you'd rather not grow test 1, keep the native box, and tell us after the play
   test whether it took the shine off keeping her.
3. **OK to add a UI dependency at all?** It would be the first runtime dependency besides React.
   *Rec: yes, overlays only, each with the feature that needs it. Never a styled kit.*

**Logged: PM decision, KC can override (D31):** add the `role="status"` toast fix now. Adopt Radix
overlay primitives only as the features that need them arrive. With L3, Popover comes before
test 1 and the rest after. With L1, nothing before test 1. Never a styled kit, a tooltip library,
or a library for buttons, inputs or tabs. KC's open questions (layout option, the confirm boxes,
first dependency) are logged as #28.
