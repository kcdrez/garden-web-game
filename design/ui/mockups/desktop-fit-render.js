// Usage: with `npm run dev` running, `node design/ui/mockups/desktop-fit-render.js <out dir>` (needs Playwright on NODE_PATH).
// Desktop-fit mockups (#42): the real build in a mid-game state with each option's CSS applied.
const { chromium } = require('playwright');
const { midgame } = require('./mockup-midgame-state');
const OUT = process.argv[2] || 'shots';

const COMMON = `.dev{display:none!important}`;

// Slim rail: icon + name + status stacked in 96px (A and C).
const SLIM_RAIL = `
  .rail{padding:14px 6px!important;gap:6px!important}
  .place{display:flex!important;flex-direction:column;align-items:center;text-align:center;gap:2px;padding:8px 2px!important;min-height:96px}
  .place .place-icon{width:44px;height:44px;font-size:24px}
  .place-name{font-size:14px!important;line-height:1.15!important;align-self:center!important}
  .place-status{font-size:12px!important;line-height:1.2!important;align-self:center!important}`;

// The bench: the dock as a column beside the bed (A and C).
const BENCH = `
  section.garden{flex-direction:row-reverse!important;align-items:flex-start!important;width:auto!important;gap:20px!important}
  .scene{padding:22px 24px!important}
  .dock{width:var(--bench-w);flex:none;gap:10px;padding:12px}
  .seeds{gap:6px!important;padding-top:4px!important}
  .kinds{display:flex!important;width:100%;flex-wrap:nowrap!important}
  .kind{flex:1 1 auto;padding:0 4px!important;font-size:14px!important;min-height:44px;white-space:nowrap}
  .seed-info-row{display:grid!important;grid-template-columns:1fr auto;align-items:center;gap:8px!important;border-top:1.5px dashed var(--color-border);padding-top:10px}
  .recipe{display:contents!important}
  .recipe-who{grid-column:1;grid-row:1}
  .seed-info-row > button{grid-column:2;grid-row:1;min-height:48px}
  .ledger{grid-column:1 / 3;grid-row:2}
  .st{height:34px;padding:0 8px;gap:4px;font-size:14px}
  :root{--packet-w:62px;--packet-h:72px;--icon-packet:34px;--icon-packet-glyph:30px;--gap-plot:10px;--pad-bed:12px}`;

const OPTIONS = {
  now: ``,
  a: `@media (min-width:1200px){
    :root{--rail-w:96px;--panel-w:344px;--bench-w:300px;
      --plot:clamp(96px,min((100dvh - 166px)/var(--plot-rows),(100vw - var(--rail-w) - var(--panel-w) - 48px - var(--bench-w) - 20px - 58px)/4),150px);
      --plot-h:min(150px,max(112px,var(--plot) * 1.15),(100dvh - 160px)/var(--plot-rows))}
    main{grid-template-columns:minmax(0,1fr) calc(var(--rail-w) + var(--panel-w))!important}
    aside.places{grid-template-columns:var(--rail-w) minmax(0,1fr)!important}
    ${SLIM_RAIL} ${BENCH}}`,
  b: `@media (min-width:1200px){
    :root{--plot:clamp(112px,min((100dvh - 150px)/var(--plot-rows),(100vw - 600px - 48px - 68px)/4),150px)}
    .scene > section.garden > .dock{display:none!important}
    .place-panel .dock{box-shadow:none;border:none;background:none;padding:0}
    .place-panel .seeds{gap:8px}
    .place-panel{--packet-w:80px;--packet-h:84px;--icon-packet:38px;--icon-packet-glyph:34px}
    .place-panel .seed-info-row{display:grid!important;grid-template-columns:1fr auto;align-items:center;gap:8px!important}
    .place-panel .recipe{display:contents!important}
    .place-panel .recipe-who{grid-column:1;grid-row:1}
    .place-panel .seed-info-row > button{grid-column:2;grid-row:1}
    .place-panel .ledger{grid-column:1 / 3;grid-row:2}
    .place-panel .st{height:36px;padding:0 10px}
    .place-panel .seed-info-row{border-top:1.5px dashed var(--color-border);padding-top:12px;margin-top:4px}}`,
  c: `@media (min-width:1200px){
    :root{--rail-w:96px;--bench-w:300px;
      --plot:clamp(96px,min((100dvh - 166px)/var(--plot-rows),(100vw - var(--rail-w) - var(--drawer, 0px) - 48px - var(--bench-w) - 20px - 58px)/4),150px);
      --plot-h:min(150px,max(112px,var(--plot) * 1.15),(100dvh - 160px)/var(--plot-rows))}
    main{grid-template-columns:minmax(0,1fr) calc(var(--rail-w) + var(--drawer, 0px))!important}
    aside.places{grid-template-columns:var(--rail-w) var(--drawer, 0px)!important;direction:rtl}
    aside.places > *{direction:ltr}
    section.place-panel{display:var(--drawer-display, none)!important;border-left:var(--outline)!important;box-shadow:-10px 0 30px rgba(42,35,32,.12)}
    .rail{border-left:none!important}
    ${SLIM_RAIL} ${BENCH}}
    html.drawer-open{--drawer:360px;--drawer-display:block}
    html:not(.drawer-open) .place.current{background:none!important;border-color:transparent!important;box-shadow:none!important}`,
};

async function applyB(page) {
  await page.evaluate(() => {
    const panel = document.querySelector('section.place-panel');
    const rail = document.querySelector('nav.rail');
    // A "Seeds" entry at the top of the rail, current.
    const well = rail.querySelector('.place');
    const seeds = well.cloneNode(true);
    rail.querySelectorAll('.place').forEach((p) => p.classList.remove('current'));
    seeds.classList.add('current');
    seeds.querySelector('.place-icon').textContent = '🌱';
    seeds.querySelector('.place-icon').className = 'place-icon tint-research';
    seeds.querySelector('.place-name').textContent = 'Seeds';
    seeds.querySelector('.place-status').textContent = '🫜 Radish picked';
    rail.prepend(seeds);
    // The panel: title + the dock, cloned.
    const clone = panel.cloneNode(false);
    clone.innerHTML = '<h2><span class="place-icon tint-research">🌱</span>Seeds</h2>';
    clone.append(document.querySelector('.dock').cloneNode(true));
    panel.replaceWith(clone);
  });
}

const SIZES = [[1280, 650], [1366, 680], [1440, 800]];
(async () => {
  const b = await chromium.launch();
  for (const [key, css] of Object.entries(OPTIONS)) {
    for (const [w, h] of SIZES) {
      const variants = key === 'c' ? ['closed', 'open'] : [''];
      for (const v of variants) {
        const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
        await midgame(p);
        await p.addStyleTag({ content: COMMON + css });
        if (key === 'b') await applyB(p);
        if (v === 'open') await p.evaluate(() => document.documentElement.classList.add('drawer-open'));
        await p.waitForTimeout(250);
        const m = await p.evaluate(() => ({
          page: document.documentElement.scrollHeight,
          plot: Math.round(document.querySelector('.plot').getBoundingClientRect().width),
          cardBottom: Math.round(document.querySelector('.seed-info-row:not(:empty)')?.getBoundingClientRect().bottom ?? 0),
          cards: [...document.querySelectorAll('.seed-info-row')].map(e => Math.round(e.getBoundingClientRect().bottom)),
        }));
        const name = `fit-${key}${v ? '-' + v : ''}-${w}`;
        console.log(name, w, h, JSON.stringify(m));
        await p.screenshot({ path: `${OUT}/${name}.png` });
        await p.close();
      }
    }
  }
  await b.close();
})();
