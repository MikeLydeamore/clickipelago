// The 12 themed areas (one per 10 zones, looping after zone 120) and monster() which picks and draws
// the monster for a given zone/kill. Looped areas get a hue shift and tougher name prefixes.
import { nextId, rng, paint } from "./util.js";
import { crown } from "./faces.js";
import { A } from "./monsters.js";

// themes
// each: name, sky gradient, ground, props, roster [ [archetype, palette, opts, name] ...4 ], boss
export const T = [
 { name:"Sunny Meadows", sky:["#8fd3ff","#d8f3ff"], far:"#8fcf6a", mid:"#6db84a", ground:"#7cc455", dirt:"#a97c4a", props:"meadow",
   adj:["Bouncy","Giggly","Fuzzy","Cheery","Sleepy","Wiggly"],
   roster:[["blob",{a:"#7ad65a",b:"#bff0a0",c:"#fff"},{},"Slime"],["critter",{a:"#f2d0d8",b:"#fff3f5"},{ears:"long",nose:"#ff8fa8"},"Bunny"],
           ["bug",{a:"#ffd23f",b:"#ffd23f",c:"#2b1a10"},{stripes:1,wings:1,antennae:1,stinger:1},"Buzzer"],["critter",{a:"#f4e2c4",b:"#fff6e6"},{ears:"none",cap:"#e2453c",belly:false},"Shroomling"]],
   boss:["blob",{a:"#53c13a",b:"#a8e88e",c:"#fff"},{crown:1,angry:1,mouth:"teeth",drips:1},"King Gloop"] },
 { name:"Whispering Woods", sky:["#9cc9a8","#e2f1d6"], far:"#3f7a4a", mid:"#2f6038", ground:"#4f8a3c", dirt:"#6a4a2e", props:"woods",
   adj:["Mossy","Grumpy","Sneaky","Old","Prickly","Shady"],
   roster:[["tree",{a:"#8a5a35",c:"#4e9a3a"},{fruit:"#e2453c"},"Treant"],["flyer",{a:"#9a7a5a",b:"#e8d6b8",c:"#7a5a3a"},{tufts:1,feather:1,belly:1,beak:"#f0a830",mouth:"smile"},"Owl"],
           ["critter",{a:"#8c8f9c",b:"#e2e2e8"},{ears:"pointy",snout:"#5a5c66",tail:1,angry:1},"Wolf"],["bug",{a:"#3f8a6a",b:"#2f6a52",c:"#5fd0a0"},{shell:1,antennae:1},"Beetle"]],
   boss:["tree",{a:"#6d4524",c:"#2f7a2a"},{crown:1,glow:"#ff7a3d"},"Elder Oakheart"] },
 { name:"Crystal Caves", sky:["#2a2440","#4a3c6a"], far:"#3a3058", mid:"#2a2244", ground:"#4a4060", dirt:"#2e2840", props:"caves",
   adj:["Glittering","Gloomy","Echoing","Craggy","Shimmering","Deep"],
   roster:[["flyer",{a:"#7a5aa8",b:"#c2a8e8",c:"#5a3a88"},{ears:1,glow:"#ffdf5a"},"Bat"],["golem",{a:"#8a8698",c:"#7fe6ff"},{},"Rockling"],
           ["crab",{a:"#5a8ad0",b:"#b8f4ff",c:"#7aaaf0"},{crystals:1},"Crystal Crab"],["critter",{a:"#7a5a48",b:"#c2a890"},{ears:"none",snout:"#ff9aa8",eyeR:7},"Mole"]],
   boss:["golem",{a:"#6a7ad0",c:"#9ff4ff"},{crystals:1,crown:1,eyeCol:"#ff5af0"},"Crystal Colossus"] },
 { name:"Scorching Dunes", sky:["#ffb35a","#ffe6a8"], far:"#e8b86a", mid:"#d9a050", ground:"#e8c27a", dirt:"#c2924a", props:"dunes",
   adj:["Dusty","Sunbaked","Shifty","Ancient","Parched","Blazing"],
   roster:[["bug",{a:"#c2783a",b:"#d68a48",c:"#ffd27a"},{scorpion:1},"Scorpion"],["humanoid",{a:"#e8dcc0",b:"#e8dcc0"},{wraps:1,armsUp:1,mouth:"flat"},"Mummy"],
           ["tree",{a:"#5aa84a"},{cactus:1},"Cactling"],["critter",{a:"#f0b070",b:"#fff0dc"},{ears:"huge",nose:"#2b1a10",tail:1},"Fennec"]],
   boss:["serpent",{a:"#c9a050",b:"#8a5a2a",c:"#fff1d6"},{ground:"#d9a050"},"The Sand Wyrm"] },
 { name:"Frostpeak", sky:["#a8d8ff","#eef8ff"], far:"#d8ecff", mid:"#b8d8f0", ground:"#eef6ff", dirt:"#b8cce0", props:"frost",
   adj:["Frosty","Shivering","Icy","Snowy","Brisk","Glacial"],
   roster:[["critter",{a:"#2e3a4e",b:"#ffffff"},{ears:"none",beak:"#ffa030"},"Penguin"],["humanoid",{a:"#f4f8ff",b:"#e8f0ff"},{fur:1,mouth:"fangs"},"Yeti"],
           ["blob",{a:"#9ee4ff",b:"#e0f8ff",c:"#fff"},{spikes:1,spikeCol:"#d8f6ff",alpha:.9},"Ice Slime"],["flyer",{a:"#ffffff",b:"#e8f4ff",c:"#d8ecff"},{feather:1,tufts:1,belly:1,beak:"#ffb020",mouth:"smile"},"Snow Owl"]],
   boss:["humanoid",{a:"#6aa8e8",b:"#a8d4ff"},{fur:1,armsUp:1,hornsCol:"#eef",angry:1,mouth:"teeth",crown:1},"Frost Giant Hrym"] },
 { name:"Murky Swamp", sky:["#7a9a7a","#c8d8b0"], far:"#4a6a4a", mid:"#3a5a3a", ground:"#5a7040", dirt:"#3a4a2a", props:"swamp",
   adj:["Soggy","Slimy","Croaky","Murky","Stinky","Gloopy"],
   roster:[["critter",{a:"#6ab04a",b:"#d8f0a0"},{frog:1,ears:"none"},"Frog"],["blob",{a:"#7a6a3a",b:"#a89a5a",c:"#c8e07a"},{ribs:1,drips:1,mouth:"open"},"Bog Muck"],
           ["bug",{a:"#5a5a6a",b:"#7a7a8a",c:"#c84a4a"},{wings:1,proboscis:1,antennae:1},"Skeeter"],["tree",{a:"#5a4a3a"},{dead:1,glow:"#c8ff5a"},"Dead Stump"]],
   boss:["critter",{a:"#4a8a3a",b:"#c8e080"},{frog:1,ears:"none",crown:1,angry:1},"The Toad Tyrant"] },
 { name:"Coral Cove", sky:["#5ac8f0","#c8f0ff"], far:"#2a9ad0", mid:"#1a7ab0", ground:"#f0dca0", dirt:"#d8b878", props:"cove",
   adj:["Salty","Briny","Snappy","Scurvy","Bubbly","Tidal"],
   roster:[["crab",{a:"#e2503c",b:"#ffd0b0",c:"#f06a50"},{},"Crab"],["skeleton",{a:"#f2ead8"},{pirate:1,glow:"#5af0ff"},"Pirate Bones"],
           ["ghost",{a:"#ff9ad8",b:"#ffc8ec"},{tentacles:1,alpha:.8,mouth:"smile"},"Jelly"],["critter",{a:"#f0d050",b:"#fff0b0"},{spiny:1,ears:"none",mouth:"open"},"Puffer"]],
   boss:["eyeball",{a:"#8a4ab0",b:"#a86ad0",c:"#ff4"},{kraken:1,many:1},"The Kraken"] },
 { name:"Haunted Manor", sky:["#2a2a4a","#5a4a7a"], far:"#3a3058", mid:"#26203a", ground:"#3a3a2a", dirt:"#2a2a1a", props:"manor",
   adj:["Spooky","Wailing","Creepy","Restless","Hollow","Cursed"],
   roster:[["ghost",{a:"#eef4ff",b:"#fff"},{hollow:1,alpha:.9},"Ghost"],["skeleton",{a:"#f2ead8"},{},"Skeleton"],
           ["blob",{a:"#ff8a2a",b:"#ffb060",c:"#fff"},{jack:1,stem:1,ribs:1},"Pumpkin"],["flyer",{a:"#3a3048",b:"#6a5a80",c:"#2a2038"},{ears:1,glow:"#ff4040"},"Night Bat"]],
   boss:["skeleton",{a:"#e8e0f8"},{robe:"#4a2a6a",crown:1,glow:"#c85aff"},"The Lich King"] },
 { name:"Ember Volcano", sky:["#5a1a1a","#d8582a"], far:"#4a2020", mid:"#3a1818", ground:"#3a2a2a", dirt:"#2a1a1a", props:"volcano",
   adj:["Smouldering","Fiery","Scorched","Molten","Ashen","Blistering"],
   roster:[["blob",{a:"#ff7a2a",b:"#ffc060",c:"#ffe066"},{spikes:1,spikeCol:"#5a2a1a",lava:1,angry:1},"Magma Slime"],["humanoid",{a:"#e2403a",b:"#c2302a"},{hornsCol:"#2b1a10",tail:1,mouth:"fangs",angry:1},"Imp"],
           ["golem",{a:"#3a3040",c:"#ff7a2a"},{crackCol:"#ff8a2a",eyeCol:"#ff5a2a"},"Obsidian Golem"],["critter",{a:"#ff9a3a",b:"#ffe08a"},{ears:"none",tail:1,mouth:"grin"},"Salamander"]],
   boss:["dragon",{a:"#d83a2a",b:"#ffd27a",c:"#8a1a1a"},{fire:1},"Magmaw the Dragon"] },
 { name:"Clockwork City", sky:["#b89a70","#f0dcb8"], far:"#8a6a4a", mid:"#6a4e34", ground:"#7a6a5a", dirt:"#5a4a3a", props:"clock",
   adj:["Rusty","Whirring","Ticking","Steamy","Sputtering","Overclocked"],
   roster:[["robot",{a:"#c88a4a",b:"#8a8a90",c:"#e8c060"},{},"Brass Bot"],["robot",{a:"#8aa0b0",b:"#6a7a88",c:"#e8c060"},{drone:1,eyeCol:"#ff5a5a"},"Sky Drone"],
           ["crab",{a:"#8a8a98",b:"#b0b0c0",c:"#a0a0b0"},{mech:1},"Gear Spider"],["golem",{a:"#b07a4a",c:"#e8c060"},{eyeCol:"#6ff"},"Steam Golem"]],
   boss:["robot",{a:"#d8a040",b:"#7a7a88",c:"#ffde5a"},{crown:1,angry:1,eyeCol:"#ff4040"},"Gearlord Prime"] },
 { name:"Sky Citadel", sky:["#6ab0ff","#ffffff"], far:"#ffffff", mid:"#e8f4ff", ground:"#f4f8ff", dirt:"#c8d8e8", props:"sky",
   adj:["Breezy","Lofty","Thundering","Airy","Gusty","Radiant"],
   roster:[["flyer",{a:"#e8c880",b:"#fff0c8",c:"#ffffff"},{feather:1,beak:"#f0a830",belly:1,mouth:"smile"},"Griffling"],["ghost",{a:"#ffffff",b:"#fff"},{fluffy:1,mouth:"smile"},"Cloud Spirit"],
           ["critter",{a:"#f4f0e8",b:"#ffffff"},{fur:1,ears:"none",ram:"#c8a060",nose:"#c88a8a"},"Sky Ram"],["bug",{a:"#5ac8e8",b:"#3aa8c8",c:"#a8f0ff"},{wings:1,antennae:1},"Dragonfly"]],
   boss:["humanoid",{a:"#8aa8d8",b:"#c8d8f8"},{armsUp:1,bolt:1,angry:1,crown:1,mouth:"teeth"},"The Storm Titan"] },
 { name:"Shadow Realm", sky:["#100820","#3a1a5a"], far:"#2a1a40", mid:"#1a1030", ground:"#2a1a3a", dirt:"#1a1028", props:"shadow",
   adj:["Void","Whispering","Nameless","Hungry","Twisted","Eternal"],
   roster:[["eyeball",{a:"#4a2a6a",b:"#6a3a8a",c:"#c85aff"},{},"Watcher"],["ghost",{a:"#3a2a5a",b:"#5a3a7a"},{glow:"#ff5af0",angry:1,alpha:.85},"Shade"],
           ["blob",{a:"#5a2a8a",b:"#8a5ab0",c:"#c85aff"},{angry:1,iris:"#c85aff",mouth:"teeth"},"Void Slime"],["skeleton",{a:"#b8a8d8"},{hood:"#2a1a40",glow:"#ff5af0"},"Hollow Wraith"]],
   boss:["dragon",{a:"#4a2a7a",b:"#c85aff",c:"#2a1050"},{},"The Void Dragon"] },
];


