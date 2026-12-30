// Painted backgrounds (1000x520 SVG), one layout per theme, built from simple props.
import { OL, nextId, shade, rng } from "./util.js";
import { themeOf } from "./themes.js";

// backgrounds (1000x520)
export function hills(y, amp, col, seed, n=5){
  const r=rng(seed); let d=`M0 520 L0 ${y}`;
  const pts=[]; for (let i=0;i<=n;i++) pts.push([i*1000/n, y - r()*amp]);
  for (let i=0;i<n;i++){ const [x1,y1]=pts[i],[x2,y2]=pts[i+1]; d+=` Q${(x1+x2)/2} ${Math.min(y1,y2)-amp*0.5} ${x2} ${y2}`; }
  return `<path d="${d} L1000 520Z" fill="${col}"/>`;
}
export function mountains(y, h, col, seed, snow){
  const r=rng(seed); let s="";
  for (let i=0;i<6;i++){ const x=-60+i*200+r()*60, w=180+r()*120, hh=h*(0.6+r()*0.5);
    s+=`<path d="M${x-w/2} ${y} L${x} ${y-hh} L${x+w/2} ${y}Z" fill="${col}"/>`;
    if (snow) s+=`<path d="M${x-w*0.16} ${y-hh*0.68} L${x} ${y-hh} L${x+w*0.16} ${y-hh*0.68} L${x+w*0.06} ${y-hh*0.6} L${x} ${y-hh*0.7} L${x-w*0.07} ${y-hh*0.6}Z" fill="#fff"/>`; }
  return s;
}
export const P = {
  tree:(x,y,s,c,t)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-8" y="-40" width="16" height="44" fill="${t||"#6a4a2e"}" stroke="${OL}" stroke-width="3"/><circle cx="0" cy="-62" r="34" fill="${c}" stroke="${OL}" stroke-width="3"/><circle cx="-24" cy="-44" r="20" fill="${c}" stroke="${OL}" stroke-width="3"/><circle cx="24" cy="-44" r="20" fill="${c}" stroke="${OL}" stroke-width="3"/><circle cx="-10" cy="-72" r="9" fill="#fff" opacity=".25"/></g>`,
  pine:(x,y,s,c,snow)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-6" y="-20" width="12" height="24" fill="#5a3a22"/><path d="M0 -130 L-36 -60 L-20 -60 L-46 -14 L46 -14 L20 -60 L36 -60Z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${snow?`<path d="M0 -130 L-16 -100 L-6 -104 L0 -96 L8 -104 L16 -100Z" fill="#fff"/>`:""}</g>`,
  bush:(x,y,s,c)=>`<g transform="translate(${x},${y}) scale(${s})"><circle cx="-16" cy="-12" r="16" fill="${c}" stroke="${OL}" stroke-width="3"/><circle cx="14" cy="-14" r="18" fill="${c}" stroke="${OL}" stroke-width="3"/><circle cx="0" cy="-22" r="16" fill="${c}" stroke="${OL}" stroke-width="3"/></g>`,
  flower:(x,y,c)=>`<g transform="translate(${x},${y})"><path d="M0 0 L0 -16" stroke="#3a7a2a" stroke-width="3"/>${[0,72,144,216,288].map(a=>`<circle cx="${Math.cos(a*Math.PI/180)*5}" cy="${-18+Math.sin(a*Math.PI/180)*5}" r="4.5" fill="${c}"/>`).join("")}<circle cx="0" cy="-18" r="3.5" fill="#ffe066"/></g>`,
  rock:(x,y,s,c)=>`<path transform="translate(${x},${y}) scale(${s})" d="M-30 0 L-24 -22 L-4 -32 L20 -26 L32 0Z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`,
  crystal:(x,y,s,c)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-14 0 L-18 -40 L-6 -70 L4 -40 L0 0Z" fill="${c}" stroke="${OL}" stroke-width="3"/><path d="M0 0 L8 -50 L22 -30 L18 0Z" fill="${shade(c,0.25)}" stroke="${OL}" stroke-width="3"/><path d="M-10 -40 L-6 -62" stroke="#fff" stroke-width="3" opacity=".7"/></g>`,
  stalactite:(x,s,c)=>`<path transform="translate(${x},0) scale(${s})" d="M-24 0 L0 90 L24 0Z" fill="${c}" stroke="${OL}" stroke-width="3"/>`,
  cactus:(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-10 0 L-10 -70 Q-10 -82 0 -82 Q10 -82 10 -70 L10 0Z M-10 -34 L-24 -34 Q-30 -34 -30 -42 L-30 -56 Q-30 -62 -25 -62 Q-20 -62 -20 -56 L-20 -44 L-10 -44 M10 -44 L22 -44 L22 -58 Q22 -64 27 -64 Q32 -64 32 -58 L32 -40 Q32 -34 26 -34 L10 -34" fill="#5aa84a" stroke="${OL}" stroke-width="3"/></g>`,
  pyramid:(x,y,s,c)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-90 0 L0 -90 L90 0Z" fill="${c}" stroke="${OL}" stroke-width="3"/><path d="M0 -90 L90 0 L30 0Z" fill="${shade(c,-0.15)}"/></g>`,
  deadtree:(x,y,s,c)=>`<g transform="translate(${x},${y}) scale(${s})" fill="none" stroke="${c}" stroke-linecap="round"><path d="M0 0 L0 -90 M0 -50 L-30 -80 M0 -70 L26 -100 M-30 -80 L-44 -84 M26 -100 L34 -116" stroke-width="10"/></g>`,
  palm:(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 0 Q-6 -60 10 -120" fill="none" stroke="${OL}" stroke-width="16"/><path d="M0 0 Q-6 -60 10 -120" fill="none" stroke="#b07a3a" stroke-width="10"/>${[[-60,-110],[60,-100],[-40,-140],[50,-140],[0,-150]].map(([dx,dy])=>`<path d="M10 -120 Q${10+dx*0.5} ${dy-20} ${10+dx} ${dy+10}" fill="none" stroke="#2f8a2a" stroke-width="12" stroke-linecap="round"/>`).join("")}</g>`,
  grave:(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-18 0 L-18 -36 Q-18 -54 0 -54 Q18 -54 18 -36 L18 0Z" fill="#7a7a8a" stroke="${OL}" stroke-width="3"/><path d="M-8 -34 L8 -34 M0 -42 L0 -22" stroke="${OL}" stroke-width="3"/></g>`,
  house:(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-80" y="-120" width="160" height="120" fill="#2a2238" stroke="${OL}" stroke-width="3"/><path d="M-96 -120 L0 -200 L96 -120Z" fill="#1e182a" stroke="${OL}" stroke-width="3"/><rect x="40" y="-230" width="22" height="60" fill="#1e182a"/>${[[-50,-90],[20,-90],[-50,-50],[20,-50]].map(([a,b])=>`<rect x="${a}" y="${b}" width="28" height="26" fill="#ffd25a" opacity=".85"/>`).join("")}<circle cx="0" cy="-150" r="12" fill="#ffd25a" opacity=".85"/></g>`,
  gear:(x,y,r,c)=>{ let d=""; for(let i=0;i<16;i++){ const a=i*Math.PI/8, k=i%2?r:r*1.22; d+=(i?"L":"M")+(x+Math.cos(a)*k).toFixed(1)+" "+(y+Math.sin(a)*k).toFixed(1); } return `<path d="${d}Z" fill="${c}" stroke="${OL}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r*0.35}" fill="${shade(c,-0.3)}" stroke="${OL}" stroke-width="3"/>`; },
  cloud:(x,y,s,c="#fff",o=1)=>`<g transform="translate(${x},${y}) scale(${s})" opacity="${o}"><circle cx="-40" cy="0" r="26" fill="${c}"/><circle cx="0" cy="-14" r="36" fill="${c}"/><circle cx="40" cy="0" r="26" fill="${c}"/><rect x="-40" y="0" width="80" height="26" fill="${c}"/></g>`,
  building:(x,y,w,h,c)=>`<g><rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="${c}" stroke="${OL}" stroke-width="3"/>${Array.from({length:Math.floor(h/40)},(_,i)=>`<rect x="${x+w*0.2}" y="${y-h+14+i*40}" width="${w*0.22}" height="16" fill="#ffd27a" opacity=".7"/><rect x="${x+w*0.58}" y="${y-h+14+i*40}" width="${w*0.22}" height="16" fill="#ffd27a" opacity=".7"/>`).join("")}</g>`,
};
export function background(zone){
  const th = themeOf(zone); const r = rng(zone>0? Math.floor((zone-1)/10)*31+5 : 5);
  const gid="g"+(nextId());
  let s = `<svg viewBox="0 0 1000 520" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${th.sky[0]}"/><stop offset="1" stop-color="${th.sky[1]}"/></linearGradient></defs><rect width="1000" height="520" fill="url(#${gid})"/>`;
  const G = 400; // ground line
  switch (th.props){
    case "meadow":
      s += `<circle cx="830" cy="90" r="46" fill="#fff6a8"/><circle cx="830" cy="90" r="62" fill="#fff6a8" opacity=".3"/>` + P.cloud(200,90,1,"#fff",.9) + P.cloud(560,60,.7,"#fff",.8);
      s += hills(300,60,th.far,1) + hills(350,40,th.mid,2);
      for (let i=0;i<5;i++) s += P.tree(60+i*230+r()*40, 360, .8+r()*0.3, i%2?"#5fb03f":"#4e9a3a");
      s += `<path d="M560 380 L980 360" stroke="#8a5a35" stroke-width="5"/>`+[600,700,800,900].map(x=>`<rect x="${x}" y="350" width="8" height="34" fill="#a8743f" stroke="${OL}" stroke-width="2"/>`).join("");
      break;
    case "woods":
      s += hills(260,60,"#6a9a6a",3);
      for (let i=0;i<9;i++) s += P.pine(i*120+r()*40, 330, 1.2+r()*0.4, "#3f6a44");
      for (let i=0;i<7;i++) s += P.pine(i*160+60+r()*40, 380, 1.5+r()*0.4, "#2f5a34");
      s += `<g opacity=".25" fill="#fff8c8">${Array.from({length:6},(_,i)=>`<path d="M${150+i*150} 0 L${110+i*150} 400 L${190+i*150} 400Z"/>`).join("")}</g>`;
      break;
    case "caves":
      s += `<rect y="0" width="1000" height="520" fill="#1a1428" opacity=".4"/>`;
      for (let i=0;i<12;i++) s += P.stalactite(i*90+r()*40, .7+r()*0.9, "#3a3054");
      s += hills(330,50,th.far,4,6);
      for (let i=0;i<7;i++) s += P.crystal(40+i*150+r()*60, 390, .8+r()*0.8, ["#7fe6ff","#c85aff","#ff7ad8"][i%3]);
      s += `<g fill="#bff">${Array.from({length:20},()=>`<circle cx="${r()*1000}" cy="${r()*300}" r="${1+r()*2}" opacity=".6"/>`).join("")}</g>`;
      break;
    case "dunes":
      s += `<circle cx="780" cy="110" r="70" fill="#fff4c8"/><circle cx="780" cy="110" r="100" fill="#fff4c8" opacity=".3"/>`;
      s += P.pyramid(250,330,1.6,"#e8b060") + P.pyramid(420,330,1,"#d8a050");
      s += hills(320,40,th.far,5) + hills(370,30,th.mid,6);
      for (let i=0;i<4;i++) s += P.cactus(100+i*260+r()*60, 395, .9+r()*0.4);
      break;
    case "frost":
      s += mountains(340,220,"#c8dcf0",7,true) + mountains(370,150,"#a8c4e0",8,true);
      for (let i=0;i<8;i++) s += P.pine(i*140+r()*40, 395, 1.1+r()*0.4, "#2f5a54", true);
      s += `<g fill="#fff">${Array.from({length:40},()=>`<circle cx="${r()*1000}" cy="${r()*400}" r="${1.5+r()*2.5}" opacity=".8"/>`).join("")}</g>`;
      break;
    case "swamp":
      s += hills(300,40,th.far,9) ;
      for (let i=0;i<6;i++) s += P.deadtree(80+i*180+r()*40, 360, 1+r()*0.5, "#3a3020");
      s += `<rect y="360" width="1000" height="40" fill="#4a6a4a" opacity=".7"/>`;
      s += `<g fill="#e8ff7a">${Array.from({length:18},()=>`<circle cx="${r()*1000}" cy="${180+r()*200}" r="3" opacity=".8"/>`).join("")}</g>`;
      s += `<rect y="0" width="1000" height="520" fill="#c8e0b0" opacity=".12"/>`;
      break;
    case "cove":
      s += `<circle cx="160" cy="100" r="50" fill="#fff6c8"/>` + P.cloud(600,80,.9) + P.cloud(850,120,.6);
      s += `<rect y="250" width="1000" height="150" fill="${th.far}"/><path d="M0 270 Q50 260 100 270 T200 270 T300 270 T400 270 T500 270 T600 270 T700 270 T800 270 T900 270 T1000 270" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`;
      s += `<g transform="translate(700,250)"><path d="M-80 0 L80 0 L60 30 L-60 30Z" fill="#6a3a1a" stroke="${OL}" stroke-width="3"/><path d="M0 0 L0 -110" stroke="${OL}" stroke-width="5"/><path d="M0 -104 L56 -40 L0 -40Z" fill="#f4ecd8" stroke="${OL}" stroke-width="3"/><path d="M0 -110 L-22 -100 L0 -92Z" fill="#222"/></g>`;
      s += P.palm(80,400,1.1) + P.palm(920,400,1.3);
      break;
    case "manor":
      s += `<circle cx="780" cy="110" r="56" fill="#f4f0d8"/><circle cx="800" cy="98" r="54" fill="${th.sky[0]}" opacity=".0"/>`;
      s += hills(320,40,th.far,10) + P.house(520,340,1.1);
      for (let i=0;i<6;i++) s += P.grave(80+i*170+r()*40, 395, .9+r()*0.4);
      s += P.deadtree(100,360,1.3,"#1a1424") + P.deadtree(900,360,1.5,"#1a1424");
      s += `<g fill="#fff" opacity=".1">${Array.from({length:4},(_,i)=>`<ellipse cx="${i*280+100}" cy="380" rx="200" ry="20"/>`).join("")}</g>`;
      break;
    case "volcano":
      s += `<path d="M300 330 L470 110 L530 110 L700 330Z" fill="#2a1414" stroke="${OL}" stroke-width="3"/><path d="M470 110 Q500 150 490 200 Q520 170 530 110Z" fill="#ff7a2a"/><circle cx="500" cy="90" r="36" fill="#5a3030" opacity=".6"/><circle cx="530" cy="56" r="28" fill="#5a3030" opacity=".5"/>`;
      s += hills(340,40,th.far,11);
      for (let i=0;i<6;i++) s += P.rock(80+i*170+r()*40, 395, 1+r()*0.6, "#2a2020");
      s += `<path d="M0 392 Q250 380 500 395 T1000 388 L1000 404 L0 404Z" fill="#ff6a1a" opacity=".85"/>`;
      s += `<g fill="#ffb34d">${Array.from({length:24},()=>`<circle cx="${r()*1000}" cy="${r()*380}" r="${1.5+r()*2}" opacity=".8"/>`).join("")}</g>`;
      break;
    case "clock":
      for (let i=0;i<8;i++) s += P.building(i*130-20+r()*20, 360, 90+r()*30, 120+r()*140, i%2?"#7a5a3e":"#8a6a48");
      s += P.gear(160,140,50,"#c8a050") + P.gear(240,190,30,"#a88040") + P.gear(840,120,60,"#c8a050");
      s += `<g fill="#fff" opacity=".35">${[[300,60],[700,40],[500,90]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="30"/><circle cx="${x+30}" cy="${y-10}" r="24"/>`).join("")}</g>`;
      break;
    case "sky":
      for (let i=0;i<6;i++) s += P.cloud(r()*1000, 80+r()*200, .8+r()*0.8, "#fff", .85);
      s += `<g transform="translate(260,230)"><path d="M-90 0 L90 0 L40 60 L-40 60Z" fill="#8a6a4a" stroke="${OL}" stroke-width="3"/><rect x="-50" y="-80" width="100" height="80" fill="#e8e0f0" stroke="${OL}" stroke-width="3"/><path d="M-60 -80 L0 -130 L60 -80Z" fill="#6a8ad0" stroke="${OL}" stroke-width="3"/></g>`;
      s += `<g transform="translate(780,180) scale(.7)"><path d="M-90 0 L90 0 L40 60 L-40 60Z" fill="#8a6a4a" stroke="${OL}" stroke-width="3"/><rect x="-30" y="-120" width="60" height="120" fill="#e8e0f0" stroke="${OL}" stroke-width="3"/><path d="M-40 -120 L0 -170 L40 -120Z" fill="#6a8ad0" stroke="${OL}" stroke-width="3"/></g>`;
      s += P.cloud(150,380,2,"#fff") + P.cloud(500,390,2.4,"#fff") + P.cloud(860,380,2,"#fff");
      break;
    case "shadow":
      s += `<g fill="#fff">${Array.from({length:60},()=>`<circle cx="${r()*1000}" cy="${r()*360}" r="${0.8+r()*1.8}" opacity="${0.3+r()*0.6}"/>`).join("")}</g>`;
      s += `<circle cx="760" cy="120" r="70" fill="#c85aff" opacity=".25"/><circle cx="760" cy="120" r="44" fill="#1a0a2a" stroke="#c85aff" stroke-width="4"/>`;
      for (let i=0;i<5;i++){ const x=100+i*200+r()*40, y=150+r()*120; s += `<path d="M${x-50} ${y} L${x+50} ${y} L${x+20} ${y+40} L${x-10} ${y+30}Z" fill="#2a1a40" stroke="#6a3a9a" stroke-width="3"/>`; }
      s += hills(340,50,th.far,12);
      break;
  }
  s += `<rect x="0" y="${G}" width="1000" height="${520-G}" fill="${th.ground}"/><rect x="0" y="${G}" width="1000" height="8" fill="${shade(th.ground,0.15)}"/>`;
  s += `<path d="M0 ${G+40} Q500 ${G+20} 1000 ${G+40} L1000 520 L0 520Z" fill="${th.dirt}" opacity=".55"/>`;
  if (th.props==="meadow") for (let i=0;i<30;i++) s += P.flower(r()*1000, G+12+r()*90, ["#ff6fa8","#fff","#ffd23f","#a08aff"][i%4]);
  if (th.props==="meadow"||th.props==="woods") for (let i=0;i<4;i++) s+=P.bush(r()*1000, G+20, .9, "#4e9a3a");
  return s + `</svg>`;
}
