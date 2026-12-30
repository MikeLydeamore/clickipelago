// Hero portraits (120x120 busts), one hand-written drawing per hero, in hero order.
import { OL, nextId, shade, st, paint } from "./util.js";
import { eye } from "./faces.js";

// hero portraits (120x120 busts)
export const HEROES_ART = [
  // 0 Pip the Squire: kid in an oversized bucket helmet with a wooden sword
  {bg:"#9cc8f0", draw:()=>`
    <path d="M78 30 L104 4 L110 10 L84 36Z" ${st("#c8915a",3)}/><path d="M74 34 L88 20 M70 30 L84 44" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M74 34 L88 20" stroke="#8a5a2a" stroke-width="3"/>
    <path d="M18 122 Q20 88 60 84 Q100 88 102 122Z" ${st("#3a6ad0")}/><path d="M50 92 L60 112 L70 92" fill="none" stroke="#ffd23f" stroke-width="5"/><circle cx="60" cy="102" r="7" fill="#ffd23f" stroke="${OL}" stroke-width="2"/>
    <ellipse cx="60" cy="66" rx="22" ry="22" ${st("#f6cfa6")}/>
    <circle cx="48" cy="72" r="2.2" fill="#d8846a"/><circle cx="72" cy="72" r="2.2" fill="#d8846a"/><circle cx="51" cy="75" r="1.6" fill="#d8846a"/>
    ${eye(51,64,5.5,{iris:"#3a7ad0",look:1})}${eye(69,64,5.5,{iris:"#3a7ad0",look:-1})}
    <path d="M53 78 Q60 84 67 78" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M30 58 Q28 22 60 20 Q92 22 90 58 L84 58 L84 48 L36 48 L36 58Z" ${st("#a8b4c4")}/><path d="M36 48 L84 48" stroke="${OL}" stroke-width="3"/><path d="M60 20 L60 48" stroke="${OL}" stroke-width="2.5"/><circle cx="40" cy="36" r="2" fill="${OL}"/><circle cx="80" cy="36" r="2" fill="${OL}"/>
    <path d="M60 20 Q70 6 80 12" fill="none" stroke="#e2453c" stroke-width="5" stroke-linecap="round"/>`},
  // 1 Mossling Archer: a little moss sprite with leaf ears and a bow
  {bg:"#b8e0a0", draw:()=>`
    <path d="M86 12 L100 60" stroke="${OL}" stroke-width="4"/>${[0,1,2].map(i=>`<path d="M${84+i*5} ${14+i*2} l-4 -10 l8 2Z" fill="#e2453c" stroke="${OL}" stroke-width="1.5"/>`).join("")}
    <path d="M16 122 Q18 90 60 86 Q102 90 104 122Z" ${st("#6a4a2e")}/><path d="M30 92 L86 122" stroke="#a87a4a" stroke-width="6"/>
    <path d="M28 54 Q4 40 8 22 Q26 30 34 46Z" ${st("#5aa83a")}/><path d="M92 54 Q116 40 112 22 Q94 30 86 46Z" ${st("#5aa83a")}/>
    <ellipse cx="60" cy="62" rx="28" ry="26" ${st("#7cc455")}/>
    ${[[40,40,9],[52,34,11],[66,33,11],[80,40,9],[60,38,8]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" ${st("#4e9a3a",3)}/>`).join("")}
    <circle cx="70" cy="34" r="4" fill="#ff7ad8" stroke="${OL}" stroke-width="1.5"/>
    ${eye(49,64,7,{iris:"#c8a020",look:1})}${eye(71,64,7,{iris:"#c8a020",look:-1})}
    <path d="M52 78 Q60 84 68 78" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M18 60 Q2 90 22 116" fill="none" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M18 60 Q2 90 22 116" fill="none" stroke="#c8915a" stroke-width="3.5"/><path d="M18 60 L22 116" stroke="#fff" stroke-width="1.2"/>`},
  // 2 Bram the Brawler: a burly bear with a scar, bandana and wrapped fists
  {bg:"#f0b49a", draw:()=>`
    <path d="M8 122 Q10 84 60 80 Q110 84 112 122Z" ${st("#5a3a2a")}/><path d="M40 82 L60 104 L80 82" fill="${shade("#5a3a2a",0.25)}"/>
    <circle cx="96" cy="96" r="16" ${st("#f4ecd8")}/><path d="M84 90 L108 90 M83 98 L109 98 M86 106 L106 106" stroke="#c8b898" stroke-width="2.5"/>
    <circle cx="32" cy="36" r="12" ${st("#8a5a34")}/><circle cx="88" cy="36" r="12" ${st("#8a5a34")}/><circle cx="32" cy="36" r="5.5" fill="#c8915a"/><circle cx="88" cy="36" r="5.5" fill="#c8915a"/>
    <ellipse cx="60" cy="58" rx="32" ry="30" ${st("#8a5a34")}/>
    <path d="M30 42 Q60 28 90 42 L90 50 Q60 36 30 50Z" ${st("#d83a2a",3)}/><path d="M88 46 L104 40 L100 54Z" ${st("#d83a2a",2.5)}/>
    <ellipse cx="60" cy="72" rx="16" ry="12" ${st("#d8b088")}/><ellipse cx="60" cy="66" rx="7" ry="5" fill="${OL}"/>
    <path d="M54 78 Q60 82 66 78" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>
    ${eye(46,56,5,{iris:"#4a2a0a",angry:1,side:1,look:1})}${eye(74,56,5,{iris:"#4a2a0a",angry:1,side:-1,look:-1})}
    <path d="M76 46 L84 64" stroke="#f4d0b0" stroke-width="3" stroke-linecap="round"/>`},
  // 3 Wren Windcaller: a feathered wind mage with swirling gusts
  {bg:"#a8dcf4", draw:()=>`
    <path d="M10 30 Q30 18 44 30 Q30 26 22 34" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/><path d="M80 18 Q100 8 112 22 Q100 18 92 26" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>
    <path d="M10 122 Q14 86 60 84 Q106 86 110 122Z" ${st("#3a8ad8")}/>${[0,1,2,3,4].map(i=>`<path d="M${22+i*19} 122 Q${26+i*19} 98 ${34+i*19} 92 Q${36+i*19} 108 ${40+i*19} 122Z" ${st(i%2?"#5ab0e8":"#2a6ab0",2)}/>`).join("")}
    <path d="M34 66 Q30 28 60 26 Q90 28 86 66 Q84 86 74 92 L46 92 Q36 86 34 66Z" ${st("#eef2ff")}/>
    ${[[34,40,-30],[42,28,-15],[56,22,0],[72,24,15],[84,36,30]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="14" transform="rotate(${r} ${x} ${y})" ${st(["#3a8ad8","#5ab0e8","#ffd23f"][Math.abs(r)%3],2)}/>`).join("")}
    <ellipse cx="60" cy="64" rx="19" ry="21" ${st("#f4d6b8")}/>
    <path d="M44 58 L40 64 M76 58 L80 64" stroke="#3a8ad8" stroke-width="3" stroke-linecap="round"/>
    ${eye(52,62,5,{iris:"#2a9ad0",look:1})}${eye(68,62,5,{iris:"#2a9ad0",look:-1})}
    <path d="M54 75 Q60 79 66 75" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>`},
  // 4 Old Gully the Tidecaller: an old fish-folk fisherman with a rain hat and trident
  {bg:"#8ad0c8", draw:()=>`
    <path d="M100 4 L100 70" stroke="${OL}" stroke-width="5"/><path d="M90 4 L90 18 Q100 26 110 18 L110 4 M100 0 L100 18" fill="none" stroke="#e8c04a" stroke-width="4" stroke-linecap="round"/>
    <path d="M14 122 Q16 88 60 84 Q104 88 106 122Z" ${st("#e8c04a")}/><path d="M60 86 L60 122" stroke="${OL}" stroke-width="2.5"/><circle cx="60" cy="98" r="2.5" fill="${OL}"/><circle cx="60" cy="110" r="2.5" fill="${OL}"/>
    <path d="M30 60 L14 52 L22 68Z M90 60 L106 52 L98 68Z" ${st("#4aa8a0",3)}/>
    <ellipse cx="60" cy="64" rx="28" ry="25" ${st("#5ab8b0")}/>
    ${[[44,58],[48,50],[72,52],[76,60]].map(([x,y])=>`<path d="M${x-3} ${y} Q${x} ${y-3} ${x+3} ${y}" fill="none" stroke="${shade("#5ab8b0",-0.3)}" stroke-width="1.5"/>`).join("")}
    ${eye(48,62,6.5,{iris:"#e8a020",look:1})}${eye(72,62,6.5,{iris:"#e8a020",look:-1})}
    <path d="M36 72 Q40 98 60 100 Q80 98 84 72 Q74 80 60 80 Q46 80 36 72Z" ${st("#f2f2f2")}/>
    <path d="M42 74 Q34 84 28 82 M78 74 Q86 84 92 82" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M52 76 Q60 80 68 76" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M20 44 Q60 30 100 44 L86 30 Q60 10 34 30Z" ${st("#ffd23f")}/><path d="M34 30 Q60 24 86 30" fill="none" stroke="${OL}" stroke-width="2"/>`},
  // 5 Marla the Smith: a dwarf smith with braids, goggles and a hammer
  {bg:"#f0c08a", draw:()=>`
    <path d="M88 26 L104 8 M92 4 L116 22 L108 30 L84 12Z" ${st("#8a8a98",3)}/><path d="M80 40 L96 18" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M80 40 L96 18" stroke="#a87a4a" stroke-width="4" stroke-linecap="round"/>
    <path d="M12 122 Q14 86 60 82 Q106 86 108 122Z" ${st("#6a5a4a")}/><path d="M36 90 L36 122 L84 122 L84 90 Q60 96 36 90Z" ${st("#8a5a34")}/>
    <path d="M30 72 Q22 96 30 112" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M30 72 Q22 96 30 112" fill="none" stroke="#d8582a" stroke-width="7" stroke-linecap="round" stroke-dasharray="5 3"/>
    <path d="M90 72 Q98 96 90 112" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M90 72 Q98 96 90 112" fill="none" stroke="#d8582a" stroke-width="7" stroke-linecap="round" stroke-dasharray="5 3"/>
    <path d="M32 66 Q28 30 60 28 Q92 30 88 66Z" ${st("#d8582a")}/>
    <ellipse cx="60" cy="66" rx="22" ry="22" ${st("#e8b088")}/>
    <ellipse cx="70" cy="76" rx="6" ry="3" fill="#5a4a3a" opacity=".35"/>
    ${eye(51,66,5,{iris:"#4a8a3a",look:1})}${eye(69,66,5,{iris:"#4a8a3a",look:-1})}
    <path d="M52 79 Q60 84 68 79" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="36" y="44" width="48" height="8" rx="4" fill="#3a3a3a" stroke="${OL}" stroke-width="2"/><circle cx="49" cy="48" r="7" ${st("#8ad0ff",2.5)}/><circle cx="71" cy="48" r="7" ${st("#8ad0ff",2.5)}/>`},
  // 6 Kaito Duskblade: a masked fox ninja with a katana
  {bg:"#3a3a5a", draw:()=>`
    <path d="M20 20 L96 96" stroke="${OL}" stroke-width="9" stroke-linecap="round"/><path d="M20 20 L80 80" stroke="#dfe6f0" stroke-width="4" stroke-linecap="round"/><path d="M82 82 L98 98" stroke="#a8282a" stroke-width="6" stroke-linecap="round"/>
    <path d="M12 122 Q14 86 60 84 Q106 86 108 122Z" ${st("#2a2a3a")}/><path d="M40 88 L60 110 L80 88" fill="none" stroke="#a8282a" stroke-width="4"/>
    <path d="M34 50 L28 14 L52 38Z M86 50 L92 14 L68 38Z" ${st("#e8803a")}/><path d="M36 42 L33 22 L46 36Z M84 42 L87 22 L74 36Z" fill="#fff0e0"/>
    <path d="M32 60 Q32 32 60 32 Q88 32 88 60 Q88 74 74 84 L60 92 L46 84 Q32 74 32 60Z" ${st("#e8803a")}/>
    <path d="M36 66 Q60 58 84 66 L84 74 Q72 90 60 92 Q48 90 36 74Z" ${st("#2a2a3a")}/>
    <path d="M34 46 Q60 38 86 46 L86 52 Q60 44 34 52Z" ${st("#a8282a",2.5)}/><path d="M86 48 L104 56 L98 46Z" ${st("#a8282a",2)}/>
    ${eye(49,58,5,{iris:"#e8c020",angry:1,side:1,look:1})}${eye(71,58,5,{iris:"#e8c020",angry:1,side:-1,look:-1})}`},
  // 7 Sable the Wanderer: a hooded traveller with glowing eyes and a lantern
  {bg:"#5a4a6a", draw:()=>`
    <path d="M92 70 L92 84" stroke="${OL}" stroke-width="3"/><rect x="84" y="84" width="16" height="22" rx="4" ${st("#5a4a3a",2.5)}/><rect x="87" y="88" width="10" height="14" fill="#ffd25a"/><circle cx="92" cy="95" r="16" fill="#ffd25a" opacity=".25"/>
    <path d="M8 122 Q10 80 60 76 Q110 80 112 122Z" ${st("#4a3a5a")}/>
    <path d="M24 98 Q60 112 96 98 L96 88 Q60 100 24 88Z" ${st("#a8582a",2.5)}/>
    <path d="M24 92 Q18 20 60 16 Q102 20 96 92 Q86 64 60 62 Q34 64 24 92Z" ${st("#4a3a5a")}/>
    <path d="M34 86 Q34 50 60 48 Q86 50 86 86 Q60 96 34 86Z" fill="#1a1020" stroke="${OL}" stroke-width="3"/>
    <ellipse cx="50" cy="70" rx="5" ry="3" fill="#7affc8"/><ellipse cx="70" cy="70" rx="5" ry="3" fill="#7affc8"/><ellipse cx="50" cy="70" rx="10" ry="7" fill="#7affc8" opacity=".2"/><ellipse cx="70" cy="70" rx="10" ry="7" fill="#7affc8" opacity=".2"/>
    <path d="M60 16 Q64 4 74 6" fill="none" stroke="${OL}" stroke-width="3"/>`},
  // 8 The Oracle of Ferns: a bark-skinned dryad with fern antlers
  {bg:"#7ab88a", draw:()=>`
    ${[[-1],[1]].map(([d])=>`<path d="M${60+d*14} 40 Q${60+d*30} 20 ${60+d*44} 4" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M${60+d*14} 40 Q${60+d*30} 20 ${60+d*44} 4" fill="none" stroke="#5a8a3a" stroke-width="2"/>${[0,1,2,3,4].map(i=>`<ellipse cx="${60+d*(20+i*6)}" cy="${30-i*6}" rx="7" ry="3" transform="rotate(${d*-40} ${60+d*(20+i*6)} ${30-i*6})" ${st("#6ac04a",1.5)}/>`).join("")}`).join("")}
    <path d="M12 122 Q14 88 60 84 Q106 88 108 122Z" ${st("#3a7a4a")}/>${[0,1,2,3].map(i=>`<ellipse cx="${30+i*20}" cy="${96+(i%2)*6}" rx="9" ry="5" ${st("#6ac04a",2)}/>`).join("")}
    <path d="M38 66 Q36 34 60 34 Q84 34 82 66 Q80 88 60 92 Q40 88 38 66Z" ${st("#a87a4a")}/>
    <path d="M46 44 Q50 60 46 80 M74 44 Q70 62 76 82 M60 36 L60 48" fill="none" stroke="${shade("#a87a4a",-0.35)}" stroke-width="2"/>
    ${eye(51,62,5,{glow:"#b8ff6a"})}${eye(69,62,5,{glow:"#b8ff6a"})}
    <path d="M54 78 Q60 81 66 78" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="60" cy="48" r="4" fill="#b8ff6a" stroke="${OL}" stroke-width="1.5"/>`},
  // 9 Vex Starshot: a cat-eared star ranger with a ray pistol
  {bg:"#2a2a5a", draw:()=>`
    ${[[14,20],[100,14],[106,48],[20,58],[90,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join("")}
    <path d="M12 122 Q14 86 60 84 Q106 86 108 122Z" ${st("#4a3a8a")}/><path d="M40 90 L80 90 L76 122 L44 122Z" fill="#6a5ab0"/><path d="M52 98 L56 106 L64 106 L58 112 L60 120 L52 114 L44 120 L46 112 L40 106 L48 106Z" fill="#ffd23f" stroke="${OL}" stroke-width="1.5"/>
    <path d="M90 92 L110 84 L114 92 L96 100Z" ${st("#c8c8d8",2.5)}/><circle cx="113" cy="88" r="3" fill="#7affc8"/>
    <path d="M36 50 L32 18 L54 36Z M84 50 L88 18 L66 36Z" ${st("#e85ab0")}/><path d="M38 42 L36 26 L48 36Z M82 42 L84 26 L72 36Z" fill="#ffc8e8"/>
    <path d="M34 66 Q30 32 60 30 Q90 32 86 66 Q86 82 78 88 L42 88 Q34 82 34 66Z" ${st("#e85ab0")}/>
    <ellipse cx="60" cy="66" rx="20" ry="21" ${st("#f6d4b4")}/>
    ${eye(52,66,5,{iris:"#8a4ae8",look:1})}${eye(68,66,5,{iris:"#8a4ae8",look:-1})}
    <path d="M54 78 Q60 82 66 78" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M38 50 Q60 40 82 50" fill="none" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/><path d="M60 38 L63 45 L70 45 L64 49 L66 56 L60 52 L54 56 L56 49 L50 45 L57 45Z" fill="#ffd23f" stroke="${OL}" stroke-width="1.5"/>`},
  // 10 Queen Isolde: a frost queen with an ice crown and high collar
  {bg:"#c8dcff", draw:()=>`
    <path d="M10 122 Q12 84 60 82 Q108 84 110 122Z" ${st("#5a6ad0")}/>
    <path d="M22 96 L14 56 L40 80Z M98 96 L106 56 L80 80Z" ${st("#e8f4ff",2.5)}/>
    <path d="M34 60 Q28 26 60 24 Q92 26 86 60 Q90 90 80 100 L40 100 Q30 90 34 60Z" ${st("#bcd4f4")}/>
    <ellipse cx="60" cy="64" rx="19" ry="21" ${st("#e8eeff")}/>
    ${eye(52,64,5,{iris:"#3a8ad8",look:1})}${eye(68,64,5,{iris:"#3a8ad8",look:-1})}
    <path d="M54 76 Q60 79 66 76" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="47" cy="72" r="3" fill="#a8c8ff" opacity=".7"/><circle cx="73" cy="72" r="3" fill="#a8c8ff" opacity=".7"/>
    <path d="M38 42 L40 20 L48 34 L54 10 L60 30 L66 10 L72 34 L80 20 L82 42 Q60 36 38 42Z" ${st("#a8e8ff",2.5)}/><path d="M54 10 L57 26" stroke="#fff" stroke-width="2"/>
    <circle cx="60" cy="36" r="4" fill="#3ab0e2" stroke="${OL}" stroke-width="1.5"/>`},
  // 11 Gorath the Mountain: a rock giant with moss and a forehead crystal
  {bg:"#a8a8b8", draw:()=>`
    <path d="M4 122 L10 88 L40 78 L80 78 L110 88 L116 122Z" ${st("#7a7a88")}/><path d="M30 92 L46 100 M74 98 L90 90" stroke="${shade("#7a7a88",-0.35)}" stroke-width="3"/>
    <path d="M28 70 L24 36 L40 18 L80 18 L96 36 L92 70 L76 86 L44 86Z" ${st("#8a8a98")}/>
    <path d="M24 36 L40 18 L80 18 L96 36 Q80 30 60 32 Q40 30 24 36Z" ${st("#5a9a3a")}/>${[[34,32],[52,26],[72,28],[88,34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" ${st("#6ab04a",2)}/>`).join("")}
    <path d="M60 36 L54 46 L60 54 L66 46Z" ${st("#c85aff",2.5)}/><path d="M57 44 L60 40" stroke="#fff" stroke-width="1.5"/>
    <path d="M38 58 L52 56 L52 62 L38 62Z M82 58 L68 56 L68 62 L82 62Z" fill="#ffb34d" stroke="${OL}" stroke-width="2.5"/>
    <path d="M40 74 L80 74 L76 84 L44 84Z" ${st("#6a6a78",2.5)}/><path d="M50 74 L50 80 M60 74 L60 82 M70 74 L70 80" stroke="${OL}" stroke-width="2"/>
    <path d="M36 46 L44 54 M84 44 L78 52" stroke="${shade("#8a8a98",-0.4)}" stroke-width="2.5"/>`},
  // 12 Captain Brinehook: one-eyed pirate captain with a tricorn and a parrot
  {bg:"#7ac0e0", draw:()=>`
    <path d="M10 122 Q12 86 60 82 Q108 86 110 122Z" ${st("#a8282a")}/><path d="M48 84 L60 104 L72 84" fill="none" stroke="#ffd23f" stroke-width="4"/>
    <g transform="translate(92,74)"><ellipse cx="0" cy="0" rx="12" ry="16" ${st("#3ab04a",3)}/><circle cx="0" cy="-16" r="9" ${st("#3ab04a",3)}/><path d="M6 -16 L14 -12 L6 -10Z" ${st("#ffd23f",2)}/><circle cx="2" cy="-18" r="2" fill="${OL}"/><path d="M-6 8 L-8 22 M4 10 L6 22" stroke="#e2453c" stroke-width="5" stroke-linecap="round"/></g>
    <ellipse cx="54" cy="64" rx="22" ry="23" ${st("#e8b890")}/>
    <path d="M34 72 Q36 96 54 98 Q72 96 74 72 Q64 80 54 80 Q44 80 34 72Z" ${st("#3a2a1a")}/>
    ${eye(46,62,5,{look:1})}<path d="M56 54 L70 70 M58 60 Q62 56 68 60 L68 68 Q62 70 58 66Z" ${st("#222",2.5)}/><path d="M34 52 L74 56" stroke="${OL}" stroke-width="2"/>
    <path d="M50 82 Q54 86 60 82" fill="none" stroke="#e8b890" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M16 46 Q54 30 92 46 Q84 26 54 22 Q24 26 16 46Z" ${st("#2a2a3a")}/><path d="M22 42 Q54 30 86 42" fill="none" stroke="#ffd23f" stroke-width="3"/><circle cx="54" cy="32" r="5" fill="#fff" stroke="${OL}" stroke-width="2"/>`},
  // 13 Pell the Tinkerer: a gnome inventor with a monocle and a wrench
  {bg:"#e8d8a0", draw:()=>`
    <path d="M86 30 L108 8 M100 4 Q112 0 114 10 L106 12 L104 20 Q94 18 100 4Z" ${st("#a8a8b8",3)}/><path d="M80 40 L98 18" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M80 40 L98 18" stroke="#8a8a98" stroke-width="4" stroke-linecap="round"/>
    <path d="M12 122 Q14 86 60 84 Q106 86 108 122Z" ${st("#4a7a5a")}/><rect x="44" y="96" width="32" height="20" rx="3" ${st("#8a5a34",2.5)}/>
    <path d="M24 64 Q14 54 22 44 Q30 58 34 58Z M96 64 Q106 54 98 44 Q90 58 86 58Z" ${st("#f4f4f4",2.5)}/>
    <ellipse cx="60" cy="66" rx="24" ry="22" ${st("#f2c8a0")}/>
    <ellipse cx="60" cy="74" rx="9" ry="8" ${st("#e8a080")}/>
    ${eye(48,62,4.5,{look:1})}<circle cx="72" cy="62" r="8" fill="#cfefff" fill-opacity=".6" stroke="#c8a040" stroke-width="3"/>${eye(72,62,4.5,{look:-1})}<path d="M80 64 Q88 74 84 86" fill="none" stroke="#c8a040" stroke-width="1.5"/>
    <path d="M40 84 Q60 104 80 84 Q70 90 60 90 Q50 90 40 84Z" ${st("#f4f4f4",2.5)}/>
    <path d="M30 50 Q34 6 60 2 Q86 6 90 50 Q60 40 30 50Z" ${st("#d83a2a")}/><path d="M30 50 Q60 40 90 50" fill="none" stroke="${OL}" stroke-width="3"/>`},
  // 14 Solenne Dawnwing: a winged paladin with a halo and golden armour
  {bg:"#ffe8b0", draw:()=>`
    <path d="M30 80 Q-4 60 4 20 Q20 44 36 56Z M90 80 Q124 60 116 20 Q100 44 84 56Z" ${st("#ffffff")}/><path d="M8 32 Q18 50 32 60 M112 32 Q102 50 88 60" fill="none" stroke="#d8d0c0" stroke-width="2"/>
    <ellipse cx="60" cy="18" rx="22" ry="6" fill="none" stroke="#ffd23f" stroke-width="5"/><ellipse cx="60" cy="18" rx="22" ry="6" fill="none" stroke="${OL}" stroke-width="1.5"/>
    <path d="M10 122 Q12 86 60 82 Q108 86 110 122Z" ${st("#e8c04a")}/><path d="M30 92 Q60 104 90 92" fill="none" stroke="${OL}" stroke-width="2.5"/><path d="M56 98 L64 98 L64 116 L56 116Z M50 104 L70 104" fill="none" stroke="#fff" stroke-width="3"/>
    <path d="M36 64 Q34 32 60 30 Q86 32 84 64 Q86 88 78 96 L42 96 Q34 88 36 64Z" ${st("#ffd87a")}/>
    <ellipse cx="60" cy="64" rx="19" ry="21" ${st("#f6d4b4")}/>
    ${eye(52,62,5,{look:1})}${eye(68,62,5,{look:-1})}
    <path d="M54 75 Q60 79 66 75" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>`},
  // 15 Bristle Thornback: a porcupine warrior with a spiked shield
  {bg:"#c8b090", draw:()=>`
    ${Array.from({length:11},(_,i)=>{ const a=Math.PI*(1.05+i*0.09), x=60+Math.cos(a)*44, y=64+Math.sin(a)*44; return `<path d="M${60+Math.cos(a)*24} ${64+Math.sin(a)*24} L${x} ${y}" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M${60+Math.cos(a)*24} ${64+Math.sin(a)*24} L${x} ${y}" stroke="${i%2?"#f4ecd8":"#6a5a4a"}" stroke-width="3" stroke-linecap="round"/>`; }).join("")}
    <path d="M12 122 Q14 86 60 84 Q106 86 108 122Z" ${st("#6a8a4a")}/>
    <circle cx="94" cy="100" r="18" ${st("#8a5a34")}/><circle cx="94" cy="100" r="6" fill="#c8c8d8" stroke="${OL}" stroke-width="2"/>${[0,60,120,180,240,300].map(a=>`<path d="M${94+Math.cos(a*Math.PI/180)*18} ${100+Math.sin(a*Math.PI/180)*18} l${Math.cos(a*Math.PI/180)*7} ${Math.sin(a*Math.PI/180)*7}" stroke="${OL}" stroke-width="3"/>`).join("")}
    <ellipse cx="60" cy="66" rx="24" ry="22" ${st("#a88a6a")}/><ellipse cx="60" cy="74" rx="16" ry="12" ${st("#e8d4b4")}/><ellipse cx="60" cy="68" rx="5" ry="4" fill="${OL}"/>
    ${eye(49,60,5,{look:1})}${eye(71,60,5,{look:-1})}
    <path d="M54 80 Q60 84 66 80" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>`},
  // 16 Grimbelle the Hexweaver: a witch with a crooked hat and a glowing potion
  {bg:"#9a7ac8", draw:()=>`
    <path d="M10 122 Q12 86 60 82 Q108 86 110 122Z" ${st("#3a2a5a")}/>
    <g transform="translate(92,96)"><path d="M-8 -14 L8 -14 L8 -8 Q16 0 12 10 Q0 18 -12 10 Q-16 0 -8 -8Z" ${st("#7affa8",2.5)}/><circle cx="-2" cy="-22" r="3" fill="#7affa8" opacity=".7"/><circle cx="4" cy="-30" r="2" fill="#7affa8" opacity=".5"/></g>
    <path d="M34 68 Q26 40 36 30 L84 30 Q94 40 86 68 Q88 92 80 100 L40 100 Q32 92 34 68Z" ${st("#2a2a2a")}/>
    <ellipse cx="60" cy="66" rx="19" ry="21" ${st("#b8d8a0")}/>
    ${eye(52,64,5,{look:1})}${eye(68,64,5,{look:-1})}
    <path d="M60 66 L66 76 L58 76" fill="none" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/><circle cx="68" cy="74" r="1.6" fill="${OL}"/>
    <path d="M52 81 Q60 85 68 80" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M16 44 L104 44 L80 36 L72 12 Q70 2 84 -2 Q62 0 58 14 L44 36Z" ${st("#4a2a7a")}/><path d="M40 40 L80 40" stroke="#c85aff" stroke-width="5"/>`},
  // 17 Cindra Emberheart: a fire knight with flaming hair
  {bg:"#f08a5a", draw:()=>`
    ${[[30,40,20],[42,22,26],[60,12,30],[78,22,26],[90,40,20]].map(([x,y,h])=>`<path d="M${x-10} ${y+20} Q${x-12} ${y} ${x} ${y-h*0.6} Q${x+12} ${y} ${x+10} ${y+20}Z" ${st("#ff7a2a",2.5)}/><path d="M${x-5} ${y+20} Q${x-4} ${y+6} ${x} ${y-h*0.2} Q${x+4} ${y+6} ${x+5} ${y+20}Z" fill="#ffe066"/>`).join("")}
    <path d="M10 122 Q12 86 60 82 Q108 86 110 122Z" ${st("#5a3a3a")}/><path d="M20 92 L40 84 L44 96 L24 104Z M100 92 L80 84 L76 96 L96 104Z" ${st("#c83a2a",2.5)}/><circle cx="60" cy="102" r="8" fill="#ff7a2a" stroke="${OL}" stroke-width="2.5"/>
    <ellipse cx="60" cy="66" rx="20" ry="21" ${st("#f0c098")}/>
    ${eye(52,64,5,{look:1,angry:1,side:1})}${eye(68,64,5,{look:-1,angry:1,side:-1})}
    <path d="M53 78 Q60 82 67 77" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M42 70 L46 74 M78 70 L74 74" stroke="#d8582a" stroke-width="2.5" stroke-linecap="round"/>`},
  // 18 Nyx Starveil: a moon priestess with a crescent circlet and starry veil
  {bg:"#2a2a6a", draw:()=>`
    ${[[16,20],[104,16],[20,90],[100,60],[30,50],[96,96]].map(([x,y])=>`<path d="M${x} ${y-4} L${x+1.2} ${y-1.2} L${x+4} ${y} L${x+1.2} ${y+1.2} L${x} ${y+4} L${x-1.2} ${y+1.2} L${x-4} ${y} L${x-1.2} ${y-1.2}Z" fill="#fff"/>`).join("")}
    <path d="M10 122 Q12 86 60 82 Q108 86 110 122Z" ${st("#3a3a8a")}/>
    <path d="M24 100 Q20 30 60 26 Q100 30 96 100 Q86 70 60 70 Q34 70 24 100Z" ${st("#5a4ab0")}/>${[[36,60],[84,56],[44,90],[80,88],[30,80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#ffe8a0"/>`).join("")}
    <path d="M38 62 Q36 36 60 36 Q84 36 82 62 Q84 82 76 88 L44 88 Q36 82 38 62Z" ${st("#e8e8ff")}/>
    <ellipse cx="60" cy="64" rx="18" ry="20" ${st("#d8c8f0")}/>
    ${eye(52,64,4.8,{look:1})}${eye(68,64,4.8,{look:-1})}
    <path d="M54 76 Q60 79 66 76" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M52 42 A10 10 0 1 0 68 42 A8 8 0 1 1 52 42Z" ${st("#ffe8a0",2)}/>`},
  // 19 Rexen Sunmane: a lion king with a blazing mane and sun crown
  {bg:"#ffc84a", draw:()=>`
    ${Array.from({length:16},(_,i)=>{ const a=i*Math.PI/8; return `<path d="M${60+Math.cos(a)*30} ${60+Math.sin(a)*30} L${60+Math.cos(a+0.2)*48} ${60+Math.sin(a+0.2)*48} L${60+Math.cos(a+0.4)*30} ${60+Math.sin(a+0.4)*30}Z" ${st(i%2?"#e8802a":"#d8602a",2)}/>`; }).join("")}
    <path d="M10 122 Q12 92 60 88 Q108 92 110 122Z" ${st("#a8282a")}/><path d="M30 96 Q60 108 90 96" fill="none" stroke="#ffd23f" stroke-width="4"/>
    <circle cx="60" cy="60" r="34" ${st("#c8602a")}/>
    <ellipse cx="60" cy="62" rx="24" ry="24" ${st("#f0b050")}/>
    <ellipse cx="60" cy="74" rx="13" ry="10" ${st("#fff0c8")}/><path d="M55 68 L65 68 L60 74Z" fill="${OL}"/>
    <path d="M60 74 L60 78 M60 78 Q55 82 51 79 M60 78 Q65 82 69 79" fill="none" stroke="${OL}" stroke-width="2" stroke-linecap="round"/>
    ${eye(50,58,5,{look:1})}${eye(70,58,5,{look:-1})}
    <path d="M42 36 L44 22 L52 30 L60 16 L68 30 L76 22 L78 36Z" ${st("#ffd23f",2.5)}/><circle cx="60" cy="31" r="3.5" fill="#e2453c" stroke="${OL}" stroke-width="1.5"/>`},
];
export function portrait(i){
  const H = HEROES_ART[i]||HEROES_ART[0];
  const id="pb"+(nextId());
  const inner = `<radialGradient id="${id}" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="${shade(H.bg,0.35)}"/><stop offset="1" stop-color="${shade(H.bg,-0.2)}"/></radialGradient><rect width="120" height="120" fill="url(#${id})"/>` + paint(H.draw(), "h"+i+"_");
  return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}
