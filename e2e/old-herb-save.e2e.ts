import { expect, test, type Page } from '@playwright/test';

// D168 item 1: an old save with pots and herbs loads and keeps them, working, but offers no snip, no herb seeds and
// no Herbs tab. The save is built in the page with the game's own rules (herbs switched on only while building it).

async function loadOldHerbSave(page: Page): Promise<void> {
  await page.goto('/');
  await page.evaluate(async () => {
    const content = await import('/src/game/content.ts');
    const state = await import('/src/game/state.ts');
    const loose = await import('/src/game/loosePots.ts');
    const pots = await import('/src/game/pots.ts');
    const ok = (r: { ok: boolean; state?: unknown; error?: string }) => {
      if (!r.ok) throw new Error(r.error);
      return r.state as ReturnType<typeof state.newGame>;
    };
    const then = Date.now() - 3 * 60 * 60_000; // planted 3 hours ago: the basil is fully grown
    content.HERBS.enabled = true;
    let s = state.newGame(then);
    s = {
      ...s, harvested: { ...s.harvested, pumpkin: 1 }, coins: 1000, loosePots: 1, water: { amount: 150, updatedAt: then },
      owned: s.owned.map((o, i) => o || [0, 1, 4].includes(i)), research: { done: ['soil2', 'herbs1'], current: null },
    };
    s = ok(pots.plantHerb(ok(loose.setDownPot(s, 6, then)), 6, 'basil', then));
    s = { ...s, seeds: { ...s.seeds, basil: 1 }, seedsSeen: [...s.seedsSeen, 'radish', 'basil'] };
    localStorage.setItem('garden.save', JSON.stringify(s));
  });
  await page.reload();
  await expect(page.locator('.bed')).toBeVisible();
}

test('an old save keeps its basil pot, helping, with no snip and no Herbs tab', async ({ page }) => {
  await loadOldHerbSave(page);
  const pot = page.locator('.bed [data-action=pot]');
  await expect(pot).toHaveAttribute('aria-label', 'Basil pot, fully grown, helping 4 plots');
  await expect(page.locator('[data-action=kind]')).toHaveText([/Veggies/, /Flowers/, /Fruits/]);

  await pot.click();
  const details = page.getByRole('dialog');
  await expect(details).toContainText('Nearby plots grow');
  await expect(details.locator('[data-action=pick-up-pot]')).toBeVisible();
  await expect(details.locator('[data-action=remove-herb]')).toBeVisible();
  await expect(details.getByRole('button', { name: /snip|pick basil|harvest/i })).toHaveCount(0);
});

test('an old pot can be picked up and set down again, and the empty pot offers no herb to plant', async ({ page }) => {
  await loadOldHerbSave(page);
  await page.locator('.bed [data-action=pot]').click();
  await page.locator('[data-action=pick-up-pot]').click();
  await expect(page.locator('li.toast')).toContainText('The pot waits by the bed');
  await page.locator('[data-action=pots-waiting]').click();
  // First tap previews the corner, the second sets the pot down (D147 item 6).
  await page.locator('[data-action=place-pot]').first().click();
  await page.locator('[data-action=place-pot]').first().click();
  await expect(page.locator('li.toast')).toContainText('Pot set down');
  await page.locator('.bed [data-action=pot]').click();
  const details = page.getByRole('dialog');
  await expect(details).toContainText('Empty pot');
  await expect(details.getByRole('button')).toHaveText([/Close|✕/, /Pick up pot/]);
});
