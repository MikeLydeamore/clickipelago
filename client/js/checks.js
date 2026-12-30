// Sending location checks: zone clears, hero level milestones, and the goal.
import { DATA } from "./data.generated.js";
import { flags } from "./config.js";
import { S, session } from "./state.js";
import { heroTiers } from "./formulas.js";
import { AP } from "./apclient.js";
import { demoReceive } from "./demo.js";
import { render } from "./ui/render.js";
import { log, showBanner } from "./ui/dom.js";

/** Is this location part of the current slot? (Online: the server's list. Demo: the local shuffle.) */
function locExists(id) {
  if (id == null) return false;
  if (session.validLocs) return session.validLocs.has(id);
  return !S.demo || id in S.demo.placements;
}

/** Check a location by name. Safe to call repeatedly: already-checked or absent locations are ignored. */
export function check(name) {
  const id = DATA.locId[name];
  if (id == null || S.checked.includes(id) || !locExists(id)) return;
  S.checked.push(id);
  if (S.demo) demoReceive(id);
  else AP.send([{ cmd: "LocationChecks", locations: [id] }]);
  render.all();
}

export function checkHeroMilestones(i) {
  if (!S.heroMilestones) return;
  for (const lvl of [25, 50, 100, 200]) if (S.levels[i] >= lvl) check(`${heroTiers[i]} Level ${lvl}`);
}

export function winGoal() {
  if (S.goalDone) return;
  S.goalDone = true;
  log(`🏆 <b>You beat the zone ${S.goal} boss! Goal complete.</b>`);
  if (!S.demo) AP.send([{ cmd: "StatusUpdate", status: 30 }]);   // 30 = CLIENT_GOAL
  if (!flags.headless) showBanner(`<h2>Victory!</h2><p>You defeated the Zone ${S.goal} boss. Your world is complete.</p><button class="btn green" data-close-banner>Keep clicking</button>`);
}
