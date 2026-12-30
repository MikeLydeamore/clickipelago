// Face parts shared by monsters and hero portraits: eyes, mouths, crowns, horns.
import { OL, st, artSettings } from "./util.js";

// face parts
export function eye(x,y,r,o={}){

  let s;
  if (o.glow){ s = `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.glow}" stroke="${OL}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r*0.45}" fill="#fff" opacity=".85"/>`; }
  else {
    const lx = x+(o.look||0)*r*0.2, ly = y+r*0.1;
    s = `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.sclera||"#fffaf0"}" stroke="${OL}" stroke-width="3"/>`;
    s += `<ellipse cx="${lx}" cy="${ly}" rx="${r*0.5}" ry="${r*0.58}" fill="#140a05"/>`;
    s += `<circle cx="${lx-r*0.18}" cy="${ly-r*0.24}" r="${r*0.17}" fill="#ffffff"/>`;
    if (artSettings.eyeStyle==="lid") s += `<path d="M${x-r*1.02} ${y-r*0.15} Q${x} ${y-r*1.2} ${x+r*1.02} ${y-r*0.15}" fill="none" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>`;
  }
  if (o.angry){ const d=o.side||1; s += `<path d="M${x-r*1.15} ${y-r*(d>0?1.35:0.8)} L${x+r*1.15} ${y-r*(d>0?0.8:1.35)}" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>`; }
  return s;
}
export function eyes(x,y,r,gap,o={}){ return eye(x-gap,y,r,{...o,side:1,look:1}) + eye(x+gap,y,r,{...o,side:-1,look:-1}); }
export function mouth(x,y,w,type="smile",col="#7a2030"){
  switch(type){
    case "fangs": return `<path d="M${x-w} ${y} Q${x} ${y+w*0.7} ${x+w} ${y}" ${st(col,4)}/><path d="M${x-w*0.55} ${y+w*0.12} l${w*0.18} ${w*0.42} l${w*0.18} ${-w*0.36}Z M${x+w*0.55} ${y+w*0.12} l${-w*0.18} ${w*0.42} l${-w*0.18} ${-w*0.36}Z" fill="#fff" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`;
    case "open": return `<ellipse cx="${x}" cy="${y+w*0.2}" rx="${w*0.6}" ry="${w*0.45}" ${st(col,4)}/><ellipse cx="${x}" cy="${y+w*0.42}" rx="${w*0.32}" ry="${w*0.16}" fill="#e8687a"/>`;
    case "teeth": { let d=`M${x-w} ${y}`; for(let i=0;i<6;i++){ d+=` L${x-w+(i+0.5)*w/3} ${y+(i%2?0:w*0.3)}`; } d+=` L${x+w} ${y}`; return `<path d="M${x-w} ${y-2} Q${x} ${y+w*0.9} ${x+w} ${y-2} Z" ${st("#3a0d14",4)}/><path d="${d} Z" fill="#fff" stroke="${OL}" stroke-width="2"/>`; }
    case "flat": return `<path d="M${x-w*0.6} ${y} L${x+w*0.6} ${y}" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
    case "grin": return `<path d="M${x-w} ${y-w*0.15} Q${x} ${y+w*0.85} ${x+w} ${y-w*0.15} Q${x} ${y+w*0.3} ${x-w} ${y-w*0.15}Z" ${st(col,4)}/><path d="M${x-w*0.5} ${y+w*0.12} l${w*0.15} ${w*0.25} l${w*0.15} ${-w*0.2}" fill="#fff" stroke="${OL}" stroke-width="2"/>`;
    default: return `<path d="M${x-w} ${y} Q${x} ${y+w*0.8} ${x+w} ${y}" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
  }
}
export function crown(x,y,w,col="#ffcc33"){
  const h=w*0.7;
  return `<path d="M${x-w} ${y} L${x-w} ${y-h} L${x-w*0.5} ${y-h*0.45} L${x} ${y-h*1.15} L${x+w*0.5} ${y-h*0.45} L${x+w} ${y-h} L${x+w} ${y} Z" ${st(col,4)}/>
  <circle cx="${x}" cy="${y-h*0.35}" r="${w*0.14}" fill="#e23a4a" stroke="${OL}" stroke-width="2.5"/>
  <circle cx="${x-w*0.55}" cy="${y-h*0.25}" r="${w*0.09}" fill="#3ab0e2" stroke="${OL}" stroke-width="2"/><circle cx="${x+w*0.55}" cy="${y-h*0.25}" r="${w*0.09}" fill="#3ab0e2" stroke="${OL}" stroke-width="2"/>`;
}
export function horns(x,y,gap,len,col="#f2e6c9"){
  return `<path d="M${x-gap} ${y} Q${x-gap-len*0.6} ${y-len*0.4} ${x-gap-len*0.35} ${y-len} Q${x-gap+len*0.05} ${y-len*0.5} ${x-gap+len*0.3} ${y+2}Z" ${st(col,4)}/>
          <path d="M${x+gap} ${y} Q${x+gap+len*0.6} ${y-len*0.4} ${x+gap+len*0.35} ${y-len} Q${x+gap-len*0.05} ${y-len*0.5} ${x+gap-len*0.3} ${y+2}Z" ${st(col,4)}/>`;
}
