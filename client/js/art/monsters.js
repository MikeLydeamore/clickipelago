// Monster archetypes. Each A.<kind>(palette, options, rng) returns the inner SVG for a 200x200 creature
// standing with its feet near y=190. Themes (themes.js) pick an archetype + palette + options per monster.
import { OL, SW, nextId, shade, st, shadowEl, shine, clipShade, spikyEllipse } from "./util.js";
import { eye, eyes, mouth, crown, horns } from "./faces.js";

// archetypes (viewBox 0 0 200 200, feet ~y=190)
export const A = {};
A.blob = (p, o, r) => {
  const d = `M28 188 C18 120 44 48 100 44 C156 48 182 120 172 188 Q136 178 100 188 Q64 178 28 188 Z`;
  const id = "c"+(nextId());
  let s = shadowEl(100,70);
  if (o.spikes) for (let i=0;i<5;i++){ const x=50+i*25, y=60-Math.sin(i/4*Math.PI)*18+ (i%2?10:0); s+=`<path d="M${x-12} ${y+30} L${x} ${y-8} L${x+12} ${y+30}Z" ${st(o.spikeCol||shade(p.a,-0.2),4)}/>`; }
  s += `<path d="${d}" ${st(p.a)} ${o.alpha?`fill-opacity="${o.alpha}"`:""}/>` + clipShade(d,p.a,id);
  s += `<path d="${d}" fill="none" stroke="${OL}" stroke-width="${SW}"/>`;
  if (o.lava) s += `<path d="M60 150 L75 130 L70 112 M130 160 L120 135 L135 120" stroke="${p.c}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if (o.stem) s += `<path d="M98 46 Q92 26 104 16" stroke="#4d7a2a" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M98 46 Q92 26 104 16" stroke="${OL}" stroke-width="2" fill="none"/>`;
  if (o.ribs) s += `<path d="M66 60 Q50 120 62 182 M100 46 L100 186 M134 60 Q150 120 138 182" stroke="${shade(p.a,-0.3)}" stroke-width="4" fill="none"/>`;
  s += shine(68,82,13,22);
  if (o.jack){ s += `<path d="M62 100 L84 92 L80 116Z M138 100 L116 92 L120 116Z" fill="#ffde59" stroke="${OL}" stroke-width="3"/><path d="M58 135 L72 150 L86 138 L100 152 L114 138 L128 150 L142 135 Q100 175 58 135Z" fill="#ffde59" stroke="${OL}" stroke-width="3"/>`; }
  else { s += eyes(100,108,o.eyeR||15,22,{angry:o.angry, iris:o.iris}); s += mouth(100,140,o.mouthW||18,o.mouth||"smile"); }
  if (o.drips) s += `<circle cx="52" cy="186" r="7" ${st(p.a,3.5)}/><circle cx="146" cy="188" r="5" ${st(p.a,3.5)}/>`;
  return s;
};
A.ghost = (p, o) => {
  const d = `M42 176 L42 98 C42 40 158 40 158 98 L158 176 Q145 162 132 176 Q119 162 106 176 Q93 162 80 176 Q67 162 54 176 Q48 170 42 176 Z`;
  const id="c"+(nextId());
  let s = shadowEl(100,48) + `<g transform="translate(0,-8)">`;
  if (o.tentacles){ for (let i=0;i<5;i++){ const x=58+i*21; s+=`<path d="M${x} 160 q-8 18 2 30 q8 10 -2 20" fill="none" stroke="${OL}" stroke-width="11" stroke-linecap="round"/><path d="M${x} 160 q-8 18 2 30 q8 10 -2 20" fill="none" stroke="${p.b}" stroke-width="5" stroke-linecap="round"/>`; } }
  s += `<path d="${d}" ${st(p.a)} fill-opacity="${o.alpha||0.95}"/>` + clipShade(d,p.a,id) + `<path d="${d}" fill="none" stroke="${OL}" stroke-width="${SW}"/>`;
  if (o.fluffy){ for (const [x,y,rr] of [[55,70,22],[90,48,26],[130,52,24],[155,80,18]]) s+=`<circle cx="${x}" cy="${y}" r="${rr}" ${st(p.a,4)}/>`; }
  s += `<path d="M42 120 Q24 128 30 148" ${st(p.a,4)} fill="none"/><path d="M158 120 Q176 128 170 148" ${st(p.a,4)} fill="none"/>`;
  s += shine(72,78,12,20);
  s += o.hollow ? `<ellipse cx="80" cy="102" rx="11" ry="16" fill="${OL}"/><ellipse cx="120" cy="102" rx="11" ry="16" fill="${OL}"/><ellipse cx="100" cy="140" rx="10" ry="14" fill="${OL}"/>`
                : eyes(100,104,13,20,{angry:o.angry, glow:o.glow}) + mouth(100,136,14,o.mouth||"open");
  return s + `</g>`;
};
A.critter = (p, o, r) => {
  let s = shadowEl(100,62);
  const cy = 128;
  // ears behind
  const e = o.ears||"round";
  if (e==="long") s += `<ellipse cx="75" cy="52" rx="13" ry="38" transform="rotate(-12 75 52)" ${st(p.a)}/><ellipse cx="75" cy="56" rx="6" ry="26" transform="rotate(-12 75 56)" fill="${p.b}"/><ellipse cx="125" cy="52" rx="13" ry="38" transform="rotate(12 125 52)" ${st(p.a)}/><ellipse cx="125" cy="56" rx="6" ry="26" transform="rotate(12 125 56)" fill="${p.b}"/>`;
  if (e==="pointy") s += `<path d="M52 92 L60 38 L92 78Z" ${st(p.a)}/><path d="M148 92 L140 38 L108 78Z" ${st(p.a)}/><path d="M62 82 L64 54 L82 76Z" fill="${p.b}"/><path d="M138 82 L136 54 L118 76Z" fill="${p.b}"/>`;
  if (e==="huge") s += `<path d="M58 100 L30 22 L96 76Z" ${st(p.a)}/><path d="M142 100 L170 22 L104 76Z" ${st(p.a)}/><path d="M60 88 L42 40 L86 76Z" fill="${p.b}"/><path d="M140 88 L158 40 L114 76Z" fill="${p.b}"/>`;
  if (e==="round") s += `<circle cx="58" cy="78" r="18" ${st(p.a)}/><circle cx="142" cy="78" r="18" ${st(p.a)}/><circle cx="58" cy="78" r="9" fill="${p.b}"/><circle cx="142" cy="78" r="9" fill="${p.b}"/>`;
  if (o.tail) s += `<path d="M150 160 Q190 150 182 112" fill="none" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><path d="M150 160 Q190 150 182 112" fill="none" stroke="${p.a}" stroke-width="8" stroke-linecap="round"/>`;
  // feet
  s += `<ellipse cx="72" cy="182" rx="20" ry="11" ${st(shade(p.a,-0.15))}/><ellipse cx="128" cy="182" rx="20" ry="11" ${st(shade(p.a,-0.15))}/>`;
  const body = o.fur ? spikyEllipse(100,cy,62,58,18,0.1) : o.spiny ? spikyEllipse(100,cy,62,58,14,0.22) : `M38 ${cy} A62 58 0 1 0 162 ${cy} A62 58 0 1 0 38 ${cy} Z`;
  const id="c"+(nextId());
  s += `<path d="${body}" ${st(p.a)}/>` + clipShade(body,p.a,id) + `<path d="${body}" fill="none" stroke="${OL}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  if (o.belly!==false) s += `<ellipse cx="100" cy="${cy+22}" rx="36" ry="28" fill="${p.b}"/>`;
  if (o.cap){ s += `<path d="M30 92 Q34 30 100 26 Q166 30 170 92 Q100 108 30 92Z" ${st(o.cap)}/>`; for (const [x,y,rr] of [[70,54,9],[112,44,11],[146,70,7],[92,78,6]]) s+=`<circle cx="${x}" cy="${y}" r="${rr}" fill="#fff8e8"/>`; }
  if (o.hornsCol) s += horns(100,78,30,40,o.hornsCol);
  if (o.ram) s += `<path d="M62 82 C30 70 26 120 52 118 C66 116 64 100 56 98" fill="none" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><path d="M62 82 C30 70 26 120 52 118 C66 116 64 100 56 98" fill="none" stroke="${o.ram}" stroke-width="9" stroke-linecap="round"/><path d="M138 82 C170 70 174 120 148 118 C134 116 136 100 144 98" fill="none" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><path d="M138 82 C170 70 174 120 148 118 C134 116 136 100 144 98" fill="none" stroke="${o.ram}" stroke-width="9" stroke-linecap="round"/>`;
  // arms
  s += `<ellipse cx="44" cy="${cy+18}" rx="12" ry="18" transform="rotate(25 44 ${cy+18})" ${st(p.a,4)}/><ellipse cx="156" cy="${cy+18}" rx="12" ry="18" transform="rotate(-25 156 ${cy+18})" ${st(p.a,4)}/>`;
  s += shine(70,96,11,18);
  if (o.frog){ s += `<circle cx="72" cy="78" r="22" ${st(p.a)}/><circle cx="128" cy="78" r="22" ${st(p.a)}/>` + eyes(100,76,14,28,{angry:o.angry}) + `<path d="M50 126 Q100 168 150 126" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`; }
  else {
    s += eyes(100,cy-12,o.eyeR||13,22,{angry:o.angry, glow:o.glow});
    if (o.beak) s += `<path d="M86 ${cy+4} L114 ${cy+4} L100 ${cy+24}Z" ${st(o.beak,4)}/>`;
    else if (o.snout) s += `<ellipse cx="100" cy="${cy+12}" rx="20" ry="14" ${st(o.snout,4)}/><ellipse cx="93" cy="${cy+12}" rx="3.5" ry="5" fill="${OL}"/><ellipse cx="107" cy="${cy+12}" rx="3.5" ry="5" fill="${OL}"/>` + (o.tusks?`<path d="M80 ${cy+20} Q74 ${cy+6} 82 ${cy}" ${st("#fff",3)}/><path d="M120 ${cy+20} Q126 ${cy+6} 118 ${cy}" ${st("#fff",3)}/>`:"");
    else if (o.nose) s += `<ellipse cx="100" cy="${cy+4}" rx="7" ry="5" fill="${o.nose}" stroke="${OL}" stroke-width="2.5"/>` + mouth(100,cy+16,12,o.mouth||"smile");
    else s += mouth(100,cy+14,o.mouthW||14,o.mouth||"smile");
  }
  return s;
};
A.flyer = (p, o) => {
  let s = shadowEl(100,40) + `<g transform="translate(0,-14)">`;
  const wing = o.feather
    ? (sx)=>`<path d="M100 110 Q${100+sx*60} 60 ${100+sx*92} 74 Q${100+sx*80} 94 ${100+sx*88} 106 Q${100+sx*70} 112 ${100+sx*76} 128 Q${100+sx*50} 126 100 130Z" ${st(p.c)}/>`
    : (sx)=>`<path d="M100 104 L${100+sx*92} 70 Q${100+sx*86} 98 ${100+sx*94} 118 Q${100+sx*74} 110 ${100+sx*70} 132 Q${100+sx*56} 118 ${100+sx*44} 136 Q${100+sx*36} 120 100 126Z" ${st(p.c)}/>`;
  s += wing(-1)+wing(1);
  if (o.ears) s += `<path d="M70 82 L66 40 L92 70Z" ${st(p.a)}/><path d="M130 82 L134 40 L108 70Z" ${st(p.a)}/>`;
  if (o.tufts) s += `<path d="M66 80 L58 46 L86 66Z" ${st(shade(p.a,-0.2))}/><path d="M134 80 L142 46 L114 66Z" ${st(shade(p.a,-0.2))}/>`;
  const body = `M56 110 A44 44 0 1 0 144 110 A44 44 0 1 0 56 110Z`; const id="c"+(nextId());
  s += `<path d="${body}" ${st(p.a)}/>`+clipShade(body,p.a,id)+`<path d="${body}" fill="none" stroke="${OL}" stroke-width="${SW}"/>`;
  if (o.belly) s += `<ellipse cx="100" cy="126" rx="24" ry="20" fill="${p.b}"/>`;
  s += shine(78,92,9,14);
  s += eyes(100,102,o.eyeR||12,17,{angry:o.angry, glow:o.glow});
  s += o.beak ? `<path d="M90 116 L110 116 L100 132Z" ${st(o.beak,3.5)}/>` : mouth(100,122,12,o.mouth||"fangs");
  s += `<path d="M86 152 l-4 10 M90 152 l0 11 M110 152 l0 11 M114 152 l4 10" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`;
  return s+`</g>`;
};
A.bug = (p, o) => {
  let s = shadowEl(100,70);
  for (let i=0;i<3;i++){ const x=78+i*24; s+=`<path d="M${x} 150 Q${x-14} 168 ${x-20} 188" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M${x+6} 150 Q${x+18} 170 ${x+22} 188" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>`; }
  if (o.wings) s += `<ellipse cx="118" cy="82" rx="22" ry="38" transform="rotate(25 118 82)" fill="#dff6ff" fill-opacity=".75" stroke="${OL}" stroke-width="4"/><ellipse cx="142" cy="88" rx="18" ry="32" transform="rotate(45 142 88)" fill="#dff6ff" fill-opacity=".75" stroke="${OL}" stroke-width="4"/>`;
  if (o.scorpion){ s += `<path d="M150 140 Q190 110 170 64 Q150 34 118 54" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M150 140 Q190 110 170 64 Q150 34 118 54" fill="none" stroke="${p.a}" stroke-width="13" stroke-linecap="round" stroke-dasharray="14 4"/><path d="M118 54 L98 60 L116 40Z" ${st("#fff1d6",4)}/>`;
    s += `<path d="M48 136 Q22 120 26 96" fill="none" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M48 136 Q22 120 26 96" fill="none" stroke="${p.a}" stroke-width="7" stroke-linecap="round"/><path d="M26 100 C6 92 10 64 30 70 L28 82 L40 76 C44 92 36 100 26 100Z" ${st(p.a,4)}/>`; }
  const ab = `M100 142 A44 36 0 1 0 188 142 A44 36 0 1 0 100 142Z`;
  s += `<path d="${ab}" ${st(p.a)} transform="translate(-22,0)"/>`;
  if (o.stripes) s += `<path d="M118 112 Q126 142 118 172 M140 108 Q150 142 140 176" fill="none" stroke="${p.c}" stroke-width="10" transform="translate(-22,0)"/><path d="${ab}" fill="none" stroke="${OL}" stroke-width="${SW}" transform="translate(-22,0)"/>`;
  if (o.shell) s += `<path d="M78 108 Q122 96 164 140 Q124 182 78 176Z" ${st(p.c)}/><path d="M80 142 L162 140" stroke="${OL}" stroke-width="4"/>`;
  if (o.stinger) s += `<path d="M164 146 L188 150 L164 156Z" ${st("#333",3)}/>`;
  s += `<circle cx="70" cy="128" r="34" ${st(p.b)}/>` + shine(58,112,7,12);
  if (o.antennae) s += `<path d="M58 98 Q48 66 34 62 M80 96 Q86 66 100 58" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="34" cy="62" r="6" fill="${p.c}" stroke="${OL}" stroke-width="3"/><circle cx="100" cy="58" r="6" fill="${p.c}" stroke="${OL}" stroke-width="3"/>`;
  if (o.proboscis) s += `<path d="M48 140 L18 160" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
  s += eyes(70,122,11,14,{angry:o.angry}) + mouth(70,146,10,o.mouth||"fangs");
  return s;
};
A.golem = (p, o) => {
  let s = shadowEl(100,72);
  s += `<path d="M44 120 L22 150 L30 182 L56 176 L60 140Z" ${st(shade(p.a,-0.12))}/><path d="M156 120 L178 150 L170 182 L144 176 L140 140Z" ${st(shade(p.a,-0.12))}/>`;
  s += `<path d="M66 180 L60 150 L80 150 L86 188Z" ${st(shade(p.a,-0.2))}/><path d="M134 180 L140 150 L120 150 L114 188Z" ${st(shade(p.a,-0.2))}/>`;
  const body = `M50 92 L80 70 L124 72 L152 96 L146 156 L100 170 L56 154Z`; const id="c"+(nextId());
  s += `<path d="${body}" ${st(p.a)}/>`+clipShade(body,p.a,id)+`<path d="${body}" fill="none" stroke="${OL}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  s += `<path d="M76 100 L92 118 L84 136 M122 108 L112 128" fill="none" stroke="${o.crackCol||shade(p.a,-0.4)}" stroke-width="${o.crackCol?5:3.5}" stroke-linecap="round"/>`;
  s += `<path d="M72 74 L78 40 L118 36 L130 70 L100 84Z" ${st(shade(p.a,0.08))}/>`;
  if (o.crystals) s += `<path d="M58 90 L48 46 L72 78Z M146 92 L162 52 L136 80Z M100 38 L96 6 L112 34Z" ${st(p.c,4)}/><path d="M56 82 L52 60" stroke="#fff" stroke-width="3" opacity=".7"/>`;
  s += `<path d="M84 52 L98 58 L84 62Z M116 52 L102 58 L116 62Z" fill="${o.eyeCol||"#ffe066"}" stroke="${OL}" stroke-width="3"/>`;
  s += `<path d="M88 72 L112 72" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`;
  if (o.crown) s += crown(100,40,22);
  return s;
};
A.tree = (p, o) => {
  let s = shadowEl(100,70);
  if (o.cactus){
    const body=`M76 188 L76 60 Q76 30 100 30 Q124 30 124 60 L124 188Z`; const id="c"+(nextId());
    s += `<path d="M76 120 L52 120 Q40 120 40 106 L40 78 Q40 66 50 66 Q60 66 60 78 L60 100 L76 100" ${st(p.a)}/><path d="M124 136 L148 136 Q160 136 160 122 L160 92 Q160 80 150 80 Q140 80 140 92 L140 116 L124 116" ${st(p.a)}/>`;
    s += `<path d="${body}" ${st(p.a)}/>`+clipShade(body,p.a,id)+`<path d="${body}" fill="none" stroke="${OL}" stroke-width="${SW}"/>`;
    s += `<path d="M90 50 L90 180 M110 50 L110 180" stroke="${shade(p.a,-0.25)}" stroke-width="3"/>`;
    for (const [x,y] of [[80,80],[120,100],[82,150],[118,160],[46,90],[154,104]]) s+=`<path d="M${x} ${y} l-7 -4 M${x} ${y} l7 -4" stroke="#fff6d8" stroke-width="2.5"/>`;
    s += `<circle cx="100" cy="28" r="10" fill="#ff6fa8" stroke="${OL}" stroke-width="3"/>`;
    return s + eyes(100,84,11,14,{angry:o.angry}) + mouth(100,108,12,"teeth");
  }
  // roots + trunk
  s += `<path d="M58 190 Q66 170 72 150 L128 150 Q134 170 142 190 Q120 182 100 190 Q80 182 58 190Z" ${st(shade(p.a,-0.15))}/>`;
  const trunk = `M66 160 Q60 110 70 76 L130 76 Q140 110 134 160 Z`; const id="c"+(nextId());
  s += `<path d="M70 110 Q34 100 26 70" fill="none" stroke="${OL}" stroke-width="18" stroke-linecap="round"/><path d="M70 110 Q34 100 26 70" fill="none" stroke="${p.a}" stroke-width="10" stroke-linecap="round"/><path d="M130 110 Q166 100 174 70" fill="none" stroke="${OL}" stroke-width="18" stroke-linecap="round"/><path d="M130 110 Q166 100 174 70" fill="none" stroke="${p.a}" stroke-width="10" stroke-linecap="round"/>`;
  s += `<path d="${trunk}" ${st(p.a)}/>`+clipShade(trunk,p.a,id)+`<path d="${trunk}" fill="none" stroke="${OL}" stroke-width="${SW}"/>`;
  s += `<path d="M80 92 Q78 120 84 150 M118 96 Q124 124 116 152" fill="none" stroke="${shade(p.a,-0.35)}" stroke-width="3"/>`;
  if (!o.dead){ for (const [x,y,rr] of [[60,64,30],[100,40,38],[142,62,30],[80,78,24],[124,80,24],[26,64,16],[174,64,16]]) s+=`<circle cx="${x}" cy="${y}" r="${rr}" ${st(p.c)}/>`; s += `<circle cx="88" cy="30" r="10" fill="#fff" opacity=".3"/>`; if (o.fruit) for (const [x,y] of [[70,50],[120,34],[148,70]]) s+=`<circle cx="${x}" cy="${y}" r="6" fill="${o.fruit}" stroke="${OL}" stroke-width="2.5"/>`; }
  else s += `<path d="M78 78 L60 40 M60 40 L44 36 M60 40 L58 22 M122 78 L140 36 L158 30 M140 36 L136 18 M100 76 L102 30" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M78 78 L60 40 M60 40 L44 36 M60 40 L58 22 M122 78 L140 36 L158 30 M140 36 L136 18 M100 76 L102 30" fill="none" stroke="${p.a}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<ellipse cx="86" cy="112" rx="10" ry="12" fill="${OL}"/><ellipse cx="116" cy="112" rx="10" ry="12" fill="${OL}"/><circle cx="86" cy="114" r="4" fill="${o.glow||"#ffe066"}"/><circle cx="116" cy="114" r="4" fill="${o.glow||"#ffe066"}"/>`;
  s += `<path d="M86 136 Q101 128 116 136 Q101 148 86 136Z" fill="${OL}"/>`;
  if (o.crown) s += crown(100,12,22);
  return s;
};
A.crab = (p, o) => {
  let s = shadowEl(100,78);
  for (let i=0;i<3;i++){ s+=`<path d="M${70-i*8} 150 Q${44-i*12} 160 ${40-i*10} 188 M${130+i*8} 150 Q${156+i*12} 160 ${160+i*10} 188" fill="none" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M${70-i*8} 150 Q${44-i*12} 160 ${40-i*10} 188 M${130+i*8} 150 Q${156+i*12} 160 ${160+i*10} 188" fill="none" stroke="${shade(p.a,-0.1)}" stroke-width="3" stroke-linecap="round"/>`; }
  const claw = (sx)=>`<path d="M${100+sx*48} 130 Q${100+sx*72} 116 ${100+sx*66} 96" fill="none" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M${100+sx*48} 130 Q${100+sx*72} 116 ${100+sx*66} 96" fill="none" stroke="${p.a}" stroke-width="7" stroke-linecap="round"/>
    <path d="M${100+sx*66} 98 C${100+sx*100} 96 ${100+sx*98} 50 ${100+sx*74} 52 L${100+sx*78} 72 L${100+sx*60} 70 C${100+sx*50} 82 ${100+sx*56} 98 ${100+sx*66} 98Z" ${st(p.c)}/>`;
  s += claw(-1)+claw(1);
  s += `<path d="M84 106 L80 72 M116 106 L120 72" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>` + eye(80,66,12,{look:1,angry:o.angry,side:1}) + eye(120,66,12,{look:-1,angry:o.angry,side:-1});
  const body=`M42 140 Q44 96 100 96 Q156 96 158 140 Q156 170 100 170 Q44 170 42 140Z`; const id="c"+(nextId());
  s += `<path d="${body}" ${st(p.a)}/>`+clipShade(body,p.a,id)+`<path d="${body}" fill="none" stroke="${OL}" stroke-width="${SW}"/>`;
  if (o.crystals) s += `<path d="M70 102 L66 74 L84 98Z M100 98 L100 64 L114 96Z M128 102 L138 76 L140 104Z" ${st(p.b,3.5)}/>`;
  if (o.mech) s += `<circle cx="100" cy="132" r="14" fill="${p.b}" stroke="${OL}" stroke-width="3"/><circle cx="100" cy="132" r="5" fill="#ff4040"/><path d="M60 120 L70 120 M130 120 L140 120" stroke="${OL}" stroke-width="3"/>`;
  s += shine(72,116,10,7,-10) + mouth(100,146,14,o.mouth||"grin");
  return s;
};
A.robot = (p, o) => {
  let s = shadowEl(100,62);
  if (o.drone){ s += `<g transform="translate(0,-16)"><ellipse cx="100" cy="40" rx="62" ry="8" ${st("#ddd",3)}/><path d="M100 48 L100 64" stroke="${OL}" stroke-width="5"/>`; }
  else { s += `<rect x="62" y="160" width="28" height="28" rx="5" ${st(shade(p.a,-0.25))}/><rect x="110" y="160" width="28" height="28" rx="5" ${st(shade(p.a,-0.25))}/>`; }
  s += `<path d="M58 118 L30 140 L36 160" fill="none" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M58 118 L30 140 L36 160" fill="none" stroke="${p.b}" stroke-width="7" stroke-linecap="round"/><path d="M142 118 L170 140 L164 160" fill="none" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M142 118 L170 140 L164 160" fill="none" stroke="${p.b}" stroke-width="7" stroke-linecap="round"/>`;
  s += `<circle cx="36" cy="162" r="9" ${st(p.c,4)}/><circle cx="164" cy="162" r="9" ${st(p.c,4)}/>`;
  s += `<rect x="54" y="104" width="92" height="64" rx="12" ${st(p.a)}/><rect x="54" y="140" width="92" height="28" rx="10" fill="${shade(p.a,-0.2)}"/><rect x="54" y="104" width="92" height="64" rx="12" fill="none" stroke="${OL}" stroke-width="${SW}"/>`;
  s += `<circle cx="100" cy="134" r="14" fill="${p.c}" stroke="${OL}" stroke-width="4"/>`;
  for (let i=0;i<8;i++){ const a=i*Math.PI/4; s+=`<rect x="${100+Math.cos(a)*14-3}" y="${134+Math.sin(a)*14-3}" width="6" height="6" fill="${p.c}" stroke="${OL}" stroke-width="2"/>`; }
  s += `<circle cx="100" cy="134" r="5" fill="${OL}"/>`;
  s += `<rect x="92" y="94" width="16" height="12" ${st(shade(p.a,-0.3),3)}/>`;
  s += `<rect x="62" y="46" width="76" height="52" rx="10" ${st(p.a)}/><path d="M100 46 L100 26" stroke="${OL}" stroke-width="5"/><circle cx="100" cy="22" r="7" fill="#ff5050" stroke="${OL}" stroke-width="3"/>`;
  s += `<rect x="72" y="58" width="22" height="16" rx="4" fill="${o.eyeCol||"#6ff"}" stroke="${OL}" stroke-width="3"/><rect x="106" y="58" width="22" height="16" rx="4" fill="${o.eyeCol||"#6ff"}" stroke="${OL}" stroke-width="3"/>`;
  if (o.angry) s += `<path d="M70 54 L94 60 M130 54 L106 60" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<rect x="80" y="80" width="40" height="10" rx="3" fill="${OL}"/><path d="M88 80 v10 M96 80 v10 M104 80 v10 M112 80 v10" stroke="${p.b}" stroke-width="2"/>`;
  s += `<circle cx="66" cy="110" r="3" fill="${OL}"/><circle cx="134" cy="110" r="3" fill="${OL}"/>`;
  if (o.crown) s += crown(100,48,24);
  return s + (o.drone?`</g>`:"");
};
A.skeleton = (p, o) => {
  const bone = p.a;
  let s = shadowEl(100,54);
  s += `<path d="M84 150 L78 188 M116 150 L122 188" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><path d="M84 150 L78 188 M116 150 L122 188" stroke="${bone}" stroke-width="6" stroke-linecap="round"/>`;
  s += `<path d="M70 100 L44 130 L52 150 M130 100 L156 130 L148 150" fill="none" stroke="${OL}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M70 100 L44 130 L52 150 M130 100 L156 130 L148 150" fill="none" stroke="${bone}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (o.robe) s += `<path d="M62 96 L138 96 L156 186 L44 186Z" ${st(o.robe)}/><path d="M100 96 L100 186" stroke="${shade(o.robe,-0.3)}" stroke-width="4"/>`;
  else { s += `<path d="M100 96 L100 152" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M100 96 L100 152" stroke="${bone}" stroke-width="5"/>`; for (let i=0;i<3;i++){ const y=106+i*14; s+=`<path d="M74 ${y} Q100 ${y+10} 126 ${y}" fill="none" stroke="${OL}" stroke-width="11" stroke-linecap="round"/><path d="M74 ${y} Q100 ${y+10} 126 ${y}" fill="none" stroke="${bone}" stroke-width="5" stroke-linecap="round"/>`; } s += `<ellipse cx="100" cy="152" rx="24" ry="9" ${st(bone,4)}/>`; }
  s += `<path d="M60 56 Q60 16 100 16 Q140 16 140 56 Q140 76 126 82 L126 96 L74 96 L74 82 Q60 76 60 56Z" ${st(bone)}/>`;
  s += `<path d="M84 84 L84 96 M94 84 L94 96 M106 84 L106 96 M116 84 L116 96" stroke="${OL}" stroke-width="3"/>`;
  s += `<ellipse cx="82" cy="56" rx="12" ry="14" fill="${OL}"/><ellipse cx="118" cy="56" rx="12" ry="14" fill="${OL}"/><circle cx="82" cy="58" r="5" fill="${o.glow||"#7dff9a"}"/><circle cx="118" cy="58" r="5" fill="${o.glow||"#7dff9a"}"/>`;
  s += `<path d="M100 66 L94 78 L106 78Z" fill="${OL}"/>`;
  if (o.pirate) s += `<path d="M50 34 Q100 -6 150 34 Q100 22 50 34Z" ${st("#222",4)}/><path d="M66 26 Q100 14 134 26" stroke="#c22" stroke-width="5" fill="none"/><path d="M96 20 l8 0 l-4 -6Z" fill="#fff"/>`;
  if (o.crown) s += crown(100,20,24);
  if (o.hood) s += `<path d="M52 70 Q50 4 100 4 Q150 4 148 70 Q132 30 100 28 Q68 30 52 70Z" ${st(o.hood)}/>`;
  return s;
};
A.humanoid = (p, o) => {
  let s = shadowEl(100,58);
  if (o.tail) s += `<path d="M120 160 Q170 170 168 130 L176 122" fill="none" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><path d="M120 160 Q170 170 168 130" fill="none" stroke="${p.a}" stroke-width="4"/><path d="M168 118 L182 124 L170 134Z" ${st(p.a,3)}/>`;
  s += `<rect x="70" y="150" width="24" height="38" rx="10" ${st(shade(p.a,-0.2))}/><rect x="106" y="150" width="24" height="38" rx="10" ${st(shade(p.a,-0.2))}/>`;
  const armUp = o.armsUp;
  s += armUp ? `<path d="M60 110 Q30 90 34 54" fill="none" stroke="${OL}" stroke-width="24" stroke-linecap="round"/><path d="M60 110 Q30 90 34 54" fill="none" stroke="${p.a}" stroke-width="15" stroke-linecap="round"/><path d="M140 110 Q170 90 166 54" fill="none" stroke="${OL}" stroke-width="24" stroke-linecap="round"/><path d="M140 110 Q170 90 166 54" fill="none" stroke="${p.a}" stroke-width="15" stroke-linecap="round"/>`
             : `<path d="M60 104 Q38 124 42 152" fill="none" stroke="${OL}" stroke-width="24" stroke-linecap="round"/><path d="M60 104 Q38 124 42 152" fill="none" stroke="${p.a}" stroke-width="15" stroke-linecap="round"/><path d="M140 104 Q162 124 158 152" fill="none" stroke="${OL}" stroke-width="24" stroke-linecap="round"/><path d="M140 104 Q162 124 158 152" fill="none" stroke="${p.a}" stroke-width="15" stroke-linecap="round"/>`;
  const body = o.fur ? spikyEllipse(100,128,48,40,16,0.12) : `M54 128 Q54 90 100 90 Q146 90 146 128 Q146 162 100 162 Q54 162 54 128Z`;
  const id="c"+(nextId());
  s += `<path d="${body}" ${st(p.b)}/>`+clipShade(body,p.b,id)+`<path d="${body}" fill="none" stroke="${OL}" stroke-width="${SW}"/>`;
  if (o.wraps) s += `<path d="M58 110 L142 122 M56 132 L144 124 M60 148 L140 140" stroke="${shade(p.b,-0.25)}" stroke-width="4"/>`;
  if (o.belt) s += `<rect x="56" y="140" width="88" height="10" fill="${o.belt}" stroke="${OL}" stroke-width="3"/>`;
  const head = o.fur ? spikyEllipse(100,64,38,36,14,0.12) : `M62 64 A38 36 0 1 0 138 64 A38 36 0 1 0 62 64Z`;
  if (o.hornsCol) s += horns(100,44,22,30,o.hornsCol);
  s += `<path d="${head}" ${st(p.a)}/>` + shine(82,48,8,12);
  if (o.wraps) s += `<path d="M64 52 L136 60 M62 74 L138 68" stroke="${shade(p.a,-0.25)}" stroke-width="4"/>`;
  s += o.wraps ? eye(86,64,8,{glow:"#ffe066"})+eye(114,64,8,{glow:"#ffe066"}) : eyes(100,60,o.eyeR||10,16,{angry:o.angry, glow:o.glow});
  s += mouth(100,82,12,o.mouth||"grin");
  if (o.hat==="pirate") s += `<path d="M52 44 Q100 0 148 44 Q100 30 52 44Z" ${st("#222",4)}/><path d="M96 26 l8 0 l-4 -6Z" fill="#fff"/>`;
  if (o.hat==="witch") s += `<path d="M48 38 L152 38 L128 30 L106 -10 L84 30Z" ${st("#3b2a55",4)}/>`;
  if (o.bolt) s += `<path d="M170 20 L150 56 L166 56 L146 96" fill="none" stroke="#ffe94d" stroke-width="7" stroke-linejoin="round"/><path d="M170 20 L150 56 L166 56 L146 96" fill="none" stroke="${OL}" stroke-width="2"/>`;
  if (o.crown) s += crown(100,32,22);
  return s;
};
A.eyeball = (p, o) => {
  let s = shadowEl(100,56) + `<g transform="translate(0,-12)">`;
  const n = o.many?7:5;
  for (let i=0;i<n;i++){ const x=50+i*(100/(n-1)), w=(i%2?1:-1)*12; s+=`<path d="M${x} 140 q${w} 22 0 38 q${-w} 12 ${w*0.6} 24" fill="none" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M${x} 140 q${w} 22 0 38 q${-w} 12 ${w*0.6} 24" fill="none" stroke="${p.b}" stroke-width="7" stroke-linecap="round"/>`; }
  const body=`M44 104 A56 56 0 1 0 156 104 A56 56 0 1 0 44 104Z`; const id="c"+(nextId());
  s += `<path d="${body}" ${st(p.a)}/>`+clipShade(body,p.a,id)+`<path d="${body}" fill="none" stroke="${OL}" stroke-width="${SW}"/>`;
  if (o.kraken){ s += `<path d="M60 70 Q100 20 140 70" fill="none" stroke="${shade(p.a,-0.25)}" stroke-width="5"/>` + eyes(100,100,16,24,{angry:true, iris:"#4a0b0b"}) + mouth(100,132,16,"teeth"); }
  else { s += `<circle cx="100" cy="100" r="30" fill="#fff6e6" stroke="${OL}" stroke-width="4"/><circle cx="100" cy="104" r="16" fill="${p.c}"/><circle cx="100" cy="104" r="7" fill="${OL}"/><circle cx="93" cy="96" r="5" fill="#fff"/>`;
    s += `<path d="M66 82 Q100 58 134 82" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>`; }
  s += shine(68,76,9,15);
  return s+`</g>`;
};
A.serpent = (p, o) => {
  let s = `<ellipse cx="100" cy="186" rx="74" ry="14" fill="${shade(o.ground||"#7a5a3a",-0.4)}" stroke="${OL}" stroke-width="4"/>`;
  const path = "M70 188 C60 140 140 130 132 92 C126 66 92 66 96 44";
  s += `<path d="${path}" fill="none" stroke="${OL}" stroke-width="46" stroke-linecap="round"/><path d="${path}" fill="none" stroke="${p.a}" stroke-width="36" stroke-linecap="round"/><path d="${path}" fill="none" stroke="${p.b}" stroke-width="14" stroke-linecap="round" stroke-dasharray="6 10" opacity=".85"/>`;
  s += `<path d="M70 50 Q58 18 96 12 Q140 10 138 44 Q140 70 104 72 Q66 74 70 50Z" ${st(p.a)}/>`;
  s += `<path d="M84 14 L78 -6 L96 10Z M112 12 L120 -8 L126 16Z" ${st(p.c,4)}/>`;
  s += eye(88,38,10,{angry:true,side:1,iris:"#600"}) + eye(118,38,10,{angry:true,side:-1,iris:"#600"});
  s += `<path d="M78 56 Q104 76 132 54 L130 62 Q104 82 80 62Z" fill="#3a0d14" stroke="${OL}" stroke-width="3"/><path d="M86 58 l4 8 l4 -7 M120 58 l-4 8 l-4 -7" fill="#fff" stroke="${OL}" stroke-width="2"/>`;
  return s;
};
A.dragon = (p, o) => {
  let s = shadowEl(100,80);
  const wing=(sx)=>`<path d="M${100+sx*20} 96 L${100+sx*90} 30 L${100+sx*84} 70 L${100+sx*98} 80 L${100+sx*80} 104 L${100+sx*94} 120 L${100+sx*44} 128Z" ${st(p.c)}/><path d="M${100+sx*20} 96 L${100+sx*84} 70 M${100+sx*20} 100 L${100+sx*80} 104" stroke="${OL}" stroke-width="3"/>`;
  s += wing(-1)+wing(1);
  s += `<path d="M130 170 Q182 176 186 140 L196 132" fill="none" stroke="${OL}" stroke-width="18" stroke-linecap="round"/><path d="M130 170 Q182 176 186 140" fill="none" stroke="${p.a}" stroke-width="10" stroke-linecap="round"/><path d="M186 124 L200 134 L184 144Z" ${st(p.c,3)}/>`;
  const body=`M56 140 Q56 100 100 100 Q144 100 144 140 Q144 182 100 182 Q56 182 56 140Z`; const id="c"+(nextId());
  s += `<ellipse cx="70" cy="180" rx="18" ry="10" ${st(shade(p.a,-0.2))}/><ellipse cx="130" cy="180" rx="18" ry="10" ${st(shade(p.a,-0.2))}/>`;
  s += `<path d="${body}" ${st(p.a)}/>`+clipShade(body,p.a,id)+`<path d="${body}" fill="none" stroke="${OL}" stroke-width="${SW}"/>`;
  s += `<path d="M82 112 Q100 120 118 112 M80 130 Q100 140 120 130 M82 150 Q100 160 118 150" fill="none" stroke="${p.b}" stroke-width="6" stroke-linecap="round"/>`;
  s += `<path d="M100 106 L100 70" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><path d="M100 106 L100 70" stroke="${p.a}" stroke-width="21" stroke-linecap="round"/>`;
  s += horns(100,40,22,34,p.b);
  s += `<path d="M60 52 Q60 22 100 20 Q140 22 140 52 Q142 70 126 76 L74 76 Q58 70 60 52Z" ${st(p.a)}/>`;
  s += `<ellipse cx="100" cy="68" rx="26" ry="12" ${st(shade(p.a,0.15),4)}/><circle cx="92" cy="66" r="3" fill="${OL}"/><circle cx="108" cy="66" r="3" fill="${OL}"/>`;
  s += eye(82,44,10,{angry:true,side:1,iris:p.c==="#fff"?"#600":"#600", sclera:"#ffe066"}) + eye(118,44,10,{angry:true,side:-1,iris:"#600",sclera:"#ffe066"});
  s += `<path d="M78 78 l5 9 l5 -8 M112 78 l5 9 l5 -8" fill="#fff" stroke="${OL}" stroke-width="2.5"/>`;
  if (o.fire) s += `<circle cx="40" cy="70" r="8" fill="#ffb34d" opacity=".9"/><circle cx="28" cy="58" r="5" fill="#ffe066" opacity=".9"/>`;
  return s;
};
