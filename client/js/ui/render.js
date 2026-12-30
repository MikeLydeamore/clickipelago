// Draws every panel from the current state. Each render.* function is safe to call any time; all of them
// do nothing in headless mode. Panels that rebuild HTML skip the DOM write when nothing changed.
import { DATA } from "../data.generated.js";
import { BAL, ANC_DEFS, SKILL_DEFS, HERO_BIO, CLOCK, flags } from "../config.js";
import { S, D, session } from "../state.js";
import { heroTiers, heroBaseDps, lvlMult, costFor, maxAfford, milestoneLabel, bossSouls } from "../formulas.js";
import { isBossZone, monsterHp, zoneDone, maxZoneAllowed, dps, clickDmg, globalMult, heroUnlocked, soulPct, soulsForAscend, bossTime, skillActive } from "../stats.js";
import { AP } from "../apclient.js";
import { itemClass } from "../items.js";
import { ART } from "../art/index.js";
import { fmt, fmtTime, esc } from "../format.js";
import { $ } from "./dom.js";

/** UI-only settings that aren't part of the save. */
export const ui = { buyAmt: 1 };

let lastArea = null, lastHeroHtml = "", lastAncHtml = "";
let portraits = null, skillIcons = null;   // drawn once, on first use
function art() {
  if (!portraits) {
    portraits = heroTiers.map((_, i) => ART.portrait(i));
    skillIcons = Object.fromEntries(DATA.skills.map(n => [n, ART.skillIcon(n)]));
  }
}
const off = () => flags.headless;

