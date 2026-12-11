import { expect, test } from '@playwright/test';
import { count, freshGame, plant, playTutorial, plots, skip, tapReady } from './helpers';

// Day 1 on a fresh save: the three-crop tutorial (brief 2026-12-10-tutorial), the gift, the bloom that opens the Hive,
// the Hive and its first honey, and the save surviving a reload. The core loop: plant, wait, harvest, sell, buy.

test('a fresh save starts with 1 coin, the radish, and the carrot as the next seed on the Veggies sign', async ({ page }) => {
  await freshGame(page);
  expect(await count(page, 'Coins')).toBe(1);
  await expect(page.locator('[data-action=select][aria-label^="Radish"]')).toBeVisible();
  // D173 item 1 (phase-4 spec §5): no dimmed next packet; the next coin seed is on its kind's sign, its price a goal.
  await expect(page.locator('[data-action=select][aria-label^="Carrot"]')).toHaveCount(0);
  await expect(page.locator('[data-action=kind-sign]')).toHaveAttribute('aria-label', 'More veggies, next: carrot, 5 Coins');
  // Places that aren't open yet say so.
  await expect(page.locator('[data-action=tab]', { hasText: 'Hive' })).toContainText('opens later');
  await expect(page.locator('[data-action=tab]', { hasText: 'Almanac' })).toContainText('opens later');
});

test('one green at a time: the sign on drops the pick\'s green; an empty plot\'s tap turns it off, then plants (D173 item 2)', async ({ page }) => {
  await freshGame(page);
  const radish = page.locator('[data-action=select][aria-label^="Radish"]');
  const sign = page.locator('[data-action=kind-sign]');
  const empty = page.locator('.bed [data-action=plant]').first();
  await expect(radish).toHaveAttribute('aria-pressed', 'true');
  await sign.click();
  await expect(sign).toHaveAttribute('aria-pressed', 'true');
  await expect(radish).toHaveAttribute('aria-pressed', 'false');
  // Phase 4 P2: plain soil while the sign is on, no faded seed and no "Plant radish".
  await expect(empty).toHaveAttribute('aria-label', 'Empty plot, back to your seeds');
  await expect(empty.locator('.ghost')).toHaveCount(0);
  await empty.click();
  await expect(empty).toHaveAttribute('aria-label', 'Plant radish');
  await expect(sign).toHaveAttribute('aria-pressed', 'false');
  await expect(radish).toHaveAttribute('aria-pressed', 'true');
  expect(await count(page, 'Coins')).toBe(1); // nothing planted
  await empty.click();
  await expect(plots(page).first()).toContainText('Radish');
});

test('radish: plant, wait, one tap sells for coins, and Undo is offered', async ({ page }) => {
  await freshGame(page);
  await plant(page, 'Radish');
  expect(await count(page, 'Coins')).toBe(0);
  await expect(plots(page).first()).toContainText('Radish');
  await skip(page, '10s');
  await expect(plots(page).first()).toContainText('Ready');
  await tapReady(page);
  expect(await count(page, 'Coins')).toBe(4);
  await expect(page.locator('li.toast')).toContainText('+4');
  await expect(page.locator('li.toast [data-action=undo]')).toBeVisible();
});

test('a toast never blocks a tap (#208): its words let the tap through, only Undo takes it, and the next tap closes it', async ({ page }) => {
  await freshGame(page);
  await plant(page, 'Radish');
  const toast = page.locator('li.toast');
  await expect(toast).toContainText('−1 🪙');
  const words = await toast.locator('[data-action=undo]').evaluate((undo) => {
    const box = undo.closest('li')!.getBoundingClientRect();
    return { x: box.left + 24, y: box.top + box.height / 2 };
  });
  const hit = await page.evaluate(({ x, y }) => !!document.elementFromPoint(x, y)?.closest('li.toast'), words);
  expect(hit).toBe(false); // what's under the words gets the tap
  const undoHit = await toast.locator('[data-action=undo]').evaluate((undo) => {
    const b = undo.getBoundingClientRect();
    return document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2) === undo;
  });
  expect(undoHit).toBe(true);
  await page.mouse.click(5, 300);
  await expect(toast).toHaveCount(0);
});

test('planting says what it used, at the bottom, and Undo gives the seed and water back (j3)', async ({ page }) => {
  await freshGame(page);
  const water = await count(page, 'Water');
  await plant(page, 'Radish');
  expect(await count(page, 'Coins')).toBe(0);
  const toast = page.locator('li.toast');
  await expect(toast).toContainText('−1 🪙 −1 💧');
  // Not at the plot: the next plot in a replant run stays clear (Arthur's j3 placement).
  await expect(page.locator('.toast-viewport[data-placed]')).toHaveCount(0);
  await toast.locator('[data-action=undo]').click();
  expect(await count(page, 'Coins')).toBe(1);
  expect(await count(page, 'Water')).toBe(water);
  await expect(plots(page).first()).not.toContainText('Radish');
});

