// Usage: with a dev server running, `URL=http://localhost:5191 node design/ui/mockups/pot-builds-render.cjs <out dir>`
// (needs Playwright on NODE_PATH; CHROME=<path> to pick a browser). Pot builds (D52) spec mockups:
// the real build in a herbs state, with the new parts drawn over it here (spec: ../2026-12-09-pot-builds.md).
const { chromium } = require('playwright');
const URL = process.env.URL || 'http://localhost:5173';
const OUT = process.argv[2] || 'shots';

// The spec's CSS, as the developer would add it (tokens only).
const CSS = `
.dev{display:none!important}
.pot-shelf{display:flex;align-items:center}
.pot-wait{display:inline-flex;align-items:center;gap:var(--space-4);min-height:44px;padding:0 var(--space-6) 0 var(--space-3);
  background:var(--color-surface);border:var(--outline);border-radius:var(--radius-pill);box-shadow:var(--lift-sm);
  font:inherit;font-size:var(--text-md);font-weight:800;color:var(--color-text);white-space:nowrap}
.pot-wait .pw-pot{width:28px;height:28px;border-radius:50%;background:var(--color-pot);border:var(--outline);box-sizing:border-box}
.pot-wait.arrive{box-shadow:var(--lift-sm),0 0 0 4px var(--color-primary-soft)}
.pot.making{background:var(--color-surface-sunken);border:2px dashed var(--color-outline);box-shadow:none}
.pot-spot.picked{outline:3px solid var(--color-accent);outline-offset:1px}
`;

const PHONE = { width: 390, height: 844 };
const DESK = { width: 1440, height: 900 };

async function setup(page, patch) {
  await page.goto(URL);
  await page.waitForTimeout(400);
  await page.evaluate((patch) => {
    const s = JSON.parse(localStorage.getItem('garden.save'));
    const now = Date.now(), m = 60000;
    s.coins = 212; s.water = { amount: 118, updatedAt: now };
    s.owned = s.owned.map((_, i) => [0, 1, 4, 5, 9].includes(i));
    s.plots = s.plots.map(() => null);
    s.plots[0] = { plant: 'carrot', plantedAt: now - 0.5 * m };
    s.plots[5] = { plant: 'radish', plantedAt: now - 0.2 * m };
    s.research.done = ['herbs1'];
    s.seedsSeen = ['radish', 'lettuce', 'carrot', 'basil'];
    s.choicesSeen = ['sell'];
    s.loosePots = 0; s.potBuild = null;
    s.pots = s.pots.map(() => null);
    if (patch.loose) s.loosePots = patch.loose;
    if (patch.fullPot) s.pots[6] = { herb: { plant: 'basil', plantedAt: now - 30 * m } };
    if (patch.coins !== undefined) s.coins = patch.coins;
    localStorage.setItem('garden.save', JSON.stringify(s));
    localStorage.setItem('garden.devOpen', 'false');
  }, patch);
  await page.reload();
  await page.waitForTimeout(600);
  await page.addStyleTag({ content: CSS });
  const herbs = page.locator('.kind-tabs button, [data-action="kind"]', { hasText: 'Herbs' }).first();
  if (await herbs.count()) await herbs.click();
  else await page.locator('button', { hasText: 'Herbs' }).first().click();
  await page.waitForTimeout(250);
  // D52: with no pot waiting, a ＋ by an open plot opens the build details, so it isn't dimmed.
  await page.evaluate(() => document.querySelectorAll('.pot-spot[data-tip="No pot waiting"]').forEach((p) => p.removeAttribute('aria-disabled')));
}

/** D49: the card drops the pot chip and word; a need line says what's missing. */
const seedCard = (page, need) => page.evaluate((need) => {
  document.querySelectorAll('.ledger .ledger-word').forEach((w) => { if (w.textContent === 'pot') w.remove(); });
  document.querySelectorAll('.ledger .st.cost').forEach((c) => { if (c.textContent.includes('🪴')) c.remove(); });
  if (need) {
    const n = document.createElement('span');
    n.className = 'ledger-need'; n.innerHTML = `<span>${need}</span>`;
    document.querySelector('.ledger').appendChild(n);
  }
}, need);

/** The waiting-pot chip under the bed. */
const shelf = (page, n, arrive) => page.evaluate(({ n, arrive }) => {
  const row = document.createElement('div');
  row.className = 'pot-shelf';
  row.innerHTML = `<button class="pot-wait${arrive ? ' arrive' : ''}"><span class="pw-pot"></span>${n} pot${n === 1 ? '' : 's'} waiting</button>`;
  document.querySelector('.bed').after(row);
}, { n, arrive });

