from dataclasses import dataclass

from Options import PerGameCommonOptions, Range, Toggle


class GoalZone(Range):
    """Beat the boss of this zone to finish. Every 10 zones is a themed area behind a Progressive Zone Gate;
    after zone 120 the areas loop as harder versions. Expect to ascend at walls along the way.
    The host can limit how high this may go (max_goal_zone in host.yaml, default 250).
    Rough play time with some clicking (waiting on items not included):
    30 -> 10 min, 50 -> 45 min, 100 -> 2-3 h, 250 -> 4-5 h, 500 -> 6+ h, 1000 -> 17+ h."""
    display_name = "Goal Zone"
    range_start = 30
    range_end = 2000
    default = 100


class ZoneCheckInterval(Range):
    """How often clearing a zone is a check. 1 = every zone, 5 = only boss zones (every 5th zone).
    Higher numbers mean fewer checks and less filler: at goal zone 100, 1 gives 99 zone checks and 5 gives 19.
    If too few checks would be left to hold the items you need (for example 5 with hero milestones off),
    this is lowered until they fit."""
    display_name = "Zone Check Interval"
    range_start = 1
    range_end = 5
    default = 1


class HeroMilestones(Toggle):
    """Add checks for getting heroes to level 25, 100 and 200."""
    display_name = "Hero Milestones"
    default = 1


class AscensionChecks(Toggle):
    """Add checks for ascending after reaching zone 30, 50, 70, 90, 110, then every 50 zones (below the goal)."""
    display_name = "Ascension Checks"
    default = 1


class TrapChance(Range):
    """Percent of filler items replaced by traps (Tax Collector: lose 25% gold; Enraged Boss: next boss has half the timer)."""
    display_name = "Trap Chance"
    range_start = 0
    range_end = 100
    default = 10


@dataclass
class ClickipelagoOptions(PerGameCommonOptions):
    goal_zone: GoalZone
    zone_check_interval: ZoneCheckInterval
    hero_milestones: HeroMilestones
    ascension_checks: AscensionChecks
    trap_chance: TrapChance
