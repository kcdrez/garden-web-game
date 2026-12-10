// Speaking plants mocks (#36 V2): a mid-game save with Pip (Generous radish) kept in plot 5.
// opts: stage young|grown|ready · ripeCrop (plot 5 is a ripe radish) · freed (plot 5 empty) · mothers (adds Pip to the meadow)
module.exports.URL = process.env.MOCK_URL || 'http://localhost:5173';
module.exports.setup = async function (page, opts = {}) {
  await page.goto(module.exports.URL);
  await page.waitForTimeout(400);
  await page.evaluate((o) => {
    const s = JSON.parse(localStorage.getItem('garden.save'));
    const now = Date.now(), m = 60000, h = 60 * m;
    s.coins = 246; s.honey = 14; s.notes = 9;
    s.water = { amount: 118, updatedAt: now };
    s.well.level = 2; s.hive.built = true; s.research.done = ['soil1'];
    s.owned = s.owned.map((_, i) => [0, 1, 4, 5, 8, 9].includes(i));
    s.plots = s.plots.map(() => null);
    s.plots[0] = { plant: 'pumpkin', plantedAt: now - 2 * m };
    s.plots[1] = { plant: 'carrot', plantedAt: now - 5 * m };
    s.plots[4] = { plant: 'peas', plantedAt: now - 0.4 * m };
    s.plots[8] = { plant: 'lettuce', plantedAt: now - 0.05 * m };
    s.plots[9] = { plant: 'radish', plantedAt: now - 60 * m };
    const age = { young: 3 * m, grown: 60 * h, ready: 8 * 24 * h }[o.stage || 'young'];
    if (o.ripeCrop) s.plots[5] = { plant: 'radish', plantedAt: now - 60 * m };
    else if (!o.freed && !o.mothers) s.plots[5] = { plant: 'radish', plantedAt: now - age - 60 * m,
      friend: { name: 'Pip', personality: 'generous', since: now - age, gift: { startedAt: now - 2 * h, ms: 12 * h, roll: 0.5 },
        stages: { grownMs: 56 * h, readyMs: 7 * 24 * h } } };
    s.seedsSeen = ['radish', 'lettuce', 'carrot', 'peas', 'pumpkin', 'sunflower'];
    for (const k of s.seedsSeen) s.harvested[k] = 6;
    s.seeds.radish = 2;
    s.choicesSeen = ['sell', 'notes', 'bees'];
    if (o.mothers || o.freed) {
      const mk = (name, plant, personality, ago) => ({ name, plant, personality, since: now - ago - 7 * 24 * h, graduatedAt: now - ago,
        gift: { startedAt: now - 3 * h, ms: 12 * h, roll: 0.3 } });
      s.mothers = [mk('Juniper', 'radish', 'eager', 5 * 24 * h), mk('Acorn', 'pumpkin', 'generous', 3 * 24 * h),
        mk('Bramble', 'radish', 'eager', 2 * 24 * h), mk('Pip', 'radish', 'generous', 1000)];
      s.mothers[3].gift = { startedAt: now - 2 * h, ms: 12 * h, roll: 0.5 };
    }
    localStorage.setItem('garden.save', JSON.stringify(s));
    localStorage.setItem('garden.devOpen', 'false');
  }, opts);
  await page.reload();
  await page.waitForTimeout(700);
};
