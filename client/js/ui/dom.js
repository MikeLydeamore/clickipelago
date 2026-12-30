// Small DOM helpers: element lookup, the message log, toasts, status line, and the victory banner.
import { flags } from "../config.js";
import { esc } from "../format.js";

export const $ = id => document.getElementById(id);

export function log(html) {
  if (flags.headless) return;
  const el = $("log"), d = document.createElement("div");
  d.innerHTML = html; el.appendChild(d);
  while (el.children.length > 300) el.firstChild.remove();
  el.scrollTop = el.scrollHeight;
}

export function toast(t) {
  if (flags.headless) return;
  log(esc(t));
  const b = $("toasts"), d = document.createElement("div");
  d.className = "toast"; d.textContent = t; b.appendChild(d);
  setTimeout(() => d.remove(), 4100);
  while (b.children.length > 5) b.firstChild.remove();
}

export function setStatus(t, err) {
  if (flags.headless) return;
  $("apStatus").textContent = t; $("apStatus").className = "status " + (err ? "err" : "ok");
  $("sConn").textContent = t;
  if (err) $("apForm").hidden = false;
}

export function showBanner(html) { $("bannerBody").innerHTML = html; $("banner").hidden = false; }
export function hideBanner() { $("banner").hidden = true; }
