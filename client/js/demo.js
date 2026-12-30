// Offline demo: a simplified local shuffle so the game can be played without an Archipelago server.
// This is NOT Archipelago's generator; real seeds always come from the apworld.
import { DATA } from "./data.generated.js";
import { PROG_HERO, PROG_ANC } from "./config.js";
import { S } from "./state.js";
import { bandOf, heroesNeeded, ancientsNeeded, milestoneBand } from "./schedule.js";
import { receiveItems, itemClass } from "./items.js";
import { esc } from "./format.js";
import { log } from "./ui/dom.js";

/** Small seeded random number generator (mulberry32). */
function mulberry(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/** The same locations the apworld would create for this goal (with all checks on). */
export function demoLocationsFor(goal, heroMilestones, ascensionChecks) {
  const L = DATA.locId, out = [], bands = Math.ceil(goal / 10);
  for (let z = 1; z < goal; z++) out.push({ id: L[`Clear Zone ${z}`], band: bandOf(z) });
  if (heroMilestones) {
    for (const lvl of [25, 50, 100, 200]) { const b = milestoneBand(-1, lvl); if (b < bands) out.push({ id: L[`${DATA.starter} Level ${lvl}`], band: b }); }
    DATA.heroes.forEach((h, i) => {
      for (const lvl of [25, 100, 200]) { const b = milestoneBand(i, lvl); if (b < bands) out.push({ id: L[`${h} Level ${lvl}`], band: b, needHeroes: i + 1 }); }
    });
  }
  if (ascensionChecks) for (const z of DATA.ascZones) if (z < goal) out.push({ id: L[`Ascend from Zone ${z}+`], band: bandOf(z) });
  return out;
}

/**
 * Forward fill: each progression item is placed in a location that is already reachable with the items
 * placed so far, so the result is always beatable. Then the rest is filled with extras and filler.
 */
export function demoGenerate(goal, seed) {
  const rnd = mulberry((seed ?? Date.now()) >>> 0);
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const locs = demoLocationsFor(goal, true, true);
  const bands = Math.ceil(goal / 10), last = bands - 1;
  const prog = shuffle([...Array(last).fill(DATA.gate), ...Array(heroesNeeded(last)).fill(PROG_HERO), ...Array(ancientsNeeded(last)).fill(PROG_ANC)]);
  const placements = {}, inv = { g: 0, h: 0, a: 0 };
  const maxBand = () => { let mb = 0; for (let b = 1; b < bands; b++) { if (inv.g >= b && inv.h >= heroesNeeded(b) && inv.a >= ancientsNeeded(b)) mb = b; else break; } return mb; };
  const reachable = () => { const mb = maxBand(); return locs.filter(l => !(l.id in placements) && l.band <= mb && (!l.needHeroes || inv.h >= l.needHeroes)); };
  while (prog.length) {
    const open = reachable();
    if (!open.length) break;
    const spot = open[Math.floor(rnd() * open.length)];
    let idx = 0;
    if (open.length <= 3) {   // running out of room: place something that opens the next area
      const nb = Math.min(last, maxBand() + 1);
      idx = prog.findIndex(n => (inv.g < nb && n === DATA.gate) || (inv.h < heroesNeeded(nb) && n === PROG_HERO) || (inv.a < ancientsNeeded(nb) && n === PROG_ANC));
      if (idx < 0) idx = 0;
    }
    const item = prog.splice(idx, 1)[0];
    placements[spot.id] = DATA.itemId[item];
    if (item === DATA.gate) inv.g++; else if (item === PROG_HERO) inv.h++; else inv.a++;
  }
  const rest = shuffle(locs.filter(l => !(l.id in placements)));
  const extras = [...DATA.skills, ...Array(Math.max(0, DATA.ancients.length - ancientsNeeded(last))).fill(PROG_ANC),
    ...Array(Math.min(2, DATA.heroes.length - heroesNeeded(last))).fill(PROG_HERO), ...prog];
  for (const l of rest) {
    let n;
    if (extras.length) n = extras.pop();
    else if (rnd() < 0.1) n = DATA.traps[Math.floor(rnd() * 2)];
    else { const r = rnd(); n = r < 0.5 ? "Bag of Gold" : r < 0.7 ? "Hero Soul" : "DPS Boost"; }
    placements[l.id] = DATA.itemId[n];
  }
  return { placements };
}

/** In the demo, checking a location immediately "receives" the item placed there. */
export function demoReceive(locId) {
  const item = S.demo.placements[locId];
  if (item == null) return;
  log(`✔ <span class="ap-loc">${esc(DATA.locById[locId])}</span> → <span class="${itemClass(DATA.itemById[item])}">${esc(DATA.itemById[item])}</span>`);
  receiveItems(S.received.length, [{ item }]);
}
