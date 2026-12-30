// Number and time formatting for display, plus HTML escaping.

const SUF = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc"];
let numberFormat = (() => { try { return localStorage.getItem("clickipelago.numfmt") || "letters"; } catch (e) { return "letters"; } })();

export function getNumberFormat() { return numberFormat; }
export function setNumberFormat(v) {
  numberFormat = v;
  try { localStorage.setItem("clickipelago.numfmt", v); } catch (e) { /* storage unavailable */ }
}

/** Whole numbers only: 999, 12,345, then 1.23M (letters) or 1.234e6 (scientific). */
export function fmt(n) {
  if (!isFinite(n)) return "∞";
  n = Math.floor(n);
  if (n < 1000) return String(n);
  if (n < 1e6) return n.toLocaleString("en-US");
  if (numberFormat === "sci") {
    const e = Math.floor(Math.log10(n));
    const m = Math.floor(n / Math.pow(10, e) * 1000) / 1000;
    return m.toFixed(3) + "e" + e;
  }
  const e = Math.floor(Math.log10(n) / 3);
  if (e < SUF.length) return (Math.floor(n / Math.pow(1000, e) * 100) / 100).toFixed(2).replace(/\.?0+$/, "") + SUF[e];
  return n.toExponential(2).replace("+", "");
}

export function fmtTime(s) {
  s = Math.ceil(s);
  if (s < 60) return s + "s";
  const m = Math.floor(s / 60);
  return m + "m" + (s % 60 ? (" " + s % 60 + "s") : "");
}

export function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
