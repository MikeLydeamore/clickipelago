"""Balance bot: plays the real game code headlessly in Chrome and reports how long goals take.

It loads dist/clickipelago.html and uses the window.CK test hooks to start a headless offline-demo game with a fake clock,
then loops: tick the game, click at a fixed rate, buy the best upgrade per gold, use skills, spend souls,
and ascend when progress stalls. Times are in-game minutes, so a 10-hour game simulates in a few minutes.

Usage:  pip install playwright && playwright install chromium
        python tools/balance_bot.py 50 100 250        # goal zones to test
Optional: --cps 2  --seed 3  --bal '{"HERO_EFF":0.6}'  (override any BAL constant from client/js/config.js)
"""
import argparse, asyncio, json
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent

BOT = r"""
(cfg)=>{
  const C = window.CK;            // test hooks exposed by client/js/main.js
  let T = 0; C.CLOCK.now = () => T*1000;   // fake clock: in-game seconds
  C.startHeadless(cfg.goal, cfg.seed, cfg.bal);
  const S = C.S, D = C.D;
  const dt = cfg.dt || 0.25, cps = cfg.cps;
  const marks = {}; let lastBest = 0, ascT = [], runBest = 0, runBestT = 0;
  // Greedy buyer: whatever gives the most DPS per gold, either +1 level or up to the next milestone.
  const buy = () => {
    for (let iter = 0; iter < 200; iter++) {
      let best = null;
      for (let i = 0; i < C.heroTiers.length; i++) {
        if (!C.heroUnlocked(i)) continue;
        const l = S.levels[i], base = i === 0 ? (1 + cps) : C.heroBaseDps(i);
        for (const n of [1, C.nextMilestone(l) - l]) {
          const c = C.costFor(i, l, n); if (c > S.gold) continue;
          const v = base * ((l+n)*C.lvlMult(l+n) - l*C.lvlMult(l)) / c;
          if (!best || v > best.v) best = { v, i, n };
        }
      }
      if (!best) return;
      C.buyHero(best.i, best.n);
    }
  };
  // Spend souls on Ancients, keeping a reserve (unspent souls also boost DPS).
  const spend = () => {
    for (let k = 0; k < 200; k++) {
      let did = false;
      for (const n of C.DATA.ancients) {
        if (!D.ancients.has(n)) continue;
        const c = (S.ancLv[n] || 0) + 1;
        if (n === "Ancient of Time" && c > 10) continue;
        if (S.souls - c >= c*2 || (S.souls >= c && c <= 3)) { if (C.levelAncient(n)) did = true; }
      }
      if (!did) break;
    }
  };
  let tickN = 0;
  while (T < cfg.maxT) {
    T += dt; C.tick(dt);
    if (cps > 0) C.damage(C.clickDmg() * cps * dt);
    if ((tickN++) % 4 === 0) { buy(); for (const s of C.DATA.skills) if (D.skills.has(s)) C.useSkill(s); spend(); }
    if (!S.auto && tickN % 240 === 0) S.auto = true;   // retry the boss after farming a while
    if (S.highEver > lastBest) { lastBest = S.highEver; for (const m of cfg.marks) if (S.highEver >= m && marks[m] == null) marks[m] = Math.round(T/60); }
    if (S.highRun > runBest) { runBest = S.highRun; runBestT = T; }
    if (S.goalDone) break;
    // Ascend after `stuck` seconds without progress this run, if it pays at least 30% more souls.
    if (T - runBestT > cfg.stuck && C.soulsForAscend() > 0 && C.soulsForAscend() >= Math.max(1, S.souls*0.3)) {
      ascT.push([Math.round(T/60), S.highRun, C.soulsForAscend()]); C.ascend(); runBest = 0; runBestT = T;
    }
    if (T - runBestT > cfg.stuck*6 && C.soulsForAscend() === 0) break;   // hopelessly stuck
  }
  return { goalMin: S.goalDone ? Math.round(T/60) : null, best: S.highEver, marks, nasc: ascT.length };
}
"""


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("goals", nargs="+", type=int)
    ap.add_argument("--cps", type=float, default=2, help="clicks per second the bot makes")
    ap.add_argument("--seed", type=int, default=3)
    ap.add_argument("--bal", type=str, default=None, help="JSON overrides for BAL")
    ap.add_argument("--chrome", type=str, default=None, help="path to a Chrome/Chromium binary")
    a = ap.parse_args()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=a.chrome) if a.chrome else await p.chromium.launch()
        pg = await b.new_page()
        await pg.goto((ROOT / "dist" / "clickipelago.html").as_uri())
        for g in a.goals:
            cfg = dict(goal=g, cps=a.cps, seed=a.seed, stuck=420, maxT=400*3600, dt=0.5 if g > 150 else 0.25,
                       bal=json.loads(a.bal) if a.bal else None, marks=[30,50,70,100,150,200,250,300,400,500,750,1000])
            r = await pg.evaluate(BOT, cfg)
            print(f"goal {g}: finished in {r['goalMin']} min, {r['nasc']} ascensions, first reached zone -> minute: {r['marks']}")
        await b.close()

asyncio.run(main())
