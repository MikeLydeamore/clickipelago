// Values computed from the current state: DPS, click damage, gold, boss timer, zone limits and so on.
import { BAL, CLOCK } from "./config.js";
import { S, D } from "./state.js";
import { heroTiers, baseHp, heroBaseDps, lvlMult } from "./formulas.js";

export function isBossZone(z) { return z % 5 === 0 || z === S.goal; }
export function monsterHp(z) { const h = baseHp(z); return Math.ceil(isBossZone(z) ? h * BAL.BOSS_MULT : h); }
export function monsterGold(z) { return Math.max(1, Math.ceil(monsterHp(z) / BAL.GOLD_DIV)); }
export function goldFrom(z) { return Math.max(1, Math.floor(monsterGold(z) * goldMult())); }
export function needKills(z) { return isBossZone(z) ? 1 : BAL.KILLS_PER_ZONE; }
export function zoneDone(z) { return (S.kills[z] || 0) >= needKills(z); }

/** Highest zone the player may enter: zones 1-10 plus 10 more per Zone Gate, never past the goal. */
export function maxZoneAllowed() { return Math.min(S.goal, 10 * (D.gates + 1)); }

export function skillActive(n) { return (S.skillOn[n] || 0) > CLOCK.now(); }
/** Level of an Ancient, or 0 if it hasn't awakened yet. */
export function anc(n) { return D.ancients.has(n) ? (S.ancLv[n] || 0) : 0; }
export function soulPct() { return 0.10 + 0.01 * anc("Ancient of Souls"); }
export function heroUnlocked(i) { return i === 0 || i <= D.heroCount; }

/** Hero DPS before global multipliers. Pip auto-attacks once a second for his click damage. */
export function rawHeroDps() {
  let d = S.levels[0] * lvlMult(S.levels[0]);
  for (let i = 1; i < heroTiers.length; i++) if (heroUnlocked(i)) d += heroBaseDps(i) * S.levels[i] * lvlMult(S.levels[i]);
  return d;
}
export function globalMult() {
  return (1 + soulPct() * S.souls) * (1 + 0.25 * anc("Ancient of Might")) * Math.pow(1 + BAL.BOOST, D.boosts);
}
export function dps() { return rawHeroDps() * globalMult() * (skillActive("Powersurge") ? 2 : 1); }
export function clickDmg() {
  const f = anc("Ancient of Fingers");
  return S.levels[0] * lvlMult(S.levels[0]) * (1 + 0.5 * f) * globalMult() + dps() * 0.01 * f;
}
export function goldMult() { return (1 + 0.25 * anc("Ancient of Greed")) * (skillActive("Golden Touch") ? 2 : 1); }
export function bossTime() {
  let t = BAL.BOSS_TIME + 3 * Math.min(10, anc("Ancient of Time"));
  if (S.enraged > 0) t /= 2;
  return t;
}
export function soulsForAscend() {
  if (S.highRun < BAL.ASCEND_MIN) return 0;
  return Math.floor(S.pendingSouls * (1 + 0.1 * anc("Ancient of Souls")));
}
