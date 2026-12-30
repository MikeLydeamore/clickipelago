// Entry point: builds the formula tables, wires buttons to actions, and runs the game loop.
import { DATA } from "./data.generated.js";
import { BAL, CLOCK, flags } from "./config.js";
import { S, D, session, freshState, replaceState, refreshDerived } from "./state.js";
import * as formulas from "./formulas.js";
import * as stats from "./stats.js";
import { buildFormulas } from "./formulas.js";
import { maxZoneAllowed } from "./stats.js";
import { spawn, setZone, tick, damage, clickMonster } from "./combat.js";
import { buyHero, levelAncient, ascend, useSkill } from "./actions.js";
import { demoGenerate, demoLocationsFor } from "./demo.js";
import { heroesNeeded, ancientsNeeded } from "./schedule.js";
import { AP } from "./apclient.js";
import { save, loadSave } from "./save.js";
import { SND } from "./audio.js";
import { ART } from "./art/index.js";
import { getNumberFormat, setNumberFormat } from "./format.js";
import { render, ui } from "./ui/render.js";
import { $, log, hideBanner } from "./ui/dom.js";

buildFormulas();

// ---------- static bits of the page ----------
$("goldIco").innerHTML = ART.coin;
$("soulIco").innerHTML = ART.soulIcon.replace('class="coin"', 'style="width:28px;height:28px"');
$("buyAmts").innerHTML = [1, 10, 25, 100, "max"].map(a => `<button class="chip ${a === 1 ? "on" : ""}" data-amt="${a}">${a === "max" ? "Max" : "x" + a}</button>`).join("");

// ---------- clicks (one delegated handler for all data-* buttons) ----------
document.addEventListener("click", e => {
  const t = e.target.closest("[data-buy],[data-amt],[data-tab],[data-skill],[data-anc],[data-z],[data-close-banner]");
  if (!t) return;
  if (t.dataset.buy) buyHero(+t.dataset.buy, ui.buyAmt);
  else if (t.dataset.amt) {
    ui.buyAmt = t.dataset.amt === "max" ? "max" : +t.dataset.amt;
    document.querySelectorAll("[data-amt]").forEach(b => b.classList.toggle("on", b === t));
    render.heroes();
  } else if (t.dataset.tab) {
    document.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("on", b === t));
    for (const n of ["heroes", "ancients", "ascend", "ap"]) $("tab-" + n).hidden = n !== t.dataset.tab;
  } else if (t.dataset.skill) useSkill(t.dataset.skill);
  else if (t.dataset.anc) levelAncient(t.dataset.anc);
  else if (t.dataset.z) {
    const z = +t.dataset.z;
    if (z <= maxZoneAllowed() && z <= S.highRun + 1) { S.zone = z; S.respawn = 0; S.nextZone = null; spawn(); render.zones(); }
  } else if ("closeBanner" in t.dataset) hideBanner();
});

$("monwrap").addEventListener("mousedown", ev => {
  if (!session.saveKey) return;
  const dmg = clickMonster();
  if (dmg > 0) render.clickPop(dmg, ev);
  render.monster(); render.stats();
});
$("zPrev").onclick = () => { S.respawn = 0; setZone(S.zone - 1); };
$("zNext").onclick = () => { S.respawn = 0; setZone(S.zone + 1); };
$("autoProg").onchange = e => { S.auto = e.target.checked; };
$("ascendBtn").onclick = () => {
  const gain = stats.soulsForAscend();
  if (gain > 0 && confirm(`Ascend for ${gain} Hero Echoes? Your zone, gold and hero levels will reset.`)) ascend();
};

