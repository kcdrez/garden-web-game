import { expect, test } from '@playwright/test';
import { count, giveCoins, jump, learn, plant, skip, tapReady } from './helpers';

// The Almanac shelf (shelf spec, S1–S3; no Herbs book, D167), studying with honey and notes, and the first friend.

test('the shelf is Bees, Soil, Water with one book open; studying Soil 2 spends honey and notes and opens the land', async ({ page }) => {
  await page.goto('/');
  await jump(page, 'hiveAlmanac');
  await page.locator('[data-action=tab]', { hasText: 'Almanac' }).click();
  const books = page.locator('article.book');
  await expect(books).toHaveCount(3);
  expect(await books.evaluateAll((els) => els.map((e) => e.getAttribute('data-book')))).toEqual(['bees', 'soil', 'water']);
  await expect(page.locator('article.book.open')).toHaveCount(1);

  // Open Soil: the one open book changes.
  await page.locator('.book[data-book=soil] [data-action=book]').click();
  await expect(page.locator('article.book.open')).toHaveAttribute('data-book', 'soil');
  // S1: the result line shows "Going to seed" in full (three-line clamp) even at 360.
  await page.setViewportSize({ width: 360, height: 780 });
  const result = page.locator('.book[data-book=soil] .study-result').first();
  await expect(result).toContainText('Going to seed');
  expect(await result.evaluate((e) => e.scrollHeight <= e.clientHeight + 1)).toBe(true);
  await page.setViewportSize({ width: 390, height: 844 });

  const honey = await count(page, 'Honey');
  const notes = await count(page, 'Notes');
  await page.locator('.book[data-book=soil] [data-action=research]').click();
  expect(await count(page, 'Honey')).toBe(honey - 5);
  expect(await count(page, 'Notes')).toBe(notes - 4);
  await expect(page.locator('[data-action=researcher]')).toBeVisible();
  await skip(page, '1h');
  await expect(page.locator('.book[data-book=soil]')).toContainText('Lv 2');
  await page.locator('[data-action=tab]', { hasText: 'Garden' }).click();
  await expect(page.locator('[data-action=locked-land]')).toHaveCount(0);
});

test('a locked book glowing from a link shows only the ring, not the lift shadow (Arthur\'s question)', async ({ page }) => {
  await page.goto('/');
  await jump(page, 'goingToSeed');
  await learn(page, 'soil'); // Soil 3: Soil's next level (4) needs Water 2, so the Soil book is locked.
  await giveCoins(page, 100);
  await page.locator('[data-action=kind]', { hasText: 'Fruits' }).click();
  await page.locator('[data-action=select][aria-label^="Blueberry"]').click();
  await page.locator('[data-action=go-link]', { hasText: 'Soil 3' }).click();
  const book = page.locator('.book[data-book=soil]');
  await expect(book).toHaveClass(/locked/);
  await expect(book).toHaveClass(/glow/);
  const shadow = await book.evaluate((e) => getComputedStyle(e).boxShadow);
  expect(shadow).not.toMatch(/0px 2px 0px/);
});

test('first friend: keep a ready radish, name them, and they stay after a reload', async ({ page }) => {
  await page.goto('/');
  await jump(page, 'hiveAlmanac');
  await page.locator('.bed [data-action=plot-details]', { hasText: 'Radish' }).click();
  await page.locator('[data-action=let-it-stay]').click();
  await page.getByRole('dialog').getByRole('textbox').fill('Pip');
  await page.locator('[data-action=save-name]').click();
  await expect(page.locator('li.toast')).toContainText('Meet Pip');
  const friend = page.locator('.bed [data-action=friend]', { hasText: 'Pip' });
  await expect(friend).toBeVisible();
  await page.reload();
  await expect(friend).toBeVisible();
});

test('before keeping opens, the first radish sold says which levels open it, once a session (j1)', async ({ page }) => {
  await page.goto('/');
  await jump(page, 'afterTutorial');
  const toast = page.locator('li.toast');
  const sellRadish = async () => {
    await plant(page, 'Radish');
    await skip(page, '10s');
    await tapReady(page);
  };
  await sellRadish();
  await expect(toast).toContainText('To keep one, learn');
  await expect(toast).toContainText('Soil 1 or');
  await sellRadish();
  await expect(toast).toContainText('+');
  await expect(toast).not.toContainText('To keep one');
});
