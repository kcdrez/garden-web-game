// Phone tab bar (#180 / #62) mockups: the live build with tabs.css and a tab bar injected. Proposal: ../2026-12-10-phone-tabs.md.
// Usage: CHROME=<chromium> NODE_PATH=<dir with playwright> node design/ui/mockups/tabs-render.cjs <out dir> [port]
// Expects your own Vite on the port (default 5197), serving test 2's worktree (the Meadow clearing and the hatch).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const CSS = fs.readFileSync(path.join(__dirname, 'tabs.css'), 'utf8');
const OUT = process.argv[2];
const PORT = process.argv[3] || '5197';

const TABS = {
  A: [['garden', '🌼', 'Garden'], ['well', '🪣', 'Well'], ['bees', '🐝', 'Hive'], ['research', '📖', 'Almanac'], ['mothers', '🌳', 'Meadow']],
  B: [['garden', '🌱', 'Seeds'], ['well', '🪣', 'Well'], ['bees', '🐝', 'Hive'], ['research', '📖', 'Almanac'], ['mothers', '🌳', 'Meadow']],
  C: [['well', '🪣', 'Well'], ['bees', '🐝', 'Hive'], ['garden', '🌼', 'Garden'], ['research', '📖', 'Almanac'], ['mothers', '🌳', 'Meadow']],
};
// Final (D120): A's rooms, C's raised Garden in the centre. M: the same bar once a sixth room exists (More takes the Well's slot).
TABS.F = TABS.C;
TABS.M = [['more', '⋯', 'More'], ...TABS.C.slice(1)];
const RAIL = { well: 'Well', bees: 'Hive', research: 'Almanac', mothers: 'Meadow' };

