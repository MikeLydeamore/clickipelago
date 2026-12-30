// Tunable game constants and fixed definitions. Balance numbers were tuned with tools/balance_bot.py;
// see ARCHITECTURE.md for what each one does.

export const BAL = {
  HP_SEG: [[1, 1.35], [80, 1.3], [150, 1.22], [300, 1.27]], // [from zone, HP growth per zone]
  BOSS_MULT: 10,        // boss HP = 10x a normal monster
  GOLD_DIV: 15,         // gold per kill = HP / 15
  KILLS_PER_ZONE: 10,
  HERO_EFF: 0.63,       // hero base DPS grows as (cost ratio)^0.63
  LEVEL_COST: 1.07,     // each hero level costs 7% more
  BOSS_TIME: 30,        // seconds
  RESPAWN: 0.4,         // seconds between monsters (shortened by overkill)
  ASCEND_MIN: 30,       // zone needed before you can ascend
  SOUL_EXP: 1.3,        // boss souls = ceil(((zone-10)/10)^SOUL_EXP)
  BAG_KILLS: 10,        // Bag of Gold = 10 kills' worth of gold
  SOUL_ITEM: 1,         // Hero Soul item gives 1 soul
  BOOST: 0.03,          // DPS Boost item = +3% (multiplicative)
};

export const SKILL_DEFS = {
  "Clickstorm":   { dur: 30, cd: 600,  desc: "10 auto-clicks per second for 30s" },
  "Powersurge":   { dur: 30, cd: 600,  desc: "Double DPS for 30s" },
  "Golden Touch": { dur: 30, cd: 600,  desc: "Double gold for 30s" },
  "Energize":     { dur: 0,  cd: 3600, desc: "Reset your other skills' cooldowns" },
};

export const ANC_DEFS = {
  "Ancient of Might":   { desc: l => `+${25 * l}% DPS`, next: "+25% DPS" },
  "Ancient of Greed":   { desc: l => `+${25 * l}% gold`, next: "+25% gold" },
  "Ancient of Time":    { desc: l => `+${3 * l}s boss timer`, next: "+3s boss timer", max: 10 },
  "Ancient of Souls":   { desc: l => `+${10 * l}% souls from ascending, +${l}% DPS per unspent soul`, next: "+10% souls, +1% per soul" },
  "Ancient of Fingers": { desc: l => `+${50 * l}% click damage, clicks also deal ${l}% of DPS`, next: "+50% click, +1% DPS per click" },
};

// One line per hero, same order as heroTiers (Pip first).
export const HERO_BIO = [
  "A squire whose helmet is two sizes too big. Hits things with enthusiasm.",
  "A moss sprite who never misses. Smells faintly of rain.",
  "A bear who took up boxing to settle an argument. Won.",
  "Calls the winds by name. The winds mostly listen.",
  "Has fished every sea, and some seas twice.",
  "Forged her first sword at six. Still has the goggles.",
  "Strikes from the shadows, then politely apologises.",
  "No one has seen Sable's face. The lantern has.",
  "Listens to the forest, which has opinions about everything.",
  "Fell from the stars and decided to stay for the snacks.",
  "Rules the frozen north from a throne that is, frankly, cold.",
  "Is not a mountain, but has been mistaken for one.",
  "Lost an eye, found a parrot. Considers it a fair trade.",
  "Invented the self-stirring teacup. Is working on the self-drinking one.",
  "Arrives at dawn, every dawn, whether you asked or not.",
  "Hugs are not recommended.",
  "Her curses are mostly puns, which is somehow worse.",
  "Hair: on fire. Temper: also on fire.",
  "Reads the stars like a bedtime story.",
  "Rules the sky, the savanna, and the snack table.",
];

export const PROG_HERO = "Progressive Hero";
export const PROG_ANC = "Progressive Ancient";

// The clock is swappable so the balance bot can run hours of game time in seconds.
export const CLOCK = { now: () => Date.now() };
// headless = no DOM updates, no sound, no saving (used by the balance bot).
export const flags = { headless: false };
