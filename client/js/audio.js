// Music and sound effects, synthesized in the browser with the Web Audio API (no audio files).
// One original looping theme plus short effects. Browsers only allow audio after a user gesture,
// so main.js calls SND.init() on the first click.
import { flags } from "./config.js";

let ctx=null, master, musicBus, sfxBus, comp;
const pref = (()=>{ try{ return JSON.parse(localStorage.getItem("clickipelago.audio")||"null") || {music:true, sfx:true, mv:0.5, sv:0.7}; }catch(e){ return {music:true, sfx:true, mv:0.5, sv:0.7}; } })();
const savePref = ()=>{ try{ localStorage.setItem("clickipelago.audio", JSON.stringify(pref)); }catch(e){} };
const mtof = m => 440*Math.pow(2,(m-69)/12);

function init(){
  if (ctx) { if (ctx.state==="suspended") ctx.resume(); return; }
  const AC = window.AudioContext||window.webkitAudioContext; if (!AC) return;
  ctx = new AC();
  comp = ctx.createDynamicsCompressor(); comp.threshold.value=-14; comp.ratio.value=4;
  master = ctx.createGain(); master.gain.value = 0.8;
  musicBus = ctx.createGain(); musicBus.gain.value = pref.music ? 0.22*pref.mv : 0;
  sfxBus = ctx.createGain(); sfxBus.gain.value = pref.sfx ? 0.5*pref.sv : 0;
  musicBus.connect(master); sfxBus.connect(master); master.connect(comp); comp.connect(ctx.destination);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate*0.5, ctx.sampleRate);
  const d=noiseBuf.getChannelData(0); for (let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
  startMusic();
}
let noiseBuf;

// ---------- primitive voices ----------
function tone(bus, t, freq, dur, {type="triangle", vol=0.3, attack=0.005, release=0.08, slide=0, cutoff=0, detune=0}={}){
  const o=ctx.createOscillator(), g=ctx.createGain();
  o.type=type; o.frequency.setValueAtTime(freq,t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20,freq*slide), t+dur);
  if (detune) o.detune.value=detune;
  g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+attack); g.gain.setValueAtTime(vol, t+Math.max(attack,dur-release)); g.gain.exponentialRampToValueAtTime(0.0001,t+dur+release);
  let node=o;
  if (cutoff){ const f=ctx.createBiquadFilter(); f.type="lowpass"; f.frequency.value=cutoff; o.connect(f); node=f; }
  node.connect(g); g.connect(bus); o.start(t); o.stop(t+dur+release+0.02);
}
function noise(bus, t, dur, {vol=0.2, type="highpass", freq=6000, q=0.7, sweep=0}={}){
  const s=ctx.createBufferSource(), f=ctx.createBiquadFilter(), g=ctx.createGain();
  s.buffer=noiseBuf; s.loop=true; f.type=type; f.frequency.setValueAtTime(freq,t); f.Q.value=q;
  if (sweep) f.frequency.exponentialRampToValueAtTime(freq*sweep, t+dur);
  g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  s.connect(f); f.connect(g); g.connect(bus); s.start(t); s.stop(t+dur+0.02);
}
function kick(bus,t,vol=0.5){ const o=ctx.createOscillator(), g=ctx.createGain(); o.frequency.setValueAtTime(140,t); o.frequency.exponentialRampToValueAtTime(42,t+0.12); g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.0001,t+0.18); o.connect(g); g.connect(bus); o.start(t); o.stop(t+0.2); }

// ---------- the theme: "Isles of Adventure" (original, C major, 16 bars) ----------
const BPM = 128, E8 = 60/BPM/2; // eighth-note length
const MEL = [
  [[76,2],[79,2],[84,2],[83,1],[81,1]], [[79,3],[76,1],[72,2],[76,2]], [[77,2],[81,2],[84,2],[81,1],[79,1]], [[79,4],[74,2],[71,2]],
  [[76,2],[79,2],[84,2],[86,1],[84,1]], [[81,3],[79,1],[76,2],[72,2]], [[77,2],[76,2],[74,2],[71,2]], [[72,6],[0,2]],
  [[81,2],[81,1],[79,1],[77,2],[81,2]], [[79,2],[79,1],[77,1],[74,2],[79,2]], [[76,2],[79,2],[83,2],[79,2]], [[81,4],[76,2],[0,2]],
  [[77,2],[81,2],[84,3],[84,1]], [[86,2],[84,2],[83,2],[81,2]], [[79,2],[76,2],[77,2],[81,2]], [[79,4],[74,2],[71,2]],
];
// chords per half-bar: [root midi, third, fifth]
const C=[48,52,55], Am=[45,48,52], F=[41,45,48], G=[43,47,50], Em=[40,43,47], CE=[40,48,52];
const CH = [ [C,C],[Am,Am],[F,F],[G,G], [C,C],[Am,Am],[F,G],[C,C], [F,F],[G,G],[Em,Em],[Am,Am], [F,F],[G,G],[CE,F],[G,G] ];
// flatten melody into per-eighth events
const melEvents=[]; MEL.forEach((bar,b)=>{ let pos=b*8; for (const [n,d] of bar){ melEvents.push({pos, n, d}); pos+=d; } });
const LOOP = 16*8;
let musicOn=false, nextT=0, step=0;
function scheduleStep(s, t){
  const bar=Math.floor(s/8), e=s%8, half=e<4?0:1, chord=CH[bar][half];
  // melody
  for (const ev of melEvents) if (ev.pos===s && ev.n) {
    tone(musicBus, t, mtof(ev.n), ev.d*E8*0.92, {type:"square", vol:0.11, cutoff:2600, release:0.06});
    tone(musicBus, t, mtof(ev.n), ev.d*E8*0.92, {type:"triangle", vol:0.10, release:0.08, detune:6});
  }
  // bass: oom-pah on quarters
  if (e%2===0){ const q=e/2; const n = q===0||q===2 ? chord[0]-12 : chord[2]-12; tone(musicBus, t, mtof(n), E8*1.6, {type:"triangle", vol:0.32, release:0.05}); }
  // arpeggio on off-beats, soft
  if (e%2===1){ const n = chord[(e>>1)%3]+12; tone(musicBus, t, mtof(n), E8*0.8, {type:"sine", vol:0.07, release:0.05}); }
  // pad at start of each half-bar
  if (e===0||e===4) for (const n of chord) tone(musicBus, t, mtof(n+12), E8*3.8, {type:"sawtooth", vol:0.022, attack:0.08, release:0.2, cutoff:900});
  // drums
  if (e===0||e===4) kick(musicBus,t,0.35);
  if (e===2||e===6) noise(musicBus,t,0.12,{vol:0.09,type:"bandpass",freq:1800,q:0.8});
  noise(musicBus,t,0.035,{vol: e%2?0.025:0.04, freq:8000});
}
function pump(){
  if (!ctx || !musicOn) return;
  const ahead = document.hidden ? 1.5 : 0.25;
  while (nextT < ctx.currentTime + ahead){ scheduleStep(step, nextT); nextT += E8; step = (step+1)%LOOP; }
}
function startMusic(){
  if (!ctx || musicOn) return;
  musicOn=true; nextT=ctx.currentTime+0.1; step=0;
  setInterval(pump, 60);
}