// ---------- Archipelago tab ----------
$("apConnect").onclick = () => AP.connect($("apHost").value, $("apSlot").value, $("apPass").value);
$("apDemo").onclick = () => {
  const g = +(prompt("Goal zone for the demo (30-120)?", "50") || 0);
  if (!(g >= 30 && g <= 120)) return;
  loadSave("demo3." + g);
  if (!S.demo) { S.goal = g; S.demo = demoGenerate(g); S.heroMilestones = true; S.ascensionChecks = true; }
  session.validLocs = null; refreshDerived(); spawn();
  log(`🎮 Offline demo started. Goal: zone ${S.goal}. Clear zones to find items!`);
  render.all(); save();
};
$("apDisconnect").onclick = () => {
  save();
  if (S.demo) { replaceState(freshState()); session.saveKey = null; refreshDerived(); render.all(); }
  else AP.disconnect();
};
$("apSay").addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.value.trim()) { AP.send([{ cmd: "Say", text: e.target.value.trim() }]); e.target.value = ""; }
});
$("resetBtn").onclick = () => {
  if (!session.saveKey || !confirm("Wipe this save? This cannot be undone.")) return;
  try { localStorage.removeItem("clickipelago." + session.saveKey); } catch (e) { /* ignore */ }
  const k = session.saveKey; session.saveKey = null;
  if (S.demo) { replaceState(freshState()); render.all(); } else { loadSave(k); render.all(); }
};
$("numFmt").value = getNumberFormat();
$("numFmt").onchange = e => { setNumberFormat(e.target.value); render.invalidate(); render.all(); };
try { const c = JSON.parse(localStorage.getItem("clickipelago.conn") || "null"); if (c) { $("apHost").value = c.host; $("apSlot").value = c.slot; } } catch (e) { /* ignore */ }
if (location.protocol === "https:") $("httpsNote").hidden = false;

// ---------- sound ----------
document.addEventListener("pointerdown", () => SND.init(), { capture: true });
function soundButtons() { $("musicBtn").classList.toggle("off", !SND.pref.music); $("sfxBtn").classList.toggle("off", !SND.pref.sfx); }
$("musicBtn").onclick = () => { SND.init(); SND.setMusic(!SND.pref.music); soundButtons(); };
$("sfxBtn").onclick = () => { SND.init(); SND.setSfx(!SND.pref.sfx); soundButtons(); };
soundButtons();

window.addEventListener("beforeunload", save);

// ---------- game loop: 10 times a second ----------
let last = performance.now(), uiAcc = 0, saveAcc = 0;
setInterval(() => {
  if (flags.headless) return;
  const now = performance.now(), dt = (now - last) / 1000; last = now;
  if (!session.saveKey) return;
  tick(Math.min(dt, 3600));
  uiAcc += dt; saveAcc += dt;
  render.monster(); render.stats();
  if (uiAcc > 0.4) { uiAcc = 0; render.heroes(); render.zones(); render.skills(); render.ancients(); render.ascend(); }
  if (saveAcc > 10) { saveAcc = 0; save(); }
}, 100);

render.all();
$("mon").innerHTML = ART.monster(1, 0, false).svg;
$("mname").textContent = "Connect or start the demo to begin!";
log("Welcome to <b>Clickipelago</b>! Open the <b>Archipelago</b> tab to connect, or try the offline demo.");
document.querySelector('[data-tab="ap"]').click();

// ---------- test hooks ----------
// Used by tools/balance_bot.py and the browser tests to drive the real game code. Harmless for players.
window.CK = {
  DATA, BAL, CLOCK, flags, S, D, session, ART, AP,
  ...formulas, ...stats,
  freshState, replaceState, refreshDerived,
  spawn, setZone, tick, damage, buyHero, levelAncient, ascend, useSkill,
  demoGenerate, demoLocationsFor, heroesNeeded, ancientsNeeded,
  render, save, loadSave,
  /** Start a headless offline-demo game with optional BAL overrides (for the balance bot). */
  startHeadless(goal, seed, balOverrides) {
    flags.headless = true;
    if (balOverrides) Object.assign(BAL, balOverrides);
    buildFormulas();
    replaceState(freshState());
    session.saveKey = "sim"; session.validLocs = null;
    S.goal = goal; S.demo = demoGenerate(goal, seed);
    refreshDerived(); spawn();
  },
};
