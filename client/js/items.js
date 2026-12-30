// Receiving items from the server (or the demo shuffle) and applying their effects.
import { DATA } from "./data.generated.js";
import { BAL, PROG_HERO, PROG_ANC } from "./config.js";
import { S, D, refreshDerived, derivedCount } from "./state.js";
import { heroTiers } from "./formulas.js";
import { monsterGold, goldMult, maxZoneAllowed } from "./stats.js";
import { setZone } from "./combat.js";
import { AP } from "./apclient.js";
import { SND } from "./audio.js";
import { ART } from "./art/index.js";
import { fmt } from "./format.js";
import { render } from "./ui/render.js";
import { toast } from "./ui/dom.js";

/** CSS class used to colour an item name in the log. */
export function itemClass(n) {
  if (n === DATA.gate || n === PROG_HERO || n === PROG_ANC) return "ap-prog";
  if (DATA.skills.includes(n) || n === "DPS Boost") return "ap-useful";
  if (DATA.traps.includes(n)) return "ap-trap";
  return "ap-item";
}

/**
 * Archipelago's ReceivedItems rule: `startIndex` is where this batch starts in the full item list.
 * A batch starting at 0 is a full resync. A gap means we missed something, so ask for a Sync.
 */
export function receiveItems(startIndex, items) {
  if (startIndex === 0 && S.received.length > 0 && items.length >= S.received.length) S.received = [];
  if (startIndex !== S.received.length) {
    if (startIndex < S.received.length) items = items.slice(S.received.length - startIndex);
    else { AP.send([{ cmd: "Sync" }]); return; }
  }
  for (const it of items) S.received.push(it.item);
  applyItemEffects();
}

/** Recompute permanent effects, then run one-shot effects for items not yet applied. */
function applyItemEffects() {
  refreshDerived();
  while (S.applied < S.received.length) {
    const n = DATA.itemById[S.received[S.applied++]];
    SND.play(DATA.traps.includes(n) ? "trap" : "item", n === DATA.gate || n === PROG_HERO || n === PROG_ANC);
    if (n === "Bag of Gold") {
      const g = Math.floor(monsterGold(Math.max(1, S.highRun)) * BAL.BAG_KILLS * goldMult());
      S.gold += g; toast(`💰 Bag of Gold: +${fmt(g)} gold`);
    } else if (n === "Hero Echo") {
      S.souls += BAL.SOUL_ITEM; toast(`👻 +${BAL.SOUL_ITEM} Hero Echo${BAL.SOUL_ITEM > 1 ? "es" : ""}`);
    } else if (n === "Tax Collector Trap") {
      S.gold = Math.floor(S.gold * 0.75); toast("💸 The Tax Collector took 25% of your gold!");
    } else if (n === "Enraged Boss Trap") {
      S.enraged++; toast("😡 The next boss is enraged: half the timer!");
    } else if (n === DATA.gate) {
      toast(`🗺️ Zone Gate: ${ART.areaName(Math.min(S.goal, D.gates * 10 + 1))} is open!`);
    } else if (n === PROG_HERO) {
      toast(`🦸 ${heroTiers[Math.min(heroTiers.length - 1, derivedCount(PROG_HERO, S.applied))]} joins your party!`);
    } else if (n === PROG_ANC) {
      toast(`✨ ${DATA.ancients[Math.min(DATA.ancients.length - 1, derivedCount(PROG_ANC, S.applied) - 1)]} awakens!`);
    } else toast(`🎁 ${n}`);
  }
  if (S.zone > maxZoneAllowed()) setZone(maxZoneAllowed());
  render.all();
}