test('the tutorial ends with the gardener, a sunflower, and the bloom opens the Hive', async ({ page }) => {
  await freshGame(page);
  await playTutorial(page);

  // "You did it": one line, one gift, the Flowers tab, and the sunflower in hand.
  const guide = page.locator('li.toast.guide');
  await expect(guide).toContainText('Look at that pumpkin');
  await expect(guide).toContainText('Sunflower seed');
  await expect(page.locator('[data-action=kind]', { hasText: 'Flowers' })).toBeVisible();
  await expect(page.locator('[data-action=select][aria-label^="Sunflower"]')).toBeVisible();
  // The gardener's line has no timer: it waits for ✕.
  await page.waitForTimeout(6_000);
  await expect(guide).toBeVisible();
  await page.locator('[data-action=close-guide]').click();
  await expect(guide).toBeHidden();

  // The bloom: 20 s later a bee rests on it and the Hive opens.
  await page.locator('.bed [data-action=plant]').first().click();
  await skip(page, '10s', '10s');
  const bloom = page.locator('.bed [data-action=plot-details]', { hasText: 'Ready' });
  await expect(bloom).toContainText('A bee is resting on it');
  await expect(page.locator('[data-action=tab]', { hasText: 'Hive' })).not.toContainText('opens later');

  // The first bloom doesn't sell in one tap before the Hive is built: its details say it can wait.
  const coins = await count(page, 'Coins');
  await bloom.click();
  await expect(page.getByRole('dialog')).toContainText('can wait in bloom until you start your');
  expect(await count(page, 'Coins')).toBe(coins);
  await page.keyboard.press('Escape');

  // Build the Hive (90 coins, 10 min), then send the flower to the bees for honey.
  await page.locator('[data-action=tab]', { hasText: 'Hive' }).click();
  await page.locator('[data-action=build-hive]').click();
  expect(await count(page, 'Coins')).toBe(coins - 90);
  await skip(page, '5m', '5m');
  await page.locator('[data-action=tab]', { hasText: 'Garden' }).click();
  await bloom.click();
  await page.locator('[role=dialog] [data-action=harvest]', { hasText: 'Hive' }).click();
  await skip(page, '1m');
  await expect.poll(() => count(page, 'Honey')).toBeGreaterThan(0);
  // The Almanac opens with the Hive (#62: its lock line pointed at the Hive, so the promise is kept).
  await expect(page.locator('[data-action=tab]', { hasText: 'Almanac' })).not.toContainText('opens later');
});

test('the save survives a reload: coins, a growing crop and the clock', async ({ page }) => {
  await freshGame(page);
  await plant(page, 'Radish');
  await skip(page, '10s');
  await tapReady(page);
  await plant(page, 'Radish');
  const before = { coins: await count(page, 'Coins'), water: await count(page, 'Water') };
  await page.reload();
  await expect(page.locator('.bed')).toBeVisible();
  expect(await count(page, 'Coins')).toBe(before.coins);
  expect(await count(page, 'Water')).toBe(before.water);
  await expect(plots(page).first()).toContainText('Radish');
  await skip(page, '10s');
  await tapReady(page);
  expect(await count(page, 'Coins')).toBe(before.coins + 4);
});

test('buying: clearing a rock plot costs coins and gives a second plot; the last coins are kept for a seed (#191)', async ({ page }) => {
  await freshGame(page);
  for (let i = 0; i < 3; i++) {
    await plant(page, 'Radish');
    await skip(page, '10s');
    await tapReady(page);
  }
  // 1 + 3 × 3 = 10 coins, nothing growing: spending them all on the plot would leave no way to plant (#191).
  expect(await count(page, 'Coins')).toBe(10);
  await page.locator('.bed [data-action=clear-details]').first().click();
  // #197: the button shows the blocked look and says why before the tap; a tap only shakes it (no red toast).
  const clear = page.getByRole('dialog').getByRole('button', { name: /^Clear plot/ });
  await expect(clear).toHaveAttribute('aria-disabled', 'true');
  await expect(clear).toContainText('for a seed');
  await clear.click({ force: true }); // aria-disabled: Playwright would wait for it to enable
  await expect(page.locator('li.toast')).toHaveCount(0);
  expect(await count(page, 'Coins')).toBe(10);
  await page.keyboard.press('Escape');

  // One more radish: 13 coins, and the plot is cleared by the builder.
  await plant(page, 'Radish');
  await skip(page, '10s');
  await tapReady(page);
  await page.locator('.bed [data-action=clear-details]').first().click();
  await page.getByRole('dialog').getByRole('button', { name: /^Clear plot/ }).click();
  await expect.poll(() => count(page, 'Coins')).toBe(3);
  await skip(page, '1m');
  await expect(page.locator('.bed [data-action=plant]')).toHaveCount(2);
});