/** Turn the 🪨 clear details into the ＋ corner's "Make a pot here" details, anchored at corner `c`. */
async function potDetails(page, c, { coins = 212 } = {}) {
  await page.click('[data-action="clear-details"]');
  await page.waitForTimeout(350);
  await page.evaluate(({ c, coins }) => {
    const pop = document.querySelector('.details-pop');
    pop.querySelector('.details-hero').textContent = '🪴';
    pop.querySelector('.details-title').textContent = 'Make a pot here';
    pop.querySelector('.details-sub').textContent = 'Then plant an herb in it';
    const cost = pop.querySelector('[data-role="clear-cost"]');
    const short = 150 - coins;
    cost.className = 'details-box' + (short > 0 ? ' warn' : '');
    cost.innerHTML = `<div class="details-row"><span>Costs <strong>150 🪙</strong></span><span>you have <strong class="num">${coins}</strong></span></div>`
      + (short > 0 ? `<span class="muted">${short} more · sell a few harvests</span>` : '');
    pop.querySelectorAll('.details-box .num')[1].textContent = '5m';
    const btn = pop.querySelector('.build');
    btn.querySelector('span').innerHTML = '<span class="build-who">👷</span>Make pot';
    btn.querySelector('small').textContent = short > 0 ? `Need ${short} more 🪙` : '−150 🪙';
    if (short > 0) btn.disabled = true;
    // Anchor under the corner: move the popper wrapper so its pointer sits under the ＋.
    const spot = document.querySelector(`.pot-spot[data-corner="${c}"]`);
    spot.classList.add('picked');
    const sr = spot.getBoundingClientRect();
    const wrap = pop.parentElement;
    const w = pop.getBoundingClientRect().width;
    const left = Math.max(8, Math.min(innerWidth - w - 8, sr.left + sr.width / 2 - w / 2));
    wrap.style.transform = `translate(${left}px, ${sr.bottom + scrollY + 8}px)`;
    const ptr = pop.querySelector('.details-pointer')?.parentElement;
    if (ptr) ptr.style.left = `${sr.left + sr.width / 2 - left - 9}px`;
    // The plots this corner helps light up, as a selected pot's do.
    document.querySelectorAll('.plot.selected').forEach((p) => p.classList.remove('selected'));
    const tiles = document.querySelectorAll('.plots > .plot, .plots > [data-plot]');
    for (const i of [0, 1, 4, 5]) tiles[i]?.classList.add('touched');
  }, { c, coins });
}

/** "What to build" with the pot row last. */
async function whatToBuild(page) {
  await page.click('[data-action="builder"]');
  await page.waitForTimeout(350);
  await page.evaluate(() => {
    const rows = document.querySelector('.job-rows');
    const row = rows.querySelector('.job-row').cloneNode(true);
    row.dataset.job = 'pot';
    row.querySelector('button').textContent = '🪴 A pot';
    row.querySelector('.job-what').textContent = 'one more for herbs';
    row.querySelector('.job-cost').textContent = '−150 🪙 · 5m';
    rows.appendChild(row);
  });
}

/** Busy: the builder making a pot at corner `c`, 4m left; the corner shows the pot being made. */
const making = (page, c) => page.evaluate((c) => {
  const chip = document.querySelector('[data-action="builder"]');
  chip.className = 'builder busy';
  chip.querySelector('.builder-badge').textContent = '🔨';
  chip.querySelector('.builder-badge').className = 'builder-badge tool';
  chip.querySelector('.builder-words b').textContent = 'Making a pot';
  chip.querySelector('.builder-words small').textContent = '4m left';
  chip.querySelector('.builder-short').textContent = '4m';
  chip.insertAdjacentHTML('beforeend', '<span class="builder-line" aria-hidden="true"><span class="bar" style="display:block;height:100%;width:20%;background:var(--color-primary)"></span></span>');
  const spot = document.querySelector(`.pot-spot[data-corner="${c}"]`);
  spot.className = 'pot making'; spot.textContent = '🛠️';
}, c);

async function shot(page, name) {
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: false });
}

(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  for (const [vp, tag] of [[PHONE, 'phone'], [DESK, 'desktop']]) {
    const page = await browser.newPage({ viewport: vp });
    // 1. The Herbs 1 gift: one pot waits under the bed; the card's need line says where it goes.
    await setup(page, { loose: 1 });
    await shelf(page, 1, true);
    await seedCard(page, 'Need an empty 🪴 pot · set yours on a ＋');
    await shot(page, `pot-builds-1-waiting-${tag}`);
    // 2. No pot waiting: a ＋ corner opens "Make a pot here".
    await setup(page, {});
    await seedCard(page, 'Need an empty 🪴 pot · make one on a ＋');
    await potDetails(page, 6);
    await shot(page, `pot-builds-2-details-${tag}`);
    // 3. The free builder's list, with the pot row.
    await setup(page, { fullPot: true });
    await seedCard(page, null);
    await whatToBuild(page);
    await shot(page, `pot-builds-3-what-to-build-${tag}`);
    // 4. The builder making a pot at corner 2: busy chip, the dashed 🛠️ pot.
    await setup(page, { fullPot: true, coins: 62 });
    await seedCard(page, null);
    await making(page, 2);
    await shot(page, `pot-builds-4-making-${tag}`);
    await page.close();
  }
  await browser.close();
})();
