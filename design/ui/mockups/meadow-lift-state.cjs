// Meadow lift mocks (#120, #121): a mid-game save with a kept radish (Wren) on the bed and up to ten rooted plants.
// opts: count (rooted plants, 1–10) · tab (the remembered place). Napping comes from the well running short (8 cups).
module.exports.setup = async function (page, URL, opts = {}) {
  await page.goto(URL); await page.waitForTimeout(500);
  await page.evaluate((o) => {
    const s = JSON.parse(localStorage.getItem('garden.save'));
    const now = Date.now(), m = 60000, h = 60 * m;
    s.coins = 246; s.honey = 14; s.notes = 9; s.water = { amount: 118, updatedAt: now };
    s.well.level = 2; s.hive.built = true; s.hive.unlocked = true; s.research.done = ['soil1', 'soil2'];
    s.owned = s.owned.map((_, i) => [0, 1, 4, 5, 8, 9].includes(i));
    s.plots = s.plots.map(() => null);
    s.plots[0] = { plant: 'pumpkin', plantedAt: now - 2 * m, colour: { hue: 28, saturation: 75, brightness: 85 } };
    s.plots[1] = { plant: 'carrot', plantedAt: now - 5 * m };
    s.plots[4] = { plant: 'peas', plantedAt: now - 0.4 * m };
    s.plots[8] = { plant: 'lettuce', plantedAt: now - 0.05 * m };
    s.plots[9] = { plant: 'radish', plantedAt: now - 60 * m, colour: { hue: 345, saturation: 70, brightness: 60 } };
    s.plots[5] = { plant: 'radish', plantedAt: now - 30 * h, colour: { hue: 338, saturation: 72, brightness: 68 },
      friend: { name: 'Wren', personality: 'generous', since: now - 29 * h, gift: { startedAt: now - 2 * h, ms: 12 * h, roll: 0.5 },
        stages: { grownMs: 56 * h, readyMs: 7 * 24 * h } } };
    s.seedsSeen = ['radish', 'lettuce', 'carrot', 'peas', 'pumpkin', 'sunflower'];
    for (const k of s.seedsSeen) s.harvested[k] = 6;
    s.choicesSeen = ['sell', 'notes', 'bees'];
    const mk = (name, plant, personality, ago, colour, extra = {}) => ({ name, plant, personality, colour, since: now - ago - 7 * 24 * h, graduatedAt: now - ago,
      gift: { startedAt: now - 3 * h, ms: 12 * h, roll: 0.3 }, ...extra });
    const all = [
      mk('Juniper', 'radish', 'eager', 9 * 24 * h, { hue: 340, saturation: 75, brightness: 65 }, { gift: { startedAt: now - 13 * h, ms: 12 * h, roll: .3 } }),
      mk('Acorn', 'pumpkin', 'generous', 8 * 24 * h, { hue: 30, saturation: 80, brightness: 85 }),
      mk('Bramble', 'radish', 'eager', 7 * 24 * h, { hue: 355, saturation: 70, brightness: 55 }, { resting: true }),
      mk('Pip', 'radish', 'generous', 6 * 24 * h, { hue: 335, saturation: 65, brightness: 72 }),
      mk('Clover', 'pumpkin', 'eager', 5 * 24 * h, { hue: 22, saturation: 70, brightness: 88 }, { gift: { startedAt: now - 14 * h, ms: 12 * h, roll: .3 } }),
      mk('Fig', 'radish', 'generous', 4 * 24 * h, { hue: 350, saturation: 80, brightness: 60 }),
      mk('Moss', 'pumpkin', 'generous', 3 * 24 * h, { hue: 36, saturation: 65, brightness: 80 }),
      mk('Tansy', 'radish', 'eager', 2 * 24 * h, { hue: 342, saturation: 60, brightness: 70 }),
      mk('Olive', 'pumpkin', 'eager', 1 * 24 * h, { hue: 18, saturation: 75, brightness: 82 }),
      mk('Sorrel', 'radish', 'generous', 1000, { hue: 348, saturation: 78, brightness: 62 }),
    ];
    s.mothers = all.slice(0, o.count || 6);
    localStorage.setItem('garden.save', JSON.stringify(s));
    localStorage.setItem('garden.devOpen', 'false');
    localStorage.setItem('garden.tab', o.tab || 'mothers');
  }, opts);
  await page.reload(); await page.waitForTimeout(900);
};
