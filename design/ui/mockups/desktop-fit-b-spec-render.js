// Usage: with `npm run dev` running, `node design/ui/mockups/desktop-fit-b-spec-render.js <out dir>` (Playwright on NODE_PATH).
// #42 B as specced (D47): the real build with the Seeds place faked in (rail entry + the dock moved into the panel).
// CSS is the spec's ≥1200px block; status lines are typed in, not computed.
const OUT = process.argv[2] || 'shots';
const { chromium } = require('playwright');
const { midgame } = require('./mockup-midgame-state');
const CSS = `.dev{display:none!important}
@media (min-width:1200px){
 :root{--plot:clamp(112px,min((100dvh - 160px - (var(--plot-rows) - 1) * var(--gap-plot)) / var(--plot-rows),(100vw - var(--rail-w) - var(--panel-w) - 116px) / 4),150px);
   }
 .place-panel{--packet-w:66px;--packet-h:76px;--icon-packet:36px;--icon-packet-glyph:32px}
 .place-panel .kinds{display:flex;flex-wrap:nowrap;width:100%}
 .place-panel .kind{flex:1 1 auto;padding:0 var(--space-3);font-size:var(--text-sm);white-space:nowrap}
 .place-panel .seed-info-row{position:sticky;bottom:0;background:var(--color-bg);padding-bottom:var(--space-5);z-index:2}
 .place-panel .dock{box-shadow:none;border:none;background:none;padding:0;border-radius:0;gap:var(--space-5)}
 .place-panel .seeds{gap:var(--space-3)}
 .place-panel .seed-info-row{display:grid;grid-template-columns:1fr auto;align-items:center;gap:var(--space-4);border-top:1.5px dashed var(--color-border);padding-top:var(--space-5);margin-top:var(--space-2)}
 .place-panel .recipe{display:contents}
 .place-panel .recipe-who{grid-column:1;grid-row:1}
 .place-panel .seed-info-row > button{grid-column:2;grid-row:1}
 .place-panel .ledger{grid-column:1 / -1;grid-row:2}
 .place-panel .st{height:36px;padding:0 10px}
 .place-status .pick-detail{white-space:nowrap}
}`;
async function applyB(page, status) {
  await page.evaluate((status) => {
    const panel = document.querySelector('section.place-panel');
    const rail = document.querySelector('nav.rail');
    const seeds = rail.querySelector('.place').cloneNode(true);
    rail.querySelectorAll('.place').forEach((p) => { p.classList.remove('current'); p.removeAttribute('aria-current'); });
    seeds.classList.add('current');
    seeds.querySelector('.place-icon').textContent = '🌱';
    seeds.querySelector('.place-icon').className = 'place-icon tint-research';
    seeds.querySelector('.place-name').textContent = 'Seeds';
    seeds.querySelector('.place-status').innerHTML = status;
    rail.prepend(seeds);
    panel.innerHTML = '<h2><span class="place-icon tint-research">🌱</span>Seeds</h2>';
    panel.append(document.querySelector('.dock'));
  }, status);
}
const STATES = {
  mid: { status: '🫜 Radish <span class="pick-detail">· 2 left</span>' },
  late: { status: '🎃 Pumpkin <span class="pick-detail">· need 3 🪙</span>', late: true },
};
(async () => {
  const b = await chromium.launch();
  for (const [key, st] of Object.entries(STATES)) for (const [w, h] of [[1200, 650], [1280, 650], [1366, 680], [1440, 800]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await midgame(p);
    if (st.late) {
      await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('garden.save'));
        s.seedsSeen = ['radish','lettuce','carrot','peas','pumpkin','beans','tomato','cucumber','onion','melon','corn','sunflower','clover','strawberry','basil'];
        s.coins = 21; s.seeds.radish = 0; localStorage.setItem('garden.save', JSON.stringify(s)); });
      await p.reload(); await p.waitForTimeout(600);
    }
    await p.addStyleTag({ content: CSS });
    await applyB(p, st.status);
    if (st.late) { await p.click('.place-panel .packet:nth-child(5)').catch(()=>{}); }
    await p.waitForTimeout(250);
    const m = await p.evaluate(() => ({ page: document.documentElement.scrollHeight,
      plot: Math.round(document.querySelector('.plot').getBoundingClientRect().width),
      bedBottom: Math.round(document.querySelector('.bed').getBoundingClientRect().bottom),
      cardBottom: Math.round(document.querySelector('.place-panel .seed-info-row').getBoundingClientRect().bottom), panelContentBottom: Math.round(document.querySelector('.place-panel .dock').getBoundingClientRect().bottom),
      kindsH: Math.round(document.querySelector('.place-panel .kinds')?.getBoundingClientRect().height ?? 0), kindsW: Math.round(document.querySelector('.place-panel .kinds')?.scrollWidth ?? 0), packetsPerRow: (()=>{const ps=[...document.querySelectorAll('.place-panel .packet')]; const t=ps[0].getBoundingClientRect().top; return ps.filter(p=>Math.abs(p.getBoundingClientRect().top-t)<10).length})(),
      seedsStatusH: Math.round(document.querySelector('.rail .place').getBoundingClientRect().height) }));
    console.log(key, w, h, JSON.stringify(m));
    await p.screenshot({ path: `${OUT}/desktop-fit-b-spec-${key}-${w}.png` });
    await p.close();
  }
  await b.close();
})();
