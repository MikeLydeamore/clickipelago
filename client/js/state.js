// The game's state. S is the save (plain JSON-able object), D holds values derived from received items,
// session holds per-connection info. All three are objects that are changed in place, so every module
// that imports them always sees the current values.
import { DATA } from "./data.generated.js";
import { PROG_HERO, PROG_ANC } from "./config.js";
import { heroTiers } from "./formulas.js";

export function freshState() {
  return {
    v: 3, goal: 100, heroMilestones: true, ascensionChecks: true,
    // current run (reset on ascension)
    zone: 1, highRun: 1, kills: {}, gold: 0, levels: heroTiers.map((_, i) => i === 0 ? 1 : 0),
    pendingSouls: 0, bossClaimed: {}, auto: true,
    // lifetime
    highEver: 0, souls: 0, soulsEarned: 0, ancLv: {}, ascensions: 0,
    received: [],   // every item id received from the server, in order
    applied: 0,     // how many of `received` have had their one-shot effect (gold, echoes, traps) applied
    checked: [],    // location ids already sent
    goalDone: false, enraged: 0,
    skillCd: {}, skillOn: {}, lastTick: Date.now(),
    // transient combat state
    monHp: null, bossLeft: null, respawn: 0, monIdx: 0, nextZone: null,
    demo: null,     // offline demo only: { placements: { locationId: itemId } }
  };
}

export const S = freshState();
export const session = { saveKey: null, validLocs: null };

/** Replace the whole save in place (keeps the same object so imports stay valid). */
export function replaceState(next) {
  for (const k of Object.keys(S)) delete S[k];
  Object.assign(S, next);
}

/** Permanent effects of received items, recomputed from scratch so they can never double-count. */
function derived() {
  const r = { gates: 0, heroCount: 0, ancCount: 0, ancients: new Set(), skills: new Set(), boosts: 0 };
  for (const id of S.received) {
    const n = DATA.itemById[id];
    if (n === DATA.gate) r.gates++;
    else if (n === PROG_HERO) r.heroCount++;
    else if (n === PROG_ANC) r.ancCount++;
    else if (DATA.skills.includes(n)) r.skills.add(n);
    else if (n === "DPS Boost") r.boosts++;
  }
  DATA.ancients.slice(0, r.ancCount).forEach(a => r.ancients.add(a));
  return r;
}
export const D = derived();
export function refreshDerived() { Object.assign(D, derived()); }

/** How many items called `name` are among the first `upto` received items. */
export function derivedCount(name, upto) {
  let c = 0;
  for (let k = 0; k < upto; k++) if (DATA.itemById[S.received[k]] === name) c++;
  return c;
}
