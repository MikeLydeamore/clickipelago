from .. import data
from .bases import ClickipelagoTestBase


class TestDefaultOptions(ClickipelagoTestBase):
    """WorldTestBase already checks that default options generate and are beatable."""


class TestShortGameNoExtras(ClickipelagoTestBase):
    options = {"goal_zone": 30, "hero_milestones": False, "ascension_checks": False}


class TestLongGame(ClickipelagoTestBase):
    options = {"goal_zone": 250}


class TestBossZonesOnly(ClickipelagoTestBase):
    options = {"zone_check_interval": 5}

    def test_only_boss_zones_are_checks(self) -> None:
        zones = {loc.name for loc in self.multiworld.get_locations(self.player) if loc.name.startswith("Clear Zone")}
        self.assertEqual(zones, {data.zone_location(z) for z in range(5, 100, 5)})


class TestBossZonesOnlyLongGame(ClickipelagoTestBase):
    options = {"goal_zone": 250, "zone_check_interval": 5}


class TestIntervalLoweredWhenTooFewChecks(ClickipelagoTestBase):
    options = {"zone_check_interval": 5, "hero_milestones": False, "ascension_checks": False}

    def test_interval_lowered(self) -> None:
        interval = self.world.options.zone_check_interval.value
        self.assertLess(interval, 5)
        self.assertTrue(data.has_room(100, interval, False, False))
        self.assertFalse(data.has_room(100, interval + 1, False, False), "lowered further than needed")


class TestGateLogic(ClickipelagoTestBase):
    options = {"goal_zone": 50}

    def test_first_area_open(self) -> None:
        self.assertTrue(self.can_reach_location("Clear Zone 9"))

    def test_second_area_needs_gate_and_hero(self) -> None:
        region = f"{data.area_name(1)} (Zones 11-20)"
        self.assertFalse(self.can_reach_region(region))
        self.collect(self.get_item_by_name(data.GATE))
        self.assertFalse(self.can_reach_region(region), "a gate alone should not be enough")
        self.collect(self.get_item_by_name(data.PROG_HERO))
        self.assertTrue(self.can_reach_region(region))

    def test_hero_milestone_follows_schedule(self) -> None:
        # Mossling Archer's level-25 check is placed at zone 21+ (see data.milestone_zone), which needs
        # 2 gates and the 2 heroes scheduled by then.
        loc = data.hero_location(data.HEROES[0], 25)
        gates = self.get_items_by_name(data.GATE)[:2]
        heroes = self.get_items_by_name(data.PROG_HERO)[:2]
        self.collect(gates + heroes[:1])
        self.assertFalse(self.can_reach_location(loc))
        self.collect(heroes[1])
        self.assertTrue(self.can_reach_location(loc))

    def test_starter_milestone_free(self) -> None:
        self.assertTrue(self.can_reach_location(data.hero_location(data.STARTER_HERO, 25)))


class TestData(ClickipelagoTestBase):
    options = {"goal_zone": 30}

    def test_ids_unique(self) -> None:
        self.assertEqual(len(set(data.ITEM_NAME_TO_ID.values())), len(data.ITEM_NAME_TO_ID))
        self.assertEqual(len(set(data.LOCATION_NAME_TO_ID.values())), len(data.LOCATION_NAME_TO_ID))

    def test_schedules_line_up(self) -> None:
        self.assertEqual(len(data.HERO_ZONES), len(data.HEROES))
        self.assertEqual(len(data.ANCIENT_ZONES), len(data.ANCIENTS))
        self.assertEqual(data.HERO_ZONES, sorted(data.HERO_ZONES))
        self.assertEqual(data.ANCIENT_ZONES, sorted(data.ANCIENT_ZONES))
