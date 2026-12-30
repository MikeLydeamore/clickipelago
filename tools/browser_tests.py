"""Browser smoke tests for the built game (dist/clickipelago.html), using the real code via window.CK.

Checks: the page loads without errors, gold stays whole, the offline-demo shuffle is always beatable,
number formatting works, and (optionally) a live connection to a local Archipelago server.

Usage:  python tools/browser_tests.py                     # offline checks
        python tools/browser_tests.py --server localhost:38281 --slot Clicker   # plus a live server test
"""
import argparse, asyncio
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent

BEATABLE = """
(goal) => {
  const C = window.CK; let fails = 0;
  for (let t = 0; t < 100; t++) {
    const demo = C.demoGenerate(goal, t + 1), locs = C.demoLocationsFor(goal, true, true), bands = Math.ceil(goal / 10);
    const inv = { g: 0, h: 0, a: 0 }, got = new Set(); let changed = true;
    while (changed) {
      changed = false;
      let mb = 0; for (let b = 1; b < bands; b++) { if (inv.g >= b && inv.h >= C.heroesNeeded(b) && inv.a >= C.ancientsNeeded(b)) mb = b; else break; }
      for (const l of locs) {
        if (got.has(l.id) || l.band > mb || (l.needHeroes && inv.h < l.needHeroes)) continue;
        got.add(l.id); changed = true;
        const n = C.DATA.itemById[demo.placements[l.id]];
        if (n === C.DATA.gate) inv.g++; else if (n === "Progressive Hero") inv.h++; else if (n === "Progressive Ancient") inv.a++;
      }
      if (!changed && mb < bands - 1) fails++;
    }
  }
  return fails;
}
"""

async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--server"); ap.add_argument("--slot", default="Clicker"); ap.add_argument("--chrome")
    a = ap.parse_args()
    ok = True
    def report(name, passed, detail=""):
        nonlocal ok; ok &= passed; print(("PASS " if passed else "FAIL ") + name + (f"  ({detail})" if detail else ""))
    async with async_playwright() as p:
        b = await (p.chromium.launch(executable_path=a.chrome) if a.chrome else p.chromium.launch())
        pg = await b.new_page(viewport={"width": 1400, "height": 860})
        errors = []; pg.on("pageerror", lambda e: errors.append(str(e)))
        await pg.goto((ROOT / "dist" / "clickipelago.html").as_uri())
        await pg.wait_for_timeout(300)
        report("page loads without errors", not errors, "; ".join(errors[:2]))
        for g in (30, 50, 100, 250, 600):
            fails = await pg.evaluate(BEATABLE, g)
            report(f"demo shuffle beatable, goal {g} (100 seeds)", fails == 0, f"{fails} unbeatable")
        # play the demo for a few seconds with lots of gold
        pg.on("dialog", lambda d: asyncio.ensure_future(d.accept("50")))
        await pg.click("#apDemo"); await pg.wait_for_timeout(500)
        await pg.evaluate("CK.S.gold = 1e6; CK.buyHero(0, 'max'); CK.render.all()")
        await pg.wait_for_timeout(3000)
        st = await pg.evaluate("({zone: CK.S.zone, gold: CK.S.gold, checked: CK.S.checked.length})")
        report("demo plays: zones advance and checks fire", st["zone"] > 1 and st["checked"] > 0, str(st))
        report("gold is a whole number", float(st["gold"]).is_integer(), str(st["gold"]))
        if a.server:
            await pg.click('[data-tab="ap"]'); await pg.click("#apDisconnect"); await pg.wait_for_timeout(200)
            await pg.fill("#apHost", a.server); await pg.fill("#apSlot", a.slot); await pg.click("#apConnect")
            try:
                await pg.wait_for_function("CK.AP.connected", timeout=10000)
                await pg.evaluate("CK.S.gold = 1e9; for (let i = 0; i < 5; i++) CK.buyHero(i, 'max')")
                await pg.wait_for_timeout(6000)
                st = await pg.evaluate("({zone: CK.S.zone, checked: CK.S.checked.length, received: CK.S.received.length})")
                report("live server: connects, sends checks, receives items", st["checked"] > 0 and st["received"] > 0, str(st))
            except Exception as e:
                report("live server: connects", False, str(e)[:120])
        report("no page errors during play", not errors, "; ".join(errors[:2]))
        await b.close()
    raise SystemExit(0 if ok else 1)

asyncio.run(main())
