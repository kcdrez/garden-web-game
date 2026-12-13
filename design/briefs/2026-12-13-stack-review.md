# Brief: stack review, and is a web game still right? (for Devin)

**Date:** 2026-12-13 · **For:** Devin (reviews) · **Status:** Draft, PM timing call, KC can override. The review is **not asked for yet**.
**Links:** [#131](../open-questions.md), D2 (stack), D304 (Option A), [Option A design](../proposals/2026-12-13-option-a-design.md)

## Intent
KC: "if we're going heavier on mechanics, pure JS/react/css might not be the right stack anymore. Paige should consider when to ask Devin for a review on tech stack and even if web game is even right anymore."

## When (PM call, KC can override)
- **Trigger: KC answers Option A questions 1 and 2** (which need shapes, and which three to test first). Those say whether we need real-time input and free movement (Catch, Route, Seek) or mostly taps (Make, Give up). Before that the question is too vague to answer.
- **Not blocked on** the other picks (temper setting, goals, caps): they don't change the interaction tech.
- **Order:** KC's picks, then Devin's review (short), then Paige scopes the slice with the stack answer in hand. A change is cheapest before the slice is built; it must never be decided after.
- **Skip or shrink** if KC's picks are tap-heavy (Make, Give up, Keep company): then the review is "current stack is fine, confirm" and one paragraph.

## Questions for Devin (decision-oriented; answer in about 1 page)
**A. Can the current stack (Vite, TypeScript, React, CSS, DOM) deliver the shapes at acceptable feel?**
1. Catch (a falling drop, timing), Route (bend a beam, slide a pot), Seek (find a ladybug in the scene): which are fine in DOM/CSS animation, which strain it, and why (frame pacing, hit areas, many moving things, the bee flying around)?
2. Real-time input on a phone: touch drag, latency, scroll conflicts, 60 fps on a mid-range phone in the claude.ai artifact preview.
3. Where is the line: "stay in DOM", "add one canvas layer", "the whole scene is a canvas"?

**B. Candidates, at a high level** (not a deep bake-off): (1) current stack as is; (2) React for the UI plus a canvas or PixiJS layer for the scene; (3) Phaser (or similar) inside the web app; (4) a web-exported game engine (e.g. Godot or Unity web export); (5) native or app-first (e.g. Capacitor, or a mobile engine). For each, one line each on:
- **Phone testing and the private preview link:** can KC still refresh one link on his phone? Bundle size, load time, the artifact's file limits.
- **Saves:** does the localStorage plan survive (or what replaces it)?
- **Dawn notifications:** web push vs native; what each needs.
- **A later server and neighbourhoods:** fit with server-authoritative time (D2 direction).
- **Reuse of the pure TypeScript rules in `src/game/`:** how much survives untouched.
- **Cost for this team:** build effort and agent token cost (the agents read and write code; an engine with its own editor or binary formats is costly), plus how much new to learn.
- **KC's preferences:** small scope, find the fun first. Which option keeps the slice thin?

**C. Is a web game still right? (separate question, answered separately)**
4. What would make a web game wrong (e.g. skill needs that feel bad at 30-60 fps in a browser; notifications that don't land; needing app-store presence for the audience)?
5. What would make it right (instant sharing by link, no install, cheap iteration, friends and family alpha)?
6. **Recommend the cheapest experiment that answers it before any migration**, e.g. one Catch need (the dew drop) in the current stack, played on KC's phone, one small task. Say what result would mean "stay" and what would mean "move".

## What success feels like
KC reads one page and can say "stay", "add a canvas layer", or "try X", with the reason, without a deep dive into code.

## Constraints and out of scope
No migration, no code changes, no prototypes built by the review itself (it only recommends the experiment). No monetization, no art look. Keep it short.
