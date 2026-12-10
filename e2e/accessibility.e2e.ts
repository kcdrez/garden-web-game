import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { DESKTOP, PHONE, SMALL_PHONE, freshGame, jump } from './helpers';

// Automated axe scans of the days 1–10 screens at phone and desktop sizes, plus the checks scanners miss:
// tap targets, focus rings, and reduced motion.

/** Known, logged findings left out of the scan so new ones stand out. Remove a rule here when its bug is fixed. */
const KNOWN_RULES = [
  'label-content-name-mismatch', // bug #196: currency items' labels don't contain their visible text
];

async function scan(page: Page, screen: string): Promise<void> {
  await page.waitForTimeout(400); // let pop-in fades finish, or axe measures half-faded colours
  const result = await new AxeBuilder({ page }).exclude('.dev').disableRules(KNOWN_RULES).analyze();
  const found = result.violations.map((v) => `${screen}: ${v.impact} ${v.id} (${v.nodes.length}) ${v.nodes[0]?.target.join(' ')}`);
  expect(found, found.join('\n')).toEqual([]);
}

async function scanAll(page: Page): Promise<void> {
  await freshGame(page);
  await scan(page, 'fresh garden');
  await page.locator('[data-action=kind-sign]').click();
  await scan(page, 'sign card');
  await jump(page, 'goingToSeed');
  await scan(page, 'garden after Soil 2');
  await page.locator('.bed [data-action=plot-details]', { hasText: 'Ready' }).click();
  await scan(page, 'ready sunflower details');
  await page.keyboard.press('Escape');
  for (const place of ['Well', 'Hive', 'Almanac']) {
    await page.locator('[data-action=tab], [data-action=place]', { hasText: place }).first().click();
    await scan(page, place);
  }
  await jump(page, 'keptFriend');
  await scan(page, 'kept friend');
}

test('axe: no violations on the day 1–10 screens at 390', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await scanAll(page);
});

test('axe: no violations on the day 1–10 screens at 1280', async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  await page.goto('/');
  // Desktop has no tab bar: the rail's place entries take its job.
  await scan(page, 'fresh garden 1280');
  await jump(page, 'goingToSeed');
  await scan(page, 'garden after Soil 2 1280');
  await page.locator('.bed [data-action=plot-details]', { hasText: 'Ready' }).click();
  await scan(page, 'ready details 1280');
});

test('tap targets are at least 44×44 at 360 (style guide §4), counting invisible hit areas', async ({ page }) => {
  await page.setViewportSize(SMALL_PHONE);
  await page.goto('/');
  await jump(page, 'goingToSeed');
  const tooSmall = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('button, a, input')]
      .filter((e) => !e.closest('.dev') && e.offsetParent !== null)
      .map((e) => {
        const box = e.getBoundingClientRect();
        // A ::before / ::after hit area (pots, the garden name, helper chips) counts.
        const extra = ['::before', '::after'].map((p) => getComputedStyle(e, p)).filter((cs) => cs.content !== 'none' && cs.position === 'absolute');
        const h = Math.max(box.height, ...extra.map((cs) => parseFloat(cs.height) || 0));
        const w = Math.max(box.width, ...extra.map((cs) => parseFloat(cs.width) || 0));
        return { what: e.getAttribute('aria-label') ?? e.textContent?.trim(), w: Math.round(w), h: Math.round(h) };
      })
      .filter((t) => t.w < 44 || t.h < 44));
  expect(tooSmall).toEqual([]);
});

test('every control shows the focus ring when reached by keyboard (style guide: --focus-ring)', async ({ page }) => {
  test.fail(true, 'bug #195: rock plots, ready plots, seed packets, the go-to-seed button and the current tab show no ring');
  await page.goto('/');
  await jump(page, 'goingToSeed');
  const missing: string[] = [];
  for (const selector of ['.bed [data-action=clear-details]', '.bed [data-action=plot-details]', '[data-action=select]']) {
    await page.locator(selector).first().focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await page.waitForTimeout(300); // let the ring's transition finish
    const ring = await page.evaluate(() => {
      const a = document.activeElement!;
      return /31, 95, 153/.test(getComputedStyle(a).boxShadow + getComputedStyle(a, '::after').boxShadow);
    });
    if (!ring) missing.push(selector);
  }
  expect(missing).toEqual([]);
});

test('reduced motion: nothing loops, the bee and progress glints stop', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce', viewport: PHONE });
  const page = await context.newPage();
  await page.goto('/');
  await jump(page, 'firstHoney');
  await jump(page, 'keptFriend');
  const looping = await page.evaluate(() =>
    document.getAnimations().filter((a) => a.effect?.getTiming().iterations === Infinity).map((a) => (a as CSSAnimation).animationName));
  expect(looping).toEqual([]);
  await context.close();
});