export function themeOf(zone){ return T[Math.floor((zone-1)/10)%T.length]; }
export const ROMAN=["","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII"];
export const LOOP_ADJ=["","Dire","Elder","Mythic","Celestial","Primeval","Eternal","Abyssal","Cosmic"];
export function loopOf(zone){ return Math.floor((zone-1)/10/T.length); }
export function areaName(zone){ const l=loopOf(zone); return themeOf(zone).name + (l? " "+ROMAN[Math.min(l,ROMAN.length-1)] : ""); }
export function loopFilter(zone){ const l=loopOf(zone); return l? `hue-rotate(${(l*67)%360}deg) saturate(${1+0.1*Math.min(l,4)})` : ""; }

export function monster(zone, killIdx, isBoss){
  const th = themeOf(zone);
  const r = rng(zone*977 + killIdx*131 + 7);
  let spec, name;
  const lp = loopOf(zone), lpre = lp ? LOOP_ADJ[Math.min(lp,LOOP_ADJ.length-1)]+" " : "";
  if (isBoss){ spec = th.boss; name = spec[3] + (lp? " "+ROMAN[Math.min(lp,ROMAN.length-1)] : ""); }
  else { spec = th.roster[Math.floor(r()*th.roster.length)]; name = lpre + th.adj[Math.floor(r()*th.adj.length)]+" "+spec[3]; }
  const [arch, pal, opts] = spec;
  const o = {...opts}; if (isBoss){ o.angry = true; }
  let inner = A[arch](pal, o, r);
  if (isBoss && o.crown && !["golem","robot","skeleton","humanoid","tree"].includes(arch)) inner += crown(100, arch==="blob"?50: arch==="critter"? (o.frog?60:74):40, 26);
  const pre="m"+(nextId())+"_"; inner = paint(inner, pre) + `<ellipse cx="100" cy="186" rx="80" ry="10" fill="none"/>`;
  const svg = `<svg viewBox="-10 -20 220 220" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  return {svg, name, theme: areaName(zone)};
}
