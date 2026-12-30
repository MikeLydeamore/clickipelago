// Saving to and loading from the browser's localStorage, including offline gold for time away.
import { BAL, flags } from "./config.js";
import { S, session, freshState, replaceState, refreshDerived } from "./state.js";
import { bossSouls } from "./formulas.js";
import { isBossZone, zoneDone, monsterHp, monsterGold, rawHeroDps, globalMult, anc } from "./stats.js";
import { spawn } from "./combat.js";
import { fmt, fmtTime } from "./format.js";
import { log } from "./ui/dom.js";

export function save() {
  if (!session.saveKey || flags.headless) return;
  S.lastTick = Date.now();
  try { localStorage.setItem("clickipelago." + session.saveKey, JSON.stringify(S)); } catch (e) { /* storage full or blocked */ }
}

/** Load (or start) the save for `key`. Keys: "seed.<seed>.<slot>" online, "demo3.<goal>" for the demo. */
export function loadSave(key) {
  if (session.saveKey && session.saveKey !== key) save();
  session.saveKey = key;
  let raw = null;
  try { raw = localStorage.getItem("clickipelago." + key); } catch (e) { /* ignore */ }
  replaceState(Object.assign(freshState(), raw ? JSON.parse(raw) : {}));
  if (S.v !== 3) migrate();
  refreshDerived();
  if (raw) grantOfflineGold();
  S.lastTick = Date.now(); S.respawn = 0;
  spawn();
}

/** Older saves had no boss-soul tracking: rebuild it from the zones already cleared this run. */
function migrate() {
  S.monHp = null; S.respawn = 0; S.v = 3; S.bossClaimed = {}; S.pendingSouls = 0;
  for (let z = 5; z <= S.highRun; z += 5) if (S.kills[z]) { S.bossClaimed[z] = true; S.pendingSouls += bossSouls(z); }
}

/** Gold for farming the current zone while away, capped at 12 hours. */
function grantOfflineGold() {
  const away = (Date.now() - S.lastTick) / 1000;
  if (away <= 60) return;
  const capped = Math.min(away, 12 * 3600);
  const z = isBossZone(S.zone) && !zoneDone(S.zone) ? Math.max(1, S.zone - 1) : S.zone;
  const d = rawHeroDps() * globalMult();
  const g = d > 0 ? Math.floor(capped / (monsterHp(z) / d + BAL.RESPAWN) * monsterGold(z) * (1 + 0.25 * anc("Ancient of Greed"))) : 0;
  if (g > 0) { S.gold += g; log(`💤 While you were away (${fmtTime(capped)}) your heroes farmed <b>${fmt(g)}</b> gold.`); }
}
