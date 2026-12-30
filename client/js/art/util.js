// Shared helpers for all art modules: outline style, colour maths, seeded random numbers,
// unique SVG ids, and paint() which turns flat colours into shaded gradients.

export const OL = "#2b1a10";      // outline
export const SW = 5;              // outline width
let uid = 0;
export function nextId(){ return uid++; }
export const artSettings = { eyeStyle: "plain" }; // "plain" or "lid"
export function hex2rgb(h){ h=h.replace("#",""); return [0,2,4].map(i=>parseInt(h.substr(i,2),16)); }
export function rgb2hex(r,g,b){ return "#"+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join(""); }
export function shade(h, f){ const [r,g,b]=hex2rgb(h); return f<0 ? rgb2hex(r*(1+f),g*(1+f),b*(1+f)) : rgb2hex(r+(255-r)*f,g+(255-g)*f,b+(255-b)*f); }
export function rng(seed){ let a=seed>>>0||1; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
export const st = (fill, w=SW) => `fill="${fill}" stroke="${OL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

export function shadowEl(cx=100, w=62){ return `<ellipse cx="${cx}" cy="191" rx="${w}" ry="9" fill="#000" opacity=".28"/>`; }
export function shine(x,y,rx,ry,rot=-25){ return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="#ffffff" opacity=".28"/><ellipse cx="${x-rx*0.2}" cy="${y-ry*0.3}" rx="${rx*0.45}" ry="${ry*0.4}" transform="rotate(${rot} ${x} ${y})" fill="#ffffff" opacity=".45"/>`; }
export function clipShade(pathD, col, id){ // darker lower half shading clipped to a shape
  return `<clipPath id="${id}"><path d="${pathD}"/></clipPath><ellipse cx="110" cy="210" rx="120" ry="70" fill="${shade(col,-0.25)}" clip-path="url(#${id})"/>`;
}
export function spikyEllipse(cx,cy,rx,ry,n,depth){
  let d=""; for(let i=0;i<=n*2;i++){ const a=Math.PI*2*i/(n*2), k=i%2?1:1-depth; d+=(i?"L":"M")+(cx+Math.cos(a)*rx*k).toFixed(1)+" "+(cy+Math.sin(a)*ry*k).toFixed(1)+" "; } return d+"Z";
}


export function paint(svg, prefix){
  const map={}; let n=0; let defs="";
  const out = svg.replace(/fill="(#[0-9a-fA-F]{6})"/g, (m,c)=>{
    const lc=c.toLowerCase();
    if (lc===OL || lc==="#ffffff" || lc==="#140a05" || lc==="#000000") return m;
    if (!map[lc]){ const id=prefix+"p"+(n++); map[lc]=id;
      defs += `<radialGradient id="${id}" cx="36%" cy="30%" r="78%"><stop offset="0" stop-color="${shade(lc,0.32)}"/><stop offset=".5" stop-color="${lc}"/><stop offset="1" stop-color="${shade(lc,-0.38)}"/></radialGradient>`; }
    return `fill="url(#${map[lc]})"`;
  });
  return `<defs>${defs}</defs>`+out;
}
