// Sizes the dew "bite" (D268 item 1). Run: npx tsx tools/biteSize.ts
// Model: analytic, deterministic. Jar numbers from src/game/content/jars.ts. Stage lengths are D266 placeholders, so results
// are per-stage FRACTIONS; "break-even stage" = shortest stage where the bite saves more time than gathering costs.
import { JARS } from '../src/game/content/jars';
const { cap, perGather, refillMs } = JARS.dew;
const REFILL_MIN = refillMs / 60000;
type Profile = { name: string; visits: number; lingerMin: number };
// lingerMin: minutes a visit spends tapping rounds (every refill) before leaving. Visits spread over 16 awake hours.
const profiles: Profile[] = [
  { name: 'active (hourly+, lingers 3 min)', visits: 16, lingerMin: 3 },
  { name: 'few/day (4, lingers 1 min)', visits: 4, lingerMin: 1 },
  { name: 'once/day (1, lingers 0)', visits: 1, lingerMin: 0 },
];
const costs = [6, 9, 12, 15, 20];
const fracs = [0.1, 0.2, 0.25, 0.33, 0.5];
for (const S of [1, 2, 4]) {
  console.log(`\n== ${S} shade friend(s): dew/min while tapping = ${(S * perGather) / REFILL_MIN}; jar fills in ${(Math.ceil(cap / (S * perGather)) - 1) * REFILL_MIN} min of tapping`);
  for (const p of profiles) {
    const rounds = 1 + Math.floor(p.lingerMin / REFILL_MIN);
    const perVisit = Math.min(cap, rounds * S * perGather);
    const perDay = p.visits * perVisit; // jar spent between visits
    console.log(`${p.name}: dew/visit ${perVisit}, dew/day ${perDay}; bites/day by cost ` + costs.map((c) => `${c}:${(perDay / c).toFixed(1)}`).join('  ') + `; bites per visit @cost: ` + costs.map((c) => `${c}:${(perVisit / c).toFixed(1)}`).join('  '));
  }
}
console.log('\nGathering minutes to fund one bite = cost / (3*S) rounds x 0.5 min; break-even stage length = that / fraction:');
for (const S of [1, 2, 4]) for (const c of costs) {
  const gatherMin = Math.max(0, Math.ceil(c / (S * perGather)) - 1) * REFILL_MIN;
  console.log(`S=${S} cost ${c}: wait-for-dew ${gatherMin} min -> stage must exceed ` + fracs.map((f) => `${f * 100}%: ${gatherMin === 0 ? 'any (one tap round)' : (gatherMin / f).toFixed(1) + ' min'}`).join(' | '));
}
console.log('\nWait skipped if every stage of a 4-wait raise is bitten once: ' + fracs.map((f) => `${f * 100}% -> ${(f * 100).toFixed(0)}% of the raise`).join(', '));