export const render = {
  /** Forget cached HTML so the next render rebuilds everything (e.g. after changing number format). */
  invalidate() { lastHeroHtml = ""; lastAncHtml = ""; lastArea = null; },

  all() {
    if (off()) return;
    this.stats(); this.heroes(); this.zones(); this.scene(); this.monster(); this.skills();
    this.ancients(); this.ascend(); this.inv(); this.conn(); this.autoBox();
  },

  stats() {
    if (off()) return;
    $("sGold").textContent = fmt(S.gold); $("sDps").textContent = fmt(dps()); $("sClick").textContent = fmt(Math.max(1, clickDmg()));
    $("sSouls2").textContent = fmt(S.souls);
    const total = session.validLocs ? session.validLocs.size : (S.demo ? Object.keys(S.demo.placements).length : 0);
    const who = AP.connected ? `<b>${esc(AP.slotName)}</b>` : S.demo ? "<b>Offline demo</b>" : "Not connected";
    $("sConn").innerHTML = session.saveKey ? `${who}<br>Goal: zone ${S.goal}${S.goalDone ? " ✓" : ""} · Checks ${S.checked.length}/${total}` : who;
  },

  scene() {
    if (off()) return;
    const area = ART.areaName(S.zone);
    if (area !== lastArea) { $("bg").innerHTML = ART.background(S.zone); $("bg").style.filter = ART.loopFilter(S.zone); lastArea = area; }
    $("areaname").innerHTML = `${esc(area)}<small>Zone ${S.zone}${isBossZone(S.zone) ? " · Boss" : ""}</small>`;
  },

  newMonster() {
    if (off()) return;
    const boss = isBossZone(S.zone);
    const m = ART.monster(S.zone, (S.kills[S.zone] || 0) * 7 + S.monIdx, boss);
    const el = $("mon");
    el.className = "mon spawn" + (boss ? " boss" : ""); el.innerHTML = m.svg; el.style.filter = ART.loopFilter(S.zone);
    $("monwrap").style.width = boss ? "min(330px,48%,58vh)" : "min(280px,40%,50vh)";
    $("mname").textContent = m.name; $("mname").className = "mname" + (boss ? " bossname" : "");
    this.soulBadge(); this.scene(); this.monster();
  },

  soulBadge() {
    if (off()) return;
    const z = S.zone, el = $("soulbadge"), n = bossSouls(z);
    if (!isBossZone(z) || n <= 0) { el.innerHTML = ""; return; }
    el.innerHTML = S.bossClaimed[z]
      ? `<span class="soulbadge claimed">${ART.soulIcon} souls already claimed this run</span>`
      : `<span class="soulbadge">${ART.soulIcon} +${n} Hero Soul${n > 1 ? "s" : ""} on kill</span>`;
  },

  dying() { if (off()) return; const el = $("mon"); el.classList.remove("spawn", "hit"); el.classList.add("dying"); this.monster(); },

  monster() {
    if (off()) return;
    const max = monsterHp(S.zone), hp = S.monHp == null ? 0 : Math.max(0, S.monHp);
    $("hpfill").style.width = (100 * hp / max) + "%";
    $("hptext").textContent = `${fmt(Math.ceil(hp))} / ${fmt(max)}`;
    const tb = $("timerbar");
    if (S.bossLeft !== null) { tb.hidden = false; $("timerfill").style.width = Math.max(0, 100 * S.bossLeft / bossTime()) + "%"; }
    else tb.hidden = true;
    $("kills").textContent = isBossZone(S.zone)
      ? (S.bossLeft !== null ? `⏱ ${Math.max(0, S.bossLeft).toFixed(1)}s${S.enraged > 0 ? " · ENRAGED" : ""}` : (zoneDone(S.zone) ? "Boss defeated" : "Boss"))
      : `Monsters ${Math.min(BAL.KILLS_PER_ZONE, S.kills[S.zone] || 0)} / ${BAL.KILLS_PER_ZONE}`;
  },

  /** Floating "+gold", "+souls" and click-damage numbers. */
  floater(cls, html, x, y) {
    if (off()) return;
    const p = document.createElement("div");
    p.className = "pop " + cls; p.innerHTML = html; p.style.left = x + "px"; p.style.top = y + "px";
    $("scene").appendChild(p); setTimeout(() => p.remove(), 800);
  },
  goldPop(g) { if (off()) return; const r = $("scene").getBoundingClientRect(); this.floater("g", `+${fmt(g)}`, r.width / 2 + 40, r.height * 0.45); },
  soulPop(n) { if (off()) return; const r = $("scene").getBoundingClientRect(); this.floater("s", `+${n} 👻`, r.width / 2 - 80, r.height * 0.35); this.soulBadge(); },
  clickPop(dmg, ev) {
    if (off()) return;
    const r = $("scene").getBoundingClientRect();
    this.floater("", "-" + fmt(Math.max(1, dmg)), ev.clientX - r.left - 14, ev.clientY - r.top - 30);
    const m = $("mon");
    if (!m.classList.contains("dying")) { m.classList.remove("hit"); void m.offsetWidth; m.classList.add("hit"); setTimeout(() => m.classList.remove("hit"), 70); }
  },

  heroes() {
    if (off()) return;
    art();
    const rows = [];
    heroTiers.forEach((name, i) => {
      const l = S.levels[i];
      if (!heroUnlocked(i)) {
        if (i > D.heroCount + 3) return;   // only preview the next few locked heroes
        const when = i === D.heroCount + 1 ? "Joins with your next Progressive Hero" : "Joins with a later Progressive Hero";
        rows.push(`<div class="hero locked"><div class="pt">${portraits[i]}</div><div><div class="nm">${esc(name)}</div><div class="sub">🔒 ${when}</div><div class="bio">${HERO_BIO[i]}</div></div><div></div></div>`);
        return;
      }
      const n = ui.buyAmt === "max" ? Math.max(1, maxAfford(i, l, S.gold)) : ui.buyAmt;
      const c = costFor(i, l, n);
      const per = i === 0 ? `${fmt(Math.max(1, l * lvlMult(l) * globalMult()))} per click · auto-attacks`
                          : `${fmt(heroBaseDps(i) * l * lvlMult(l) * globalMult())} DPS`;
      rows.push(`<div class="hero"><div class="pt">${portraits[i]}</div><div><div class="nm">${esc(name)}</div><div class="lv">Lv ${l} · ${per}</div><div class="sub">Next: ${milestoneLabel(l)}</div><div class="bio">${HERO_BIO[i]}</div></div>
        <button class="lvup" data-buy="${i}" ${c > S.gold ? "disabled" : ""}><b>${l === 0 ? "HIRE" : "LVL UP"}${n > 1 ? " x" + n : ""}</b><span>${ART.coin}${fmt(c)}</span></button></div>`);
    });
    const h = rows.join("");
    if (h !== lastHeroHtml) { $("heroList").innerHTML = h; lastHeroHtml = h; }
  },

  zones() {
    if (off()) return;
    const out = [], maxA = maxZoneAllowed();
    const start = Math.max(1, Math.min(S.zone - 3, S.goal - 6));
    for (let z = start; z < start + 7 && z <= S.goal; z++) {
      const gated = z > maxA, locked = gated || z > S.highRun + 1;
      const cls = ["z", z === S.zone ? "cur" : "", isBossZone(z) ? "boss" : "", locked ? "locked" : "", zoneDone(z) ? "done" : ""].join(" ");
      const title = gated ? `${ART.areaName(z)}: needs a Progressive Zone Gate` : `${ART.areaName(z)}, zone ${z}`;
      out.push(`<div class="${cls}" data-z="${z}" title="${esc(title)}">${gated ? "<span>🔒</span>" : z}</div>`);
    }
    $("zones").innerHTML = out.join("");
    $("zPrev").disabled = S.zone <= 1;
    $("zNext").disabled = S.zone >= Math.min(maxA, S.highRun + 1);
  },

  skills() {
    if (off()) return;
    art();
    const now = CLOCK.now();
    $("skills").innerHTML = DATA.skills.map(n => {
      const have = D.skills.has(n), cd = Math.max(0, ((S.skillCd[n] || 0) - now) / 1000), on = skillActive(n);
      const title = have ? `${n}: ${SKILL_DEFS[n].desc}` : `${n}: find it in the multiworld`;
      const overlay = !have ? `<div class="cdov">🔒</div>` : on ? "" : cd > 0 ? `<div class="cdov">${fmtTime(cd)}</div>` : "";
      return `<button class="skill ${on ? "active" : ""} ${have ? "" : "lock"}" data-skill="${esc(n)}" title="${esc(title)}">${skillIcons[n]}${overlay}</button>`;
    }).join("");
  },

  ancients() {
    if (off()) return;
    $("soulPct").textContent = `+${Math.round(soulPct() * 100)}%`;
    const h = DATA.ancients.map(n => {
      const have = D.ancients.has(n), l = S.ancLv[n] || 0, max = ANC_DEFS[n].max;
      if (!have) {
        const when = DATA.ancients.indexOf(n) === D.ancCount ? "Awakens with your next Progressive Ancient" : "Awakens with a later Progressive Ancient";
        return `<div class="anc locked"><div class="ic">${ART.ancientIcon(n)}</div><div><div class="nm display" style="font-size:16px">${esc(n)}</div><div class="muted">🔒 ${when} · ${ANC_DEFS[n].next} per level</div></div><div></div></div>`;
      }
      const atMax = max && l >= max;
      return `<div class="anc"><div class="ic">${ART.ancientIcon(n)}</div><div><div class="display" style="font-size:16px">${esc(n)} <span class="muted">Lv ${l}${max ? "/" + max : ""}</span></div><div class="muted">${l ? ANC_DEFS[n].desc(l) : "Not levelled yet"} · next: ${ANC_DEFS[n].next}</div></div>
        <button class="lvup purple" data-anc="${esc(n)}" ${atMax || S.souls < l + 1 ? "disabled" : ""}><b>${atMax ? "MAX" : "LVL UP"}</b>${atMax ? "" : `<span>${ART.soulIcon}${l + 1}</span>`}</button></div>`;
    }).join("");
    if (h !== lastAncHtml) { $("ancList").innerHTML = h; lastAncHtml = h; }
  },

  ascend() {
    if (off()) return;
    $("aHigh").textContent = S.highRun; $("aHighEver").textContent = S.highEver; $("aPending").textContent = fmt(S.pendingSouls);
    $("aGain").textContent = fmt(soulsForAscend()); $("aCount").textContent = S.ascensions;
    $("ascendBtn").disabled = soulsForAscend() <= 0;
    $("aNote").textContent = S.highRun < BAL.ASCEND_MIN
      ? `Reach zone ${BAL.ASCEND_MIN} to unlock ascension. Your boss souls so far will be waiting.`
      : "Tip: ascend when you hit a wall you can't farm past.";
    if (!S.ascensionChecks) { $("aChecks").innerHTML = ""; return; }
    const zones = DATA.ascZones.filter(z => z < S.goal);
    const done = id => S.checked.includes(id);
    const idOf = z => DATA.locId[`Ascend from Zone ${z}+`];
    const nDone = zones.filter(z => done(idOf(z))).length;
    $("aChecks").innerHTML = `<h3>Ascension checks <span class="muted">(${nDone}/${zones.length})</span></h3>` +
      zones.filter(z => !done(idOf(z))).slice(0, 5).map(z => `<div class="chk">⬜ Ascend after reaching zone ${z}</div>`).join("");
  },

  inv() {
    if (off()) return;
    const counts = {};
    for (const id of S.received) { const n = DATA.itemById[id]; counts[n] = (counts[n] || 0) + 1; }
    $("invList").innerHTML = Object.keys(counts).length
      ? Object.entries(counts).map(([n, c]) => `<span class="${itemClass(n)}">${esc(n)}</span>${c > 1 ? " ×" + c : ""}`).join(", ")
      : "Nothing yet.";
  },

  conn() {
    if (off()) return;
    const on = AP.connected || !!S.demo;
    $("apForm").hidden = on; $("apOn").hidden = !on;
    if (S.demo) {
      $("apStatus").textContent = "Offline demo: items are shuffled locally."; $("apStatus").className = "status ok";
      $("apSay").hidden = true; $("apDisconnect").textContent = "Leave demo";
    } else { $("apSay").hidden = false; $("apDisconnect").textContent = "Disconnect"; }
  },

  autoBox() { if (!off()) $("autoProg").checked = S.auto; },
};
