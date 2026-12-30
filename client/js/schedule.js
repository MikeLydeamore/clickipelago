// Mirrors the logic helpers in apworld/clickipelago/data.py. The offline demo uses these to build a
// beatable local shuffle. If you change the Python versions, change these too.
import { DATA } from "./data.generated.js";

export function bandOf(z) { return Math.floor((z - 1) / 10); }
export function heroesNeeded(b) { return DATA.heroZones.filter(z => z <= b * 10 + 1).length; }
export function ancientsNeeded(b) { return DATA.ancientZones.filter(z => z <= b * 10 + 1).length; }
/** Zone by which a hero milestone is reachable. idx -1 = Pip, otherwise index into DATA.heroes. */
export function milestoneZone(idx, lvl) {
  if (idx < 0) return { 25: 1, 50: 5, 100: 21, 200: 51 }[lvl];
  const z = DATA.heroZones[idx];
  return { 25: z + Math.max(10, Math.floor(z / 10)), 100: z + 30 + Math.floor(z * 15 / 100), 200: z + 60 + Math.floor(z / 4) }[lvl];
}
export function milestoneBand(idx, lvl) { return bandOf(milestoneZone(idx, lvl)); }