// ---------- sound effects ----------
let lastKill=0;
const fx = {
  kill(){ const t=ctx.currentTime; if (t-lastKill<0.06) return; lastKill=t; const n=[60,62,64,67][Math.floor(Math.random()*4)];
    tone(sfxBus,t,150,0.07,{type:"sine",vol:0.3,slide:0.45,release:0.05});
    tone(sfxBus,t,mtof(n),0.05,{type:"triangle",vol:0.16,cutoff:1600,release:0.08}); tone(sfxBus,t+0.05,mtof(n+7),0.06,{type:"triangle",vol:0.14,cutoff:1600,release:0.16}); },
  click(){ const t=ctx.currentTime; noise(sfxBus,t,0.04,{vol:0.12,type:"bandpass",freq:2500,q:1.2}); tone(sfxBus,t,180,0.05,{type:"sine",vol:0.12,slide:0.5}); },
  zone(){ const t=ctx.currentTime; [67,72,76,79].forEach((n,i)=>tone(sfxBus,t+i*0.06,mtof(n),0.09,{type:"square",vol:0.09,cutoff:3000})); noise(sfxBus,t,0.25,{vol:0.06,type:"bandpass",freq:800,sweep:4}); },
  area(){ const t=ctx.currentTime; [60,64,67,72,76,79,84].forEach((n,i)=>tone(sfxBus,t+i*0.07,mtof(n),0.14,{type:"square",vol:0.08,cutoff:3200})); [72,76,79].forEach(n=>tone(sfxBus,t+0.5,mtof(n),0.6,{type:"triangle",vol:0.1,release:0.3})); },
  boss(){ const t=ctx.currentTime; [[72,0],[76,0.1],[79,0.2],[84,0.3]].forEach(([n,d])=>tone(sfxBus,t+d,mtof(n),0.12,{type:"square",vol:0.1,cutoff:3000})); [72,76,79,84].forEach(n=>tone(sfxBus,t+0.42,mtof(n),0.55,{type:"triangle",vol:0.09,release:0.3})); },
  souls(){ const t=ctx.currentTime; [88,91,95,100].forEach((n,i)=>tone(sfxBus,t+0.5+i*0.05,mtof(n),0.18,{type:"sine",vol:0.07,release:0.2})); },
  item(prog){ const t=ctx.currentTime; const ns = prog?[79,84,88,91]:[91,96]; ns.forEach((n,i)=>tone(sfxBus,t+i*0.06,mtof(n),0.2,{type:"sine",vol:0.12,release:0.25})); },
  levelup(){ const t=ctx.currentTime; tone(sfxBus,t,mtof(76),0.07,{type:"square",vol:0.07,cutoff:2500,slide:1.5}); },
  ascend(){ const t=ctx.currentTime; noise(sfxBus,t,1.2,{vol:0.12,type:"bandpass",freq:300,sweep:12,q:1.5}); [60,64,67,72,76,79,84,88].forEach((n,i)=>tone(sfxBus,t+0.15*i,mtof(n),0.5,{type:"triangle",vol:0.08,release:0.4})); },
  fail(){ const t=ctx.currentTime; [67,63,60,55].forEach((n,i)=>tone(sfxBus,t+i*0.14,mtof(n),0.16,{type:"square",vol:0.08,cutoff:1800})); },
  trap(){ const t=ctx.currentTime; tone(sfxBus,t,110,0.45,{type:"sawtooth",vol:0.12,cutoff:900,slide:0.6}); tone(sfxBus,t,116,0.45,{type:"sawtooth",vol:0.1,cutoff:900,slide:0.6}); },
};
function play(name, arg){ if (!ctx || !pref.sfx || flags.headless) return; try{ fx[name](arg); }catch(e){} }
function setMusic(on){ pref.music=on; savePref(); if (ctx) musicBus.gain.setTargetAtTime(on?0.22*pref.mv:0, ctx.currentTime, 0.1); }
function setSfx(on){ pref.sfx=on; savePref(); if (ctx) sfxBus.gain.setTargetAtTime(on?0.5*pref.sv:0, ctx.currentTime, 0.05); }
export const SND = { init, play, setMusic, setSfx, pref };
