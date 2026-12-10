import { expect, test } from '@playwright/test';
import { jump, skip } from './helpers';

// Going to seed (D160–D164, option B: 🪻 lavender only, D166/D167), seed tabs and signs, at phone size.

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await jump(page, 'goingToSeed');
});

test('seed tabs are Veggies, Flowers, Fruits: no Herbs tab and no pot corners (D167)', async ({ page }) => {
  await expect(page.locator('[data-action=kind]')).toHaveText([/Veggies/, /Flowers/, /Fruits/]);
  await expect(page.locator('.pot-spot, .pot')).toHaveCount(0);
});

test('a ready sunflower goes to seed; the birds bring lavender, and the done toast sits at its plot (F6)', async ({ page }) => {
  const ready = page.locator('.bed [data-action=plot-details]', { hasText: 'Ready' });
  await ready.click();
  const go = page.locator('[data-action=go-to-seed]');
  await expect(go).toContainText('Lavender · 4m');
  await expect(go).toHaveAttribute('aria-label', 'Let it go to seed. Birds bring lavender in 4 minutes. Gives up this harvest.');
  await go.click();

  const head = page.locator('.bed [data-action=plot-details]', { hasText: 'Sunflower' });
  await expect(head).toHaveAttribute('aria-label', /^Sunflower, going to seed\. Birds bring lavender in/);
  await expect(page.locator('li.toast')).toContainText('Sunflower is going to seed · Birds will bring');
  const plotBox = (await head.boundingBox())!;

  await skip(page, '5m');
  const done = page.locator('li.toast', { hasText: 'The birds left' });
  await expect(done).toContainText('In your seeds for good');
  // Phones: the toast anchors at the plot the head was on (style guide §4, toast placement B), not the bottom.
  const toastBox = (await done.boundingBox())!;
  expect(toastBox.y).toBeLessThan(plotBox.y + plotBox.height + 40);
  expect(toastBox.y + toastBox.height).toBeGreaterThan(plotBox.y - 40);

  // Lavender is a seed for good, on the Flowers tab.
  await page.locator('[data-action=kind]', { hasText: 'Flowers' }).click();
  await expect(page.locator('[data-action=select][aria-label^="Lavender"]')).toBeVisible();
});

test('the Flowers sign shows lavender as next, then drops its Next line once the birds bring it (D164)', async ({ page }) => {
  await page.locator('[data-action=kind]', { hasText: 'Flowers' }).click();
  const sign = page.locator('[data-action=kind-sign]');
  await expect(sign).toHaveAttribute('aria-label', 'More flowers, next: lavender');
  await sign.click();
  await expect(sign).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.panel, main').getByText(/Next:/).first()).toBeVisible();
  await sign.click();
  await expect(sign).toHaveAttribute('aria-pressed', 'false');

  await page.locator('[data-action=kind]', { hasText: 'Veggies' }).click();
  await page.locator('.bed [data-action=plot-details]', { hasText: 'Ready' }).click();
  await page.locator('[data-action=go-to-seed]').click();
  await skip(page, '5m');

  await page.locator('[data-action=kind]', { hasText: 'Flowers' }).click();
  await expect(sign).toHaveAttribute('aria-label', 'More flowers');
  await sign.click();
  await expect(page.locator('.panel, main').getByText(/Next:/)).toHaveCount(0);
});

test('keyboard: focus after going to seed, and after the head finishes, is not lost to the page (Arthur\'s note)', async ({ page }) => {
  // Bug #193: today focus drops to <body> after the popover action and again when the head's tile is replaced.
  test.fail(true, 'bug #193: focus falls to the page body');
  await page.locator('.bed [data-action=plot-details]', { hasText: 'Ready' }).focus();
  await page.keyboard.press('Enter');
  await page.locator('[data-action=go-to-seed]').focus();
  await page.keyboard.press('Enter');
  const tag = await page.evaluate(() => document.activeElement?.tagName);
  expect(tag).not.toBe('BODY');
});
