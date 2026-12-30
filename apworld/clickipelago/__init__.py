from __future__ import annotations

import logging
from typing import Any, ClassVar, Mapping

import settings
from BaseClasses import Item, ItemClassification, Location, Region, Tutorial
from worlds.AutoWorld import WebWorld, World

from . import data
from .options import ClickipelagoOptions

GAME = "Clickipelago"


class ClickipelagoSettings(settings.Group):
    class MaxGoalZone(int):
        """Highest goal_zone a player may pick when generating on this host. Players asking for more are
        lowered to this. Raise it (up to 2000) if you want to allow very long async games."""

    max_goal_zone: MaxGoalZone = MaxGoalZone(250)


class ClickipelagoItem(Item):
    game = GAME


class ClickipelagoLocation(Location):
    game = GAME


class ClickipelagoWeb(WebWorld):
    theme = "grass"
    tutorials = [Tutorial(
        "Setup Guide", "How to play Clickipelago in a multiworld.", "English",
        "setup_en.md", "setup/en", ["you"],
    )]


class ClickipelagoWorld(World):
    """
    An idle clicker about heroes, zones, bosses and ascensions. Zone gates, heroes and
    Lords are scattered across the multiworld; clearing zones sends checks.
    """
    game = GAME
    web = ClickipelagoWeb()
    options_dataclass = ClickipelagoOptions
    options: ClickipelagoOptions
    settings: ClassVar[ClickipelagoSettings]
    item_name_to_id = data.ITEM_NAME_TO_ID
    location_name_to_id = data.LOCATION_NAME_TO_ID
    item_name_groups = {"Skills": set(data.SKILLS)}
    origin_region_name = "Menu"

    def generate_early(self) -> None:
        cap = max(30, min(data.MAX_ZONE, int(self.settings.max_goal_zone)))
        if self.options.goal_zone.value > cap:
            logging.warning(f"Clickipelago: {self.player_name}'s goal_zone {self.options.goal_zone.value} is above "
                            f"this host's max_goal_zone ({cap}); lowering it to {cap}.")
            self.options.goal_zone.value = cap

        wanted = interval = self.options.zone_check_interval.value
        while interval > 1 and not data.has_room(self.options.goal_zone.value, interval,
                                                 bool(self.options.hero_milestones),
                                                 bool(self.options.ascension_checks)):
            interval -= 1
        if interval != wanted:
            logging.warning(f"Clickipelago: {self.player_name}'s zone_check_interval {wanted} leaves too few checks "
                            f"for the items needed; lowering it to {interval}.")
            self.options.zone_check_interval.value = interval

    @property
    def bands(self) -> int:
        return (self.options.goal_zone.value + 9) // 10

    # ---------------- regions & locations ----------------
    def create_regions(self) -> None:
        p, mw = self.player, self.multiworld
        menu = Region("Menu", p, mw)
        mw.regions.append(menu)
        regions = []
        for b in range(self.bands):
            r = Region(f"{data.area_name(b)} (Zones {b * 10 + 1}-{b * 10 + 10})", p, mw)
            regions.append(r)
            mw.regions.append(r)
        menu.connect(regions[0], "Start")
        for b in range(1, self.bands):
            gates, heroes, ancients = b, data.heroes_needed(b), data.ancients_needed(b)

            def rule(state, gates=gates, heroes=heroes, ancients=ancients):
                return (state.has(data.GATE, p, gates)
                        and state.has(data.PROG_HERO, p, heroes)
                        and state.has(data.PROG_ANCIENT, p, ancients))
            regions[b - 1].connect(regions[b], f"Zone Gate to {data.area_name(b)}", rule)

        goal = self.options.goal_zone.value

        def add(region: Region, name: str, rule=None):
            loc = ClickipelagoLocation(p, name, data.LOCATION_NAME_TO_ID[name], region)
            if rule:
                loc.access_rule = rule
            region.locations.append(loc)

        for name, band, heroes in data.locations_for(goal, self.options.zone_check_interval.value,
                                                     bool(self.options.hero_milestones),
                                                     bool(self.options.ascension_checks)):
            add(regions[band], name,
                (lambda state, n=heroes: state.has(data.PROG_HERO, p, n)) if heroes else None)

        victory = ClickipelagoLocation(p, f"Defeat the Zone {goal} Boss", None, regions[-1])
        victory.place_locked_item(ClickipelagoItem("Victory", ItemClassification.progression, None, p))
        regions[-1].locations.append(victory)
        mw.completion_condition[p] = lambda state: state.has("Victory", p)

    # ---------------- items ----------------
    def create_item(self, name: str) -> ClickipelagoItem:
        if name in (data.GATE, data.PROG_HERO, data.PROG_ANCIENT):
            cls = ItemClassification.progression
        elif name in data.SKILLS or name == "DPS Boost":
            cls = ItemClassification.useful
        elif name in data.TRAPS:
            cls = ItemClassification.trap
        else:
            cls = ItemClassification.filler
        return ClickipelagoItem(name, cls, data.ITEM_NAME_TO_ID[name], self.player)

    def get_filler_item_name(self) -> str:
        if self.random.randint(1, 100) <= self.options.trap_chance.value:
            return self.random.choice(data.TRAPS)
        return self.random.choices(data.FILLER, weights=[50, 20, 30])[0]

    def create_items(self) -> None:
        last = self.bands - 1
        n_heroes, n_anc = data.heroes_needed(last), data.ancients_needed(last)
        pool = [self.create_item(data.GATE) for _ in range(last)]
        pool += [self.create_item(data.PROG_HERO) for _ in range(n_heroes)]
        pool += [self.create_item(data.PROG_ANCIENT) for _ in range(n_anc)]
        n_locs = len(self.multiworld.get_unfilled_locations(self.player))
        # nice-to-haves, in priority order, while there is room
        extras = [data.PROG_HERO] * min(2, len(data.HEROES) - n_heroes) \
            + [data.PROG_ANCIENT] * (len(data.ANCIENTS) - n_anc) + list(data.SKILLS)
        for name in extras:
            if len(pool) < n_locs:
                pool.append(self.create_item(name))
        pool += [self.create_filler() for _ in range(n_locs - len(pool))]
        self.multiworld.itempool += pool

    def fill_slot_data(self) -> Mapping[str, Any]:
        return {
            "goal_zone": self.options.goal_zone.value,
            "zone_check_interval": self.options.zone_check_interval.value,
            "hero_milestones": bool(self.options.hero_milestones.value),
            "ascension_checks": bool(self.options.ascension_checks.value),
            "world_version": "0.3.0",
        }
