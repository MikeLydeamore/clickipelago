# Clickipelago

An idle clicker game (in the spirit of the classic hero-hiring clickers) built for the
[Archipelago](https://archipelago.gg) multiworld randomizer. Zone gates, heroes and Ancients are
scattered across the multiworld; clearing zones, levelling heroes and ascending send checks.

Two parts:

| Part | What it is | Where |
|---|---|---|
| **apworld** | The Python world Archipelago loads to generate seeds: items, locations, logic, options. | `apworld/clickipelago/` |
| **client** | The game itself: a browser app that talks to the Archipelago server over a websocket. Written as small ES modules, bundled into one HTML file for players. | `client/` → `dist/clickipelago.html` |

The apworld's `data.py` is the single source of truth for names and ids. The client build generates
`client/js/data.generated.js` from it, so the two can't drift apart.

## Layout

```
apworld/clickipelago/
  __init__.py        the World class: regions, rules, item pool, host setting, slot data
  data.py            names, ids, hero/ancient schedules, location naming, milestone placement
  options.py         player YAML options
  archipelago.json   apworld manifest
  docs/              player-facing docs shown on the Archipelago website
  test/              unit tests (run with Archipelago's test runner)

client/
  index.html         page markup
  styles.css         all styling
  build.py           generates data.generated.js, bundles js/ with esbuild, inlines into dist/clickipelago.html
  js/
    main.js          entry point: wiring buttons, the game loop, test hooks (window.CK)
    config.js        tunable constants (BAL), skill/Ancient definitions, hero bios
    formulas.js      pure formulas: HP curve, hero stats, level costs and multipliers, boss souls
    state.js         the save (S), item-derived values (D), session info
    stats.js         values computed from state: DPS, click damage, gold, boss timer, zone limit
    combat.js        monsters, damage, kills, boss timer, tick()
    actions.js       level heroes, level Ancients, ascend, use skills
    checks.js        sending location checks and the goal
    items.js         receiving items and applying their effects
    apclient.js      the Archipelago network client
    save.js          localStorage save/load, offline gold
    demo.js          offline demo: a local, always-beatable shuffle
    schedule.js      mirror of data.py's logic helpers (used by the demo)
    format.js        number formatting (letters or scientific), escaping
    audio.js         music and sound effects (Web Audio, no files)
    ui/dom.js        DOM helpers: log, toasts, status, banner
    ui/render.js     draws every panel from state
    art/             all art as SVG in code: util, faces, monsters, themes, backgrounds, portraits, icons

tools/
  package_apworld.py zips the apworld into dist/clickipelago.apworld
  balance_bot.py     plays the real game headlessly and reports how long goals take
  browser_tests.py   browser smoke tests for the built game (optionally against a live server)
examples/            sample player YAML
.github/workflows/   build, test and publish to GitHub Pages
```

## Develop

Needs Python 3.10+ and Node 18+.

```
npm install                 # once: esbuild + eslint
npm run dev                 # generate data, serve client/ at http://localhost:8000 (unbundled modules, edit + refresh)
npm run lint                # eslint: catches undefined names and other mistakes across modules
npm run build               # -> dist/clickipelago.html (single file, what players get)
python3 tools/package_apworld.py   # -> dist/clickipelago.apworld
```

## Test

**apworld tests** run inside an Archipelago source checkout:

```
git clone https://github.com/ArchipelagoMW/Archipelago
cp -r apworld/clickipelago Archipelago/worlds/
cd Archipelago && pip install -r requirements.txt
python -m pytest worlds/clickipelago/test        # Clickipelago's own tests
python -m pytest test/general                    # Archipelago's tests across all worlds
```

**Browser tests and balance** (needs `pip install playwright && playwright install chromium`, and a build):

```
python3 tools/browser_tests.py                                   # offline checks
python3 tools/browser_tests.py --server localhost:38281          # plus a live server (host a seed first)
python3 tools/balance_bot.py 50 100 250                          # how long goals take
```

## Publish to GitHub Pages

Push to a GitHub repo, then set **Settings → Pages → Source: GitHub Actions**. Every push to `main` lints,
builds, runs the apworld tests and publishes the game, with `clickipelago.apworld` and a sample YAML
alongside it for download.

A page served over https can only connect to `wss://` servers (archipelago.gg, or `localhost`). Players
on a server without TLS can download `clickipelago.html` and open it locally instead. The game says this
on its connect screen when it's served over https.

## Play

1. Put `clickipelago.apworld` in your Archipelago `custom_worlds` folder.
2. Make a YAML (Launcher → Generate Template Options, or `examples/Clickipelago.yaml`), generate, and host as usual.
3. Open the game (your Pages site or the HTML file), enter the server address, slot name and password, and connect.

Hosts can limit goal length with `clickipelago_options: max_goal_zone` in `host.yaml` (default 250, max 2000).

See `ARCHITECTURE.md` for how it all works, and `REVIEW_GUIDE.md` for a structured way to review it.
