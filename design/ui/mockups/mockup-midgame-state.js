// Shared: put the app into a mid-game state (several seeds, plants growing/ready, optional build).
module.exports.midgame = async function (page, { build = null } = {}) {
  await page.goto('http://localhost:5173');
  await page.waitForTimeout(400);
  await page.evaluate((build) => {
    const s = JSON.parse(localStorage.getItem('garden.save'));
    const now = Date.now();
    const m = 60000;
    s.coins = 146; s.honey = 3; s.notes = 4;
    s.water = { amount: 118, updatedAt: now };
    s.well.level = 1;
    s.owned = s.owned.map((_, i) => [0,1,4,5,8,9].includes(i));
    s.plots = s.plots.map(() => null);
    s.plots[0] = { plant: 'pumpkin', plantedAt: now - 2 * m };
    s.plots[1] = { plant: 'carrot', plantedAt: now - 5 * m };
    s.plots[4] = { plant: 'peas', plantedAt: now - 0.4 * m };
    s.plots[5] = { plant: 'radish', plantedAt: now - 1 * m };
    s.plots[9] = { plant: 'lettuce', plantedAt: now - 0.05 * m };
    s.seedsSeen = ['radish', 'lettuce', 'carrot', 'peas', 'pumpkin', 'sunflower'];
    for (const k of s.seedsSeen) s.harvested[k] = 4;
    s.seeds.radish = 2;
    s.choicesSeen = ['sell', 'notes'];
    if (build === 'well') s.well.upgradeStartedAt = now - 4 * m;
    if (build === 'plot') { s.owned[8] = false; s.plotBuild = { index: 8, startedAt: now - 1000 }; }
    localStorage.setItem('garden.save', JSON.stringify(s));
    localStorage.setItem('garden.devOpen', 'false');
  }, build);
  await page.reload();
  await page.waitForTimeout(700);
};
