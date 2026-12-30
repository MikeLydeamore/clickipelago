# Clickipelago

## What is this game?
An idle clicker in the style of the classic hero-hiring clickers. Kill monsters, earn gold, level heroes,
beat a boss every 5 zones, and ascend for Hero Echoes.

## What is randomized?
- **Progressive Zone Gates**: zones 1-10 are open; each gate opens the next themed area of 10 zones.
  After zone 120 the twelve areas loop as harder versions.
- **Progressive Heroes**: only your starting click hero is unlocked. Each Progressive Hero recruits the next hero, in order.
- **Progressive Lords**: each one awakens the next Lord, which you level up with Hero Echoes.
- **Skills**: Auto Click, Double Deeps, Coin Drop, Refresh.
- Filler: Bags of Gold, Hero Echoes, permanent DPS Boosts, and optional traps.

## What are the checks?
Clearing zones (every zone by default; `zone_check_interval` can thin this out to boss zones only), getting heroes to level 25/100/200, and ascending after reaching zone 30/50/70/90/110 and every 50 zones after.

## Logic
Each area expects its gate, the heroes scheduled up to that zone, and (from zone 61 on) the Lords scheduled up to that zone.
The goal is beating the boss of your goal zone. Hosts can limit the goal with `max_goal_zone` in host.yaml.
