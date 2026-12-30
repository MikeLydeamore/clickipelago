// The Archipelago network client. Packet formats follow the official network protocol:
// https://github.com/ArchipelagoMW/Archipelago/blob/main/docs/network%20protocol.md
import { S, session, refreshDerived } from "./state.js";
import { loadSave } from "./save.js";
import { receiveItems } from "./items.js";
import { spawn } from "./combat.js";
import { esc } from "./format.js";
import { render } from "./ui/render.js";
import { log, setStatus } from "./ui/dom.js";

function getUuid() {
  let u = null;
  try {
    u = localStorage.getItem("clickipelago.uuid");
    if (!u) { u = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2); localStorage.setItem("clickipelago.uuid", u); }
  } catch (e) { u = u || "anon"; }
  return u;
}

export const AP = {
  ws: null, connected: false, slot: null, seed: null,
  players: {}, slotInfo: {}, names: { items: {}, locs: {} },
  host: "", slotName: "", pass: "", manualClose: false, _rt: null,

  send(msgs) { if (this.ws && this.ws.readyState === 1 && this.connected) this.ws.send(JSON.stringify(msgs)); },

  connect(host, slotName, pass) {
    this.host = host.trim(); this.slotName = slotName.trim(); this.pass = pass;
    if (!this.host || !this.slotName) { setStatus("Enter a server and slot name.", true); return; }
    try { localStorage.setItem("clickipelago.conn", JSON.stringify({ host: this.host, slot: this.slotName })); } catch (e) { /* ignore */ }
    const hasScheme = /^wss?:\/\//.test(this.host);
    const hostPort = this.host.includes(":") || hasScheme ? this.host : this.host + ":38281";
    // A page served over https may only use wss://; a local file can use either.
    this._try(hasScheme ? [hostPort] : ["wss://" + hostPort, "ws://" + hostPort], 0);
  },

  _try(urls, i) {
    if (i >= urls.length) { setStatus("Could not connect. Check the address and port.", true); return; }
    setStatus("Connecting to " + urls[i] + " …");
    let opened = false, ws;
    try { ws = new WebSocket(urls[i]); } catch (e) { this._try(urls, i + 1); return; }
    this.ws = ws; this.manualClose = false;
    ws.onopen = () => { opened = true; };
    ws.onerror = () => { if (!opened) this._try(urls, i + 1); };
    ws.onclose = () => {
      if (!opened) return;
      this.connected = false; setStatus("Disconnected. Reconnecting in 5s…", true); render.conn();
      clearTimeout(this._rt);
      this._rt = setTimeout(() => { if (!this.manualClose) this.connect(this.host, this.slotName, this.pass); }, 5000);
    };
    ws.onmessage = (ev) => { for (const m of JSON.parse(ev.data)) this.handle(m); };
  },

  disconnect() { this.manualClose = true; if (this.ws) this.ws.close(); this.connected = false; render.conn(); },

  handle(m) {
    switch (m.cmd) {
      case "RoomInfo":
        this.seed = m.seed_name;
        this.ws.send(JSON.stringify([{ cmd: "GetDataPackage", games: m.games }]));
        break;
      case "DataPackage":
        for (const [game, pkg] of Object.entries(m.data.games)) {
          this.names.items[game] = Object.fromEntries(Object.entries(pkg.item_name_to_id).map(([k, v]) => [v, k]));
          this.names.locs[game] = Object.fromEntries(Object.entries(pkg.location_name_to_id).map(([k, v]) => [v, k]));
        }
        this.ws.send(JSON.stringify([{ cmd: "Connect", password: this.pass, game: "Clickipelago", name: this.slotName,
          uuid: getUuid(), version: { major: 0, minor: 6, build: 0, class: "Version" },
          items_handling: 7, tags: ["AP"], slot_data: true }]));   // 7 = receive items from all sources
        break;
      case "ConnectionRefused":
        setStatus("Connection refused: " + (m.errors || []).join(", "), true);
        this.manualClose = true; this.ws.close();
        break;
      case "Connected": {
        this.connected = true; this.slot = m.slot;
        this.slotInfo = m.slot_info || {};
        this.players = Object.fromEntries((m.players || []).map(p => [p.slot, p]));
        loadSave(`seed.${this.seed}.${m.slot}`);
        const sd = m.slot_data || {};
        S.goal = sd.goal_zone || 100; S.heroMilestones = !!sd.hero_milestones; S.ascensionChecks = !!sd.ascension_checks; S.demo = null;
        session.validLocs = new Set([...(m.missing_locations || []), ...(m.checked_locations || [])]);
        for (const id of (m.checked_locations || [])) if (!S.checked.includes(id)) S.checked.push(id);
        const pending = S.checked.filter(id => !(m.checked_locations || []).includes(id));   // checked while offline
        if (pending.length) this.send([{ cmd: "LocationChecks", locations: pending }]);
        if (S.goalDone) this.send([{ cmd: "StatusUpdate", status: 30 }]);
        setStatus(`Connected as ${this.slotName}. Goal: zone ${S.goal}.`);
        log(`🔗 Connected to Archipelago as <span class="ap-player">${esc(this.slotName)}</span>.`);
        refreshDerived(); spawn(); render.all();
        break;
      }
      case "ReceivedItems": receiveItems(m.index, m.items); break;
      case "PrintJSON": log(this.renderJson(m.data)); break;
      case "RoomUpdate":
        if (m.checked_locations) for (const id of m.checked_locations) if (!S.checked.includes(id)) S.checked.push(id);
        render.stats();
        break;
    }
  },

  playerName(id) { return (this.players[id] && this.players[id].alias) || (this.slotInfo[id] && this.slotInfo[id].name) || ("Player " + id); },
  gameOf(id) { return (this.slotInfo[id] && this.slotInfo[id].game) || "Archipelago"; },

  /** Turn a PrintJSON message into coloured HTML for the log. */
  renderJson(parts) {
    return parts.map(p => {
      const t = p.type || "text";
      if (t === "player_id") { const id = +p.text; return `<span class="ap-player">${esc(id === this.slot ? "You" : this.playerName(id))}</span>`; }
      if (t === "item_id") {
        const n = (this.names.items[this.gameOf(p.player)] || {})[p.text] || ("Item " + p.text);
        const f = p.flags || 0;
        const cls = f & 1 ? "ap-prog" : f & 2 ? "ap-useful" : f & 4 ? "ap-trap" : "ap-item";
        return `<span class="${cls}">${esc(n)}</span>`;
      }
      if (t === "location_id") { const n = (this.names.locs[this.gameOf(p.player)] || {})[p.text] || ("Location " + p.text); return `<span class="ap-loc">${esc(n)}</span>`; }
      return esc(p.text);
    }).join("");
  },
};
