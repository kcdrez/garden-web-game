# Brief: desktop fit (play without scrolling on a laptop)

**Date:** 2026-12-11 · **For:** UI designer (options) · **Status:** Approved by KC (asked for ideas, feedback #42); options only, no build
**Links:** [KC feedback #42](../ui/2026-12-09-kc-feedback-l3.md#batch-5-2026-12-11-b-test-1-build-with-toast-placement-b-commit-d2b98eb) · [open question #30](../open-questions.md) · layout passes [L3](../ui/2026-12-09-layout-pass.md), [R2](../ui/2026-12-09-layout-pass-r2.md)

## Intent
KC: "i dont love the layout on desktop with the garden above and the info below. main issue is that you need to scroll on a laptop or other vertically smaller devices. i find my self scrolling down to see the hint then back up. id like to see some other ideas to solve this"

## Who and why now
Anyone playing on a laptop, KC included during test 1. Planting is the core loop: read the seed card, tap a plot. Today those two are a scroll apart, so every planting costs a scroll down and back.

## What success feels like
"I see my garden, my seeds and what the seed does at once, and my hand never leaves the garden."

## Constraints and out of scope
- Fits a 1280×720 window (about 650px of page under the browser bar) with the place rail and panel visible. Check 1366×768 and 1440×900 too.
- The phone layout does not change. No new components unless one replaces an old one.
- 2–4 options, one bold, each with what it costs to build; a recommendation. Mockups, not code.
- Out: theming, the place panel's contents, routing (#29).
