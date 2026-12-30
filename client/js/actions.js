// Things the player does: level heroes, level Ancients, ascend, use skills.
import { DATA } from "./data.generated.js";
import { ANC_DEFS, SKILL_DEFS, CLOCK } from "./config.js";
import { S, D } from "./state.js";
import { heroTiers, costFor, maxAfford } from "./formulas.js";
import { heroUnlocked, soulsForAscend } from "./stats.js";
import { spawn } from "./combat.js";
import { check, checkHeroMilestones } from "./checks.js";
import { save } from "./save.js";
import { SND } from "./audio.js";
import { render } from "./ui/render.js";
import { log } from "./ui/dom.js";

/** Buy `amt` levels of hero i (a number, or "max"). Returns true if anything was bought. */
export function buyHero(i, amt) {
  if (!heroUnlocked(i)) return false;
  const l = S.levels[i];
  const n = amt === "max" ? maxAfford(i, l, S.gold) : amt;
  if (n <= 0) return false;
  const c = costFor(i, l, n);
  if (c > S.gold) return false;
  S.gold -= c; S.levels[i] += n;
  SND.play("levelup");
  checkHeroMilestones(i);
  render.all();
  return true;
}

/** Spend souls on the next level of an Ancient. Level n costs n souls. */
export function levelAncient(n) {
  if (!D.ancients.has(n)) return false;
  const l = S.ancLv[n] || 0, max = ANC_DEFS[n].max;
  if (max && l >= max) return false;
  if (S.souls < l + 1) return false;
  S.souls -= l + 1; S.ancLv[n] = l + 1;
  render.all();
  return true;
}

/** Ascend: collect boss souls, send ascension checks, reset the run. (The UI asks for confirmation first.) */
export function ascend() {
  const gain = soulsForAscend();
  if (gain <= 0) return false;
  if (S.ascensionChecks) for (const z of DATA.ascZones) if (S.highRun >= z && z < S.goal) check(`Ascend from Zone ${z}+`);
  S.souls += gain; S.soulsEarned += gain; S.ascensions++;
  S.pendingSouls = 0; S.bossClaimed = {};
  SND.play("ascend");
  S.zone = 1; S.highRun = 1; S.kills = {}; S.gold = 0; S.respawn = 0; S.nextZone = null;
  S.levels = heroTiers.map((_, i) => i === 0 ? 1 : 0);
  S.auto = true;
  spawn();
  log(`✨ <b>Ascended!</b> +${gain} Hero Souls.`);
  render.all(); save();
  return true;
}

export function useSkill(n) {
  if (!D.skills.has(n)) return false;
  const now = CLOCK.now();
  if ((S.skillCd[n] || 0) > now) return false;
  if (n === "Energize") for (const k in S.skillCd) if (k !== "Energize") S.skillCd[k] = 0;
  S.skillOn[n] = now + SKILL_DEFS[n].dur * 1000;
  S.skillCd[n] = now + SKILL_DEFS[n].cd * 1000;
  render.skills();
  return true;
}
