import { expect, type Locator, type Page } from '@playwright/test';

// Shared steps for the end-to-end tests. Each test gets a fresh browser context, so a fresh save.

export const PHONE = { width: 390, height: 844 };
export const SMALL_PHONE = { width: 360, height: 780 };
export const DESKTOP = { width: 1280, height: 800 };

/** Open the game on a fresh save and wait for the garden. */
export async function freshGame(page: Page): Promise<void> {
  await page.goto('/');
  await expect(page.locator('.bed')).toBeVisible();
}

/** The bottom-corner dev widget, opened. */
async function devOpen(page: Page): Promise<void> {
  // dispatchEvent: a toast can sit over the dev corner on phones.
  if (!(await page.locator('.dev.open').count())) await page.locator('[data-action=dev-toggle]').dispatchEvent('click');
}

async function devClose(page: Page): Promise<void> {
  if (await page.locator('.dev.open').count()) await page.locator('[data-action=dev-toggle]').dispatchEvent('click');
}

/** Move game time ahead with the dev Skip row (`10s`, `1m`, `5m`, `1h`, `1d`), then let the 1-second clock redraw. */
export async function skip(page: Page, ...labels: string[]): Promise<void> {
  await devOpen(page);
  for (const label of labels) await page.locator(`[data-action=skip]:text-is("+${label}")`).dispatchEvent('click');
  await devClose(page);
  await page.waitForTimeout(1_100);
}

/** Set the dev clock speed (1, 60 or 600). */
export async function speed(page: Page, x: 1 | 60 | 600): Promise<void> {
  await devOpen(page);
  await page.locator(`[data-action=speed][data-speed="${x}"]`).click();
  await devClose(page);
}

/** Dev Give: add coins (multiples of 50, then 5). */
export async function giveCoins(page: Page, coins: number): Promise<void> {
  await devOpen(page);
  for (let left = coins; left > 0; left -= left >= 50 ? 50 : 5) {
    await page.locator(`[data-action=give][data-coins="${left >= 50 ? 50 : 5}"]`).click();
  }
  await devClose(page);
}

/** Dev Learn: learn a chapter's next level now. */
export async function learn(page: Page, chapter: 'bees' | 'soil' | 'water'): Promise<void> {
  await devOpen(page);
  await page.locator(`[data-action=learn][data-chapter=${chapter}]`).click();
  await devClose(page);
}

export type PresetId = 'afterTutorial' | 'firstHoney' | 'hiveAlmanac' | 'goingToSeed' | 'keptFriend' | 'firstRooted' | 'meadowMixed';

/** Dev Jump to a preset (it replaces the save after a confirm). */
export async function jump(page: Page, preset: PresetId): Promise<void> {
  await devOpen(page);
  await page.locator(`[data-action=jump-${preset}]`).click();
  await page.getByRole('button', { name: 'Erase and jump' }).click();
  await expect(page.getByRole('alertdialog')).toHaveCount(0);
  await devClose(page);
  await page.waitForTimeout(300);
}

/** A currency's count from the top bar (its label reads e.g. `22 Coins`, `Water: 19 of 160`). */
export async function count(page: Page, currency: 'Water' | 'Coins' | 'Honey' | 'Notes'): Promise<number> {
  const label = await page.locator(`[data-action=currency][aria-label*="${currency}"]`).getAttribute('aria-label');
  return Number(label!.match(/\d+/)![0]);
}

/** The bed's plot buttons that aren't rocks or fenced land. */
export const plots = (page: Page): Locator => page.locator('.bed').locator('[data-action=plant], [data-action=plot-details], [data-action=friend]');

/** Pick a seed in the seed bar (by its name) and plant it on the first empty plot. */
export async function plant(page: Page, seed: string): Promise<void> {
  await page.locator(`[data-action=select][aria-label^="${seed}"]`).click();
  await page.locator('.bed [data-action=plant]').first().click();
}

/** Tap the first ready plot (a one-tap sell while nothing else is open to it). */
export async function tapReady(page: Page): Promise<void> {
  await page.locator('.bed [data-action=plot-details]', { hasText: 'Ready' }).first().click();
}

/** Play the three-crop tutorial on a fresh save, through the first pumpkin, by tapping. Ends with the gardener's line up. */
export async function playTutorial(page: Page): Promise<void> {
  const grow = async (seed: string, ...waits: string[]) => {
    await plant(page, seed);
    await skip(page, ...waits);
    await tapReady(page);
  };
  await grow('Radish', '10s');
  await grow('Radish', '10s');
  await grow('Carrot', '1m');
  await grow('Radish', '10s');
  await grow('Pumpkin', '5m');
  await expect(page.locator('li.toast.guide')).toBeVisible();
}

/** Where focus is: tag, data-action and label, for keyboard checks. */
export const focused = (page: Page) =>
  page.evaluate(() => {
    const a = document.activeElement as HTMLElement | null;
    return { tag: a?.tagName ?? '', action: a?.getAttribute('data-action') ?? '', label: a?.getAttribute('aria-label') ?? a?.textContent?.trim() ?? '' };
  });
