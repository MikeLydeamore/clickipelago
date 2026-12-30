// Pure game formulas that don't depend on the save: monster HP curve, hero stats, levelling costs,
// level multipliers and boss echoes. Nothing here reads or changes game state.
import { DATA } from "./data.generated.js";
import { BAL } from "./config.js";

/** All heroes in unlock order. Index 0 is Pip, the starting click hero. */
export const heroTiers = [DATA.starter, ...DATA.heroes];

let LOGHP = null;            // natural log of a normal monster's HP, indexed by zone
let HERO_COST = [], HERO_DPS = [];

/** Builds the HP table and hero stats from BAL. Call once at startup (and again if BAL changes). */
export function buildFormulas() {
  const N = 2100;
  LOGHP = new Float64Array(N + 1);
  const seg = BAL.HP_SEG, firstSegEnd = (seg[1] || [N + 1])[0];
  for (let z = 1; z <= N; z++) {
    if (z <= firstSegEnd) LOGHP[z] = Math.log(10 * (z - 1 + Math.pow(seg[0][1], z - 1)));
    else {
      let g = seg[0][1];
      for (const [start, growth] of seg) if (z > start) g = growth;
      LOGHP[z] = LOGHP[z - 1] + Math.log(g);
    }
  }
  // Hero stats scale with the HP of the zone where the hero is expected (DATA.heroZones).
  const ratio = i => Math.exp(LOGHP[DATA.heroZones[i - 1]] - LOGHP[11]);
  HERO_COST = heroTiers.map((_, i) => i === 0 ? 5 : 50 * ratio(i));
  HERO_DPS = heroTiers.map((_, i) => i === 0 ? 1 : 15 * Math.pow(ratio(i), BAL.HERO_EFF));
}

/** HP of a normal (non-boss) monster in zone z. */
export function baseHp(z) { return Math.exp(LOGHP[Math.min(z, LOGHP.length - 1)]); }
export function heroBaseCost(i) { return HERO_COST[i]; }
export function heroBaseDps(i) { return HERO_DPS[i]; }

const EARLY_MS = [10, 25, 50, 75, 100];
/** Damage multiplier from level milestones: x2 at 10/25/50/75/100, x4 every 25 from 200, x10 at 1000..8000. */
export function lvlMult(l) {
  let m = 1;
  for (const t of EARLY_MS) if (l >= t) m *= 2;
  if (l >= 200) {
    const n4 = Math.floor((l - 200) / 25) + 1;
    const n10 = l >= 1000 ? Math.min(8, Math.floor(l / 1000)) : 0;
    m *= Math.pow(4, n4 - n10) * Math.pow(10, n10);
  }
  return m;
}
export function nextMilestone(l) {
  for (const t of EARLY_MS) if (l < t) return t;
  return l < 200 ? 200 : 200 + 25 * (Math.floor((l - 200) / 25) + 1);
}
export function milestoneLabel(l) {
  const n = nextMilestone(l);
  if (n >= 1000 && n % 1000 === 0 && n <= 8000) return `x10 at Lv ${n}`;
  return n >= 200 ? `x4 at Lv ${n}` : `x2 at Lv ${n}`;
}

/** Cost of buying n levels of hero i starting from level l. */
export function costFor(i, l, n) {
  const L = BAL.LEVEL_COST, b = heroBaseCost(i) * Math.pow(L, l);
  return Math.ceil(b * (Math.pow(L, n) - 1) / (L - 1));
}
/** How many levels of hero i (at level l) the given gold can buy. */
export function maxAfford(i, l, gold) {
  const L = BAL.LEVEL_COST, b = heroBaseCost(i) * Math.pow(L, l);
  let n = Math.max(0, Math.floor(Math.log(1 + gold * (L - 1) / b) / Math.log(L)));
  while (n > 0 && costFor(i, l, n) > gold) n--;
  return n;
}

/** Hero echoes a boss in zone z drops the first time you beat it each run. */
export function bossSouls(z) { return z < 15 ? 0 : Math.ceil(Math.pow((z - 10) / 10, BAL.SOUL_EXP)); }
