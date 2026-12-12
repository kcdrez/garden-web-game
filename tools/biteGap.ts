// Bite gap and elder income (D282, D273). Run: npx tsx tools/biteGap.ts
// Model: analytic/deterministic, jars from src/game/content/jars.ts, open-handed bite from openHanded.ts, can from bite.ts, dish from table.ts.
// Givers = bloomed non-elder friends (dew.ts hasGiver). Elders may be added as a what-if. Jars bank between visits (cap 30, nothing decays).
// Each visit: tap every ready friend each refill round while lingering; then spend: up to R bites (R raises in flight, all stages open) and 1 dish.
import { JARS } from '../src/game/content/jars';
import { OPEN_HANDED } from '../src/game/content/openHanded';
import { BITE } from '../src/game/content/bite';
import { TABLE } from '../src/game/content/table';

type Profile = { name: string; visits: number; lingerMin: number };
const profiles: Profile[] = [
  { name: 'casual (2/day, no linger)', visits: 2, lingerMin: 0 },
  { name: 'regular (4/day, 1 min)', visits: 4, lingerMin: 1 },
  { name: 'active (16/day, 3 min)', visits: 16, lingerMin: 3 },
];
const cap = JARS.dew.cap, refillMin = JARS.dew.refillMs / 60000;
const DAYS = 14;

type Friend = 'shade' | 'sun' | 'open';
interface Knobs { leaned: number; open: number; R: number }

/** Steady-state per-day bites, dishes and the share of visits with nothing to spend on. */
function run(p: Profile, friends: Friend[], k: Knobs) {
  let dew = 0, nec = 0, bites = 0, dishes = 0, idle = 0;
  const rounds = 1 + Math.floor(p.lingerMin / refillMin);
  for (let d = 0; d < DAYS; d++) for (let v = 0; v < p.visits; v++) {
    for (let r = 0; r < rounds; r++) for (const f of friends) {
      if (f === 'shade') dew = Math.min(cap, dew + k.leaned);
      else if (f === 'sun') nec = Math.min(cap, nec + k.leaned);
      else { // open-handed: the jar that is further from its target (bites wanted, one dish)
        if (dew / (BITE.cost * k.R) <= nec / TABLE.cost) dew = Math.min(cap, dew + k.open); else nec = Math.min(cap, nec + k.open);
      }
    }
    let did = 0;
    for (let i = 0; i < k.R && dew >= BITE.cost; i++) { dew -= BITE.cost; bites++; did++; }
    if (nec >= TABLE.cost) { nec -= TABLE.cost; dishes++; did++; }
    if (!did) idle++;
  }
  const days = DAYS;
  return { bites: bites / days, dishes: dishes / days, idle: idle / (DAYS * p.visits) };
}
const mk = (n: number, how: 'open' | 'split' | 'shade' | 'sun'): Friend[] =>
  Array.from({ length: n }, (_, i) => (how === 'open' ? 'open' : how === 'split' ? (i % 2 === 0 ? 'shade' : 'sun') : how));
const f1 = (x: number) => x.toFixed(1);
const cell = (r: ReturnType<typeof run>) => `${f1(r.bites)}b ${f1(r.dishes)}d idle${Math.round(r.idle * 100)}%`;

const base: Knobs = { leaned: JARS.dew.perGather, open: OPEN_HANDED.perGather, R: 2 };
console.log(`Built numbers: leaned ${base.leaned}, open-handed ${base.open}, bite ${BITE.cost} dew, dish ${TABLE.cost} nectar, R=${base.R} raises in flight`);

console.log('\n== 1. Income by raised-friend count (all leaned, alternating shade/sun) vs all open-handed; cell = bites/day, dishes/day, % visits idle');
for (const p of profiles) for (const n of [2, 3, 4, 6]) {
  console.log(`${p.name} N=${n}: split ${cell(run(p, mk(n, 'split'), base))} | open ${cell(run(p, mk(n, 'open'), base))}`);
}

console.log('\n== 2. D282 what-if: add elders as givers (open-handed rate), N raised friends split-leaned');
for (const p of profiles) for (const n of [2, 3]) {
  const row = [0, 1, 3].map((e) => `+${e} elders ${cell(run(p, [...mk(n, 'split'), ...mk(e, 'open')], base))}`).join(' | ');
  console.log(`${p.name} N=${n}: ${row}`);
}

console.log('\n== 3. Solved-pick check: N=2, player wants both jars. Compare to the player who stays open-handed (score = bites+dishes /day)');
for (const p of profiles) {
  for (const [g, o] of [[3, 2], [4, 2], [4, 3], [5, 3], [3, 1], [3, 3]] as const) {
    const k = { ...base, leaned: g, open: o };
    const sc = (fr: Friend[]) => { const r = run(p, fr, k); return r.bites + r.dishes; };
    console.log(`${p.name} gap ${g}v${o}: split-lean ${f1(sc(mk(2, 'split')))} | open ${f1(sc(mk(2, 'open')))} | both shade (wrong jar half the time) ${f1(sc(mk(2, 'shade')))} | 1 open+1 leaned shade ${f1(sc(['open', 'shade']))}`);
  }
}

console.log('\n== 4. Income-too-slow test (N=2 split, casual): bites needed vs dew/day, by what-if');
for (const [lbl, k] of [
  ['built 3v2, cost 10', base], ['cost 8', base], ['leaned 4 / open 3', { ...base, leaned: 4, open: 3 }], ['leaned 5 / open 3', { ...base, leaned: 5, open: 3 }],
] as [string, Knobs][]) {
  const saved = BITE.cost; if (lbl === 'cost 8') (BITE as { cost: number }).cost = 8;
  console.log(`${lbl}: ` + profiles.map((p) => `${p.name.split(' ')[0]} ${cell(run(p, mk(2, 'split'), k))}`).join(' | '));
  (BITE as { cost: number }).cost = saved;
}
