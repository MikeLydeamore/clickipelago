// Small icons: Ancients, skills, the gold coin and the hero-soul flame.
import { OL } from "./util.js";

export const ANC_ICON = {
  "Ancient of Might": `<path d="M30 70 L62 38 M56 32 L68 44 M34 74 L26 66" stroke="#ddd" stroke-width="8" stroke-linecap="round"/><path d="M30 70 L62 38" stroke="${OL}" stroke-width="2"/>`,
  "Ancient of Greed": `<circle cx="50" cy="52" r="22" fill="#ffcc33" stroke="${OL}" stroke-width="3"/><text x="50" y="60" text-anchor="middle" font-size="24" font-weight="900" fill="#a87a10">$</text>`,
  "Ancient of Time": `<path d="M34 24 L66 24 L50 50 L66 76 L34 76 L50 50Z" fill="#f4e8c8" stroke="${OL}" stroke-width="3"/><path d="M40 70 L60 70 L50 58Z" fill="#e8b84a"/>`,
  "Ancient of Souls": `<path d="M50 22 Q72 46 62 66 Q56 78 50 78 Q44 78 38 66 Q28 46 50 22Z" fill="#c39bff" stroke="${OL}" stroke-width="3"/><circle cx="50" cy="60" r="8" fill="#fff" opacity=".7"/>`,
  "Ancient of Fingers": `<path d="M38 78 L38 44 Q38 38 43 38 Q48 38 48 44 L48 28 Q48 22 53 22 Q58 22 58 28 L58 50 L64 46 Q70 44 70 52 L66 66 Q62 78 52 78Z" fill="#f2c8a0" stroke="${OL}" stroke-width="3"/>`,
};
export function ancientIcon(n){ return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#3a2a5a" stroke="#c39bff" stroke-width="4"/>${ANC_ICON[n]||""}</svg>`; }
export const SKILL_ICON = {
  "Clickstorm": `<path d="M40 20 L40 64 L52 54 L60 74 L68 70 L60 50 L74 50Z" fill="#fff" stroke="${OL}" stroke-width="3"/>`,
  "Powersurge": `<path d="M56 14 L30 56 L48 56 L42 86 L70 42 L52 42Z" fill="#ffe94d" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`,
  "Golden Touch": `<circle cx="42" cy="56" r="18" fill="#ffcc33" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="44" r="18" fill="#ffd95a" stroke="${OL}" stroke-width="3"/>`,
  "Energize": `<circle cx="50" cy="50" r="24" fill="none" stroke="#7affc8" stroke-width="8"/><path d="M50 18 L62 26 L50 34Z" fill="#7affc8"/>`,
};
export function skillIcon(n){ return `<svg viewBox="0 0 100 100">${SKILL_ICON[n]||""}</svg>`; }
export const coin = `<svg class="coin" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.5" fill="#ffcc33" stroke="#8a5a10" stroke-width="2"/><circle cx="10" cy="10" r="4.5" fill="none" stroke="#c88a1a" stroke-width="1.6"/></svg>`;
export const soulIcon = `<svg class="coin" viewBox="0 0 20 20"><path d="M10 2 Q17 9 14.5 14 Q13 17.5 10 17.5 Q7 17.5 5.5 14 Q3 9 10 2Z" fill="#c39bff" stroke="#4a2a7a" stroke-width="1.6"/></svg>`;
