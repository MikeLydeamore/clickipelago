"""Shared static data for Clickipelago. The browser client is built from this file, so ids always match."""
from collections import Counter

BASE_ID = 7_340_000

STARTER_HERO = "Pip the Squire"  # tier 1, always unlocked
# Heroes arrive in this order, one per Progressive Hero. HERO_ZONES[i] = the zone where hero i is expected.
HEROES = [
    "Mossling Archer", "Bram the Brawler", "Wren Windcaller", "Old Gully the Tidecaller", "Marla the Smith",
    "Kaito Duskblade", "Sable the Wanderer", "The Oracle of Ferns", "Vex Starshot", "Queen Isolde",
    "Gorath the Mountain", "Captain Brinehook", "Pell the Tinkerer", "Solenne Dawnwing", "Bristle Thornback",
    "Grimbelle the Hexweaver", "Cindra Emberheart", "Nyx Starveil", "Rexen Sunmane",
]
HERO_ZONES = [11, 21, 31, 41, 51, 61, 71, 81, 91, 101, 111, 131, 151, 181, 211, 251, 301, 361, 431]
# Lords awaken in this order, one per Progressive Lord.
ANCIENTS = ["Lord of Might", "Lord of Greed", "Lord of Time", "Lord of Echoes", "Lord of Fingers"]
ANCIENT_ZONES = [61, 71, 81, 91, 101]
SKILLS = ["Auto Click", "Double Deeps", "Coin Drop", "Refresh"]
GATE = "Progressive Zone Gate"
PROG_HERO = "Progressive Hero"
PROG_ANCIENT = "Progressive Lord"
FILLER = ["Bag of Gold", "Hero Echo", "DPS Boost"]
TRAPS = ["Tax Collector Trap", "Enraged Boss Trap"]

ITEM_NAMES = [GATE, PROG_HERO, PROG_ANCIENT] + SKILLS + FILLER + TRAPS
ITEM_NAME_TO_ID = {name: BASE_ID + i for i, name in enumerate(ITEM_NAMES)}

THEMES = ["Sunny Meadows", "Whispering Woods", "Crystal Caves", "Scorching Dunes", "Frostpeak", "Murky Swamp",
          "Coral Cove", "Haunted Manor", "Ember Volcano", "Clockwork City", "Sky Citadel", "Shadow Realm"]
ROMAN = ["", " II", " III", " IV", " V", " VI", " VII", " VIII", " IX", " X", " XI", " XII", " XIII", " XIV",
         " XV", " XVI", " XVII"]

MAX_ZONE = 2000
ASCENSION_ZONES = [30, 50, 70, 90, 110] + list(range(150, MAX_ZONE + 1, 50))
STARTER_LEVELS = (25, 50, 100, 200)
HERO_LEVELS = (25, 100, 200)


def area_name(band: int) -> str:
    return THEMES[band % len(THEMES)] + ROMAN[min(band // len(THEMES), len(ROMAN) - 1)]


def zone_location(z: int) -> str:
    return f"Clear Zone {z}"


def hero_location(hero: str, level: int) -> str:
    return f"{hero} Level {level}"


def ascend_location(z: int) -> str:
    return f"Ascend from Zone {z}+"


def _all_location_names():
    names = [zone_location(z) for z in range(1, MAX_ZONE + 1)]
    names += [hero_location(STARTER_HERO, lvl) for lvl in STARTER_LEVELS]
    for h in HEROES:
        names += [hero_location(h, lvl) for lvl in HERO_LEVELS]
    names += [ascend_location(z) for z in ASCENSION_ZONES]
    return names


LOCATION_NAMES = _all_location_names()
LOCATION_NAME_TO_ID = {name: BASE_ID + i for i, name in enumerate(LOCATION_NAMES)}


def band_of_zone(z: int) -> int:
    return (z - 1) // 10


def milestone_zone(index: int, level: int) -> int:
    """Zone by which a hero milestone is comfortably reachable (measured with a bot, then padded).
    index -1 = starter hero, otherwise index into HEROES."""
    if index < 0:
        return {25: 1, 50: 5, 100: 21, 200: 51}[level]
    z = HERO_ZONES[index]
    return {25: z + max(10, z // 10), 100: z + 30 + z * 15 // 100, 200: z + 60 + z // 4}[level]


def hero_milestone_band(index: int, level: int) -> int:
    return band_of_zone(milestone_zone(index, level))


def heroes_needed(band: int) -> int:
    first_zone = band * 10 + 1
    return sum(1 for z in HERO_ZONES if z <= first_zone)


def ancients_needed(band: int) -> int:
    first_zone = band * 10 + 1
    return sum(1 for z in ANCIENT_ZONES if z <= first_zone)


def items_needed(band: int) -> int:
    """Progression items logic expects before entering a band: gates, heroes and Lords."""
    return band + heroes_needed(band) + ancients_needed(band)


def locations_for(goal: int, zone_interval: int, hero_milestones: bool,
                  ascension_checks: bool) -> list[tuple[str, int, int]]:
    """Every check for these options, as (name, band, Progressive Heroes needed on top of the band's own rule)."""
    bands = band_of_zone(goal) + 1
    locs = [(zone_location(z), band_of_zone(z), 0) for z in range(zone_interval, goal, zone_interval)]
    if hero_milestones:
        locs += [(hero_location(STARTER_HERO, lvl), hero_milestone_band(-1, lvl), 0) for lvl in STARTER_LEVELS]
        locs += [(hero_location(hero, lvl), hero_milestone_band(i, lvl), i + 1)
                 for i, hero in enumerate(HEROES) for lvl in HERO_LEVELS]
    if ascension_checks:
        locs += [(ascend_location(z), band_of_zone(z), 0) for z in ASCENSION_ZONES if z < goal]
    return [loc for loc in locs if loc[1] < bands]


def has_room(goal: int, zone_interval: int, hero_milestones: bool, ascension_checks: bool) -> bool:
    """Whether the checks before each Zone Gate can hold all the items needed to pass it, so that the world
    is beatable even on its own. One check must be left spare: with none, Archipelago's fill often gets stuck."""
    per_band = Counter(band for _, band, _ in locations_for(goal, zone_interval, hero_milestones, ascension_checks))
    room = 0
    for band in range(band_of_zone(goal)):
        room += per_band[band]
        if room <= items_needed(band + 1):
            return False
    return True