// [file, option, preset, current tab, badges {tab: text}, viewport]
const PHONE = { width: 390, height: 844 }, SMALL = { width: 360, height: 740 }, TABLET = { width: 820, height: 1180 };
const SHOTS = [
  ['tabs-final-garden-390', 'F', 'Meadow (mixed)', 'garden', { mothers: '✓ 1' }, PHONE],
  ['tabs-final-meadow-390', 'F', 'Seedling hatched', 'mothers', { garden: '✓ 2' }, PHONE],
  ['tabs-final-well-390', 'F', 'Meadow (mixed)', 'well', { garden: '✓ 1', mothers: '✓ 1' }, PHONE],
  ['tabs-final-early-390', 'F', 'After tutorial', 'garden', {}, PHONE],
  ['tabs-final-garden-360', 'F', 'Meadow (mixed)', 'garden', { mothers: '✓ 1' }, SMALL],
  ['tabs-final-meadow-360', 'F', 'Seedling hatched', 'mothers', { garden: '✓ 2' }, SMALL],
  ['tabs-final-tablet-820', 'F', 'Seedling hatched', 'mothers', { garden: '✓ 2' }, TABLET],
  ['tabs-final-more-390', 'M', 'Meadow (mixed)', 'more', { mothers: '✓ 1' }, PHONE],
  ['tabs-a-garden-390', 'A', 'Meadow (mixed)', 'garden', { mothers: '✓ 1' }, PHONE],
  ['tabs-a-meadow-390', 'A', 'Seedling hatched', 'mothers', { garden: '✓ 2' }, PHONE],
  ['tabs-a-well-390', 'A', 'Meadow (mixed)', 'well', { garden: '✓ 1', mothers: '✓ 1' }, PHONE],
  ['tabs-a-garden-360', 'A', 'Meadow (mixed)', 'garden', { mothers: '✓ 1' }, SMALL],
  ['tabs-a-meadow-360', 'A', 'Seedling hatched', 'mothers', { garden: '✓ 2' }, SMALL],
  ['tabs-a-early-390', 'A', 'After tutorial', 'garden', {}, PHONE],
  ['tabs-a-tablet-820', 'A', 'Seedling hatched', 'mothers', { garden: '✓ 2' }, TABLET],
  ['tabs-b-seeds-390', 'B', 'Meadow (mixed)', 'garden', { mothers: '✓ 1' }, PHONE],
  ['tabs-b-meadow-390', 'B', 'Seedling hatched', 'mothers', {}, PHONE],
  ['tabs-b-meadow-360', 'B', 'Seedling hatched', 'mothers', {}, SMALL],
  ['tabs-c-garden-390', 'C', 'Meadow (mixed)', 'garden', { mothers: '✓ 1' }, PHONE],
  ['tabs-c-meadow-390', 'C', 'Seedling hatched', 'mothers', {}, PHONE],
  ['tabs-c-meadow-360', 'C', 'Seedling hatched', 'mothers', {}, SMALL],
];

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME });
  for (const [file, opt, preset, current, badges, vp] of SHOTS) {
    const p = await b.newPage({ viewport: vp, deviceScaleFactor: 2 });
    await p.goto(`http://localhost:${PORT}/`);
    await p.click('[data-action="dev-toggle"]');
    await p.getByRole('button', { name: preset, exact: true }).click();
    await p.click('[data-action$="-confirm"]');
    await p.waitForTimeout(500);
    await p.click('[data-action="dev-toggle"]');
    if (RAIL[current]) await p.locator('.rail button.place', { hasText: RAIL[current] }).first().click();
    await p.evaluate(() => { document.querySelector('.toast-viewport')?.remove(); document.querySelector('.dev')?.remove(); });
    await p.mouse.move(1, 1);
    await p.addStyleTag({ content: CSS });
    // Locked places wear the rail's "later" look; read it from the rail before it's hidden.
    const later = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('.rail .place')]
      .map((el) => [el.querySelector('.place-name')?.textContent, el.classList.contains('later')])));
    await p.evaluate(({ opt, current, badges, tabs, later, RAIL }) => {
      document.body.classList.add(`opt${opt === 'M' ? 'F' : opt}`, current === 'garden' || current === 'more' ? (opt === 'B' ? 'on-seeds' : 'on-garden') : 'on-place');
      const bar = document.createElement('nav');
      bar.className = 'tabbar';
      bar.setAttribute('aria-label', 'Places');
      bar.innerHTML = tabs.map(([id, emoji, name]) => {
        const cls = ['tab', 'CFM'.includes(opt) && id === 'garden' ? 'home' : '', id === 'more' ? 'more' : '', later[RAIL[id]] ? 'later' : ''].join(' ');
        const badge = badges[id] ? `<span class="tab-badge">${badges[id]}</span>` : '';
        const cur = id === current ? ' aria-current="page"' : '';
        return `<button class="${cls}"${cur}><span class="tab-icon tint-${id}" aria-hidden="true">${emoji}</span>${name}${badge}</button>`;
      }).join('');
      document.body.appendChild(bar);
      if (opt === 'M') {
        // A made-up sixth room for the mock: [PLACEHOLDER: no sixth room is planned yet].
        const row = (emoji, tint, name, status) => `<button class="place"><span class="place-icon ${tint}" aria-hidden="true">${emoji}</span><span class="place-name">${name}</span><span class="place-status">${status}</span></button>`;
        document.body.insertAdjacentHTML('beforeend', `<div class="more-scrim"></div><section class="more-sheet" aria-label="More places"><h2>More places</h2>`
          + row('🪣', 'tint-well', 'Well', '80/160') + row('🧺', 'tint-bees', 'Market', 'Opens soon') + '</section>');
        document.querySelector('.more-sheet .place:last-child').classList.add('later');
      }
      if (opt === 'C' && current !== 'garden') {
        const g = document.createElement('span'); g.className = 'sheet-grip';
        document.querySelector('aside.places').prepend(g);
      }
      scrollTo(0, 0);
    }, { opt, current, badges, tabs: TABS[opt], later, RAIL });
    await p.waitForTimeout(400);
    await p.screenshot({ path: `${OUT}/${file}.png` });
    await p.close();
    console.log(file);
  }
  await b.close();
})();
