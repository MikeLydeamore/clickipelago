// The fight: spawning monsters, damage, kills, boss timers, and tick(), which advances game time.
import { BAL } from "./config.js";
import { S } from "./state.js";
import { bossSouls } from "./formulas.js";
import { isBossZone, monsterHp, goldFrom, needKills, zoneDone, maxZoneAllowed, skillActive, dps, clickDmg, bossTime } from "./stats.js";
import { check, winGoal } from "./checks.js";
import { SND } from "./audio.js";
import { render } from "./ui/render.js";
import { log } from "./ui/dom.js";

/** Move to zone z (clamped to what's unlocked and reached). */
export function setZone(z) {
  S.nextZone = null;
  z = Math.max(1, Math.min(z, S.highRun + 1, maxZoneAllowed()));
  if (z !== S.zone) { S.zone = z; spawn(); }
  render.all();
}

export function spawn() {
  S.monHp = monsterHp(S.zone);
  S.monIdx = (S.monIdx + 1) % 1000;
  S.bossLeft = isBossZone(S.zone) && !zoneDone(S.zone) ? bossTime() : null;
  render.newMonster();
}

function kill() {
  const z = S.zone;
  const g = goldFrom(z);
  S.gold += g;
  render.goldPop(g);
  S.kills[z] = (S.kills[z] || 0) + 1;
  const wasBossFight = S.bossLeft !== null;
  if (wasBossFight && S.enraged > 0) S.enraged--;
  if (isBossZone(z) && !S.bossClaimed[z]) {           // boss echoes: first kill per run only
    S.bossClaimed[z] = true;
    const bs = bossSouls(z);
    if (bs > 0) { S.pendingSouls += bs; render.soulPop(bs); SND.play("souls"); }
  }
  SND.play(isBossZone(z) && wasBossFight ? "boss" : "kill");
  if (S.kills[z] === needKills(z)) {                   // zone just cleared
    if (z > S.highRun) S.highRun = z;
    if (z > S.highEver) S.highEver = z;
    check(`Clear Zone ${z}`);
    if (z === S.goal) winGoal();
  }
  S.nextZone = (S.auto && zoneDone(z) && z < maxZoneAllowed()) ? z + 1 : null;
  // Overkill: when you vastly out-damage the next monster, it arrives sooner (up to 10x faster).
  const over = dps() * BAL.RESPAWN / monsterHp(S.nextZone || z);
  S.respawn = BAL.RESPAWN / Math.max(1, Math.min(10, over));
  S.monHp = null;
  render.dying();
}

function bossFail() {
  log(`⏱️ The boss got away! Farm for gold and try again.`);
  if (S.enraged > 0) S.enraged--;
  SND.play("fail");
  S.auto = false; render.autoBox();
  S.zone = Math.max(1, S.zone - 1); S.monHp = null; spawn();
}

export function damage(d) {
  if (S.respawn > 0) return;
  if (S.monHp == null) spawn();
  S.monHp -= d;
  if (S.monHp <= 0) kill();
}

/** A player click. Returns the damage dealt (0 if ignored). */
export function clickMonster() {
  if (S.respawn > 0) return 0;
  const dmg = clickDmg();
  SND.play("click");
  damage(dmg);
  return dmg;
}

/**
 * Advance the game by dt seconds. Handles large dt (a throttled background tab) by stepping kill by kill,
 * with a bulk-farming fallback if that would take too many steps.
 */
export function tick(dt) {
  if (skillActive("Auto Click")) damage(clickDmg() * 10 * dt);
  let d = dps(), guard = 0;
  while (dt > 1e-9 && guard++ < 20000) {
    if (S.respawn > 0) {
      const u = Math.min(dt, S.respawn); S.respawn -= u; dt -= u;
      if (S.respawn <= 1e-9) {
        S.respawn = 0;
        if (S.nextZone) {
          const nz = S.nextZone; S.nextZone = null; S.zone = nz;
          SND.play((nz - 1) % 10 === 0 ? "area" : "zone");
        }
        spawn();
      }
      continue;
    }
    if (S.monHp == null) spawn();
    if (d <= 0) { if (S.bossLeft !== null) { S.bossLeft -= dt; if (S.bossLeft <= 0) bossFail(); } break; }
    const need = S.monHp / d;
    if (S.bossLeft !== null && S.bossLeft < Math.min(need, dt)) { dt -= Math.max(0, S.bossLeft); bossFail(); continue; }
    if (need <= dt) { dt -= need; if (S.bossLeft !== null) S.bossLeft -= need; kill(); d = dps(); }
    else { S.monHp -= d * dt; if (S.bossLeft !== null) S.bossLeft -= dt; dt = 0; }
  }
  if (guard >= 20000 && dt > 0) {
    const z = isBossZone(S.zone) && !zoneDone(S.zone) ? Math.max(1, S.zone - 1) : S.zone;
    S.gold += Math.floor(dt / (monsterHp(z) / d + BAL.RESPAWN) * goldFrom(z));
  }
}
