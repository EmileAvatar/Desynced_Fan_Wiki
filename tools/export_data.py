"""Export Desynced items/components/frames/research tree + icons for the fan wiki.

Uses the Lua loader from Desynced-Wiki-Scripts (MIT, (c) 2023 Mazorlion) to
evaluate the game's own mod files (main.zip, extracted to a folder), then writes:
  assets/data.js   - window.DESYNCED_DATA = [...]; window.DESYNCED_TECH = {...}
  assets/icons/    - icon PNGs copied from the game files

Usage (see README.md):
  python tools/export_data.py [--wiki-scripts DIR] [--game-data DIR] [--out DIR]

Defaults assume this layout:
  <parent>/Desynced-Wiki-Scripts/            (git clone)
  <parent>/Desynced-Wiki-Scripts/game_data/  (main.zip extracted)
  <parent>/Desynced_Fan_Wiki/                (this repo)
"""

import argparse
import json
import os
import shutil
import sys

import lupa

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_args = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
_args.add_argument("--wiki-scripts", default=os.path.join(os.path.dirname(ROOT), "Desynced-Wiki-Scripts"))
_args.add_argument("--game-data", default=None, help="extracted main.zip (default: <wiki-scripts>/game_data)")
_args.add_argument("--out", default=os.path.join(ROOT, "assets"))
ARGS = _args.parse_args()

REPO = os.path.abspath(ARGS.wiki_scripts)
GAME_DATA = os.path.abspath(ARGS.game_data or os.path.join(REPO, "game_data"))
OUT = os.path.abspath(ARGS.out)
ICON_OUT = os.path.join(OUT, "icons")

sys.path.insert(0, os.path.join(REPO, "src"))
from desynced_wiki_scripts.lua.lua_util import load_lua_runtime  # noqa: E402

TICKS_PER_SECOND = 5


def tbl(v):
    return v if lupa.lua_type(v) == "table" else None


def icon_for(obj):
    return copy_texture(obj["texture"])


def copy_texture(tex):
    if not tex:
        return None
    rel = str(tex).replace("Main/", "", 1)
    src = os.path.join(GAME_DATA, rel)
    if not os.path.isfile(src):
        return None
    dest_name = rel.replace("textures/icons/", "").replace("/", "__")
    dest = os.path.join(ICON_OUT, dest_name)
    if not os.path.exists(dest):
        shutil.copyfile(src, dest)
    return "icons/" + dest_name


def parse_recipe(obj):
    """Returns (kind, recipe dict) or None."""
    for kind in ("production_recipe", "construction_recipe", "uplink_recipe"):
        r = tbl(obj[kind])
        if not r:
            continue
        inputs = {str(k): int(v) for k, v in (tbl(r["items"]) or {}).items()}
        out = {"kind": kind.replace("_recipe", ""), "inputs": inputs, "amount": int(r["num_produced"] or 1)}
        if kind == "production_recipe":
            out["producers"] = {str(k): v / TICKS_PER_SECOND for k, v in (tbl(r["producers"]) or {}).items()}
        else:
            out["seconds"] = (r["ticks"] or 0) / TICKS_PER_SECOND
        return out
    return None


def main():
    os.makedirs(ICON_OUT, exist_ok=True)
    data = load_lua_runtime(GAME_DATA).globals().data

    entries = {}

    def add(obj_id, obj, group, category):
        name = obj["name"]
        if not name or name == obj_id:
            return
        e = {
            "id": obj_id,
            "name": str(name),
            "group": group,
            "category": category,
            "desc": str(obj["desc"] or ""),
            "icon": icon_for(obj),
            "race": str(obj["race"] or ""),
            "recipe": parse_recipe(obj),
        }
        if obj["stack_size"]:
            e["stack"] = int(obj["stack_size"])
        mining = tbl(obj["mining_recipe"])
        if mining:
            e["mining"] = {str(k): v / TICKS_PER_SECOND for k, v in mining.items()}
        if group == "component":
            e["size"] = str(obj["attachment_size"] or "")
            if obj["power"]:
                e["power"] = obj["power"] * TICKS_PER_SECOND
        if group == "frame":
            e["size"] = str(obj["size"] or "")
            if obj["health_points"]:
                e["health"] = obj["health_points"]
        entries[obj_id] = e

    for item_id, item in data["items"].items():
        if item["tag"]:
            add(str(item_id), item, "item", str(item["tag"]))

    for comp_id, comp in data["components"].items():
        if comp["attachment_size"] == "Hidden" and not tbl(comp["production_recipe"]):
            continue
        add(str(comp_id), comp, "component", str(comp["attachment_size"] or "Internal"))

    for frame_id, frame in data["frames"].items():
        if not (tbl(frame["construction_recipe"]) or tbl(frame["production_recipe"])):
            continue
        channels = str(frame["trigger_channels"] or "")
        cat = "bot" if "bot" in channels else "building" if "building" in channels else "other"
        add(str(frame_id), frame, "frame", cat)

    # Make sure producers/inputs that aren't in the list still resolve to a name+icon
    for src in ("components", "frames", "items"):
        for obj_id, obj in data[src].items():
            obj_id = str(obj_id)
            if obj_id in entries:
                continue
            referenced = any(
                e["recipe"] and (obj_id in e["recipe"]["inputs"] or obj_id in e["recipe"].get("producers", {}))
                for e in entries.values()
            ) or any(obj_id in e.get("mining", {}) for e in entries.values())
            if referenced:
                add(obj_id, obj, src.rstrip("s").replace("frame", "frame"), "hidden")

    # ---- research tree ----
    def values(t):
        return [v for _, v in (tbl(t) or {}).items()]

    techs = []
    for tech_id, tech in data["techs"].items():
        tech_id = str(tech_id)
        req = tbl(tech["require_tech"])
        if req and req["robot"]:  # race-keyed requirements: use the robot path
            requires = [str(req["robot"])]
        else:
            requires = sorted({str(v) for v in values(req) if v})
        up = tbl(tech["uplink_recipe"])
        count = int(tech["progress_count"] or 1)
        unlocks = [str(u) for u in values(tech["unlocks"]) if str(u) in entries]
        for u in unlocks:
            entries[u].setdefault("techs", []).append(tech_id)
        techs.append({
            "id": tech_id,
            "name": str(tech["name"] or tech_id),
            "desc": str(tech["desc"] or ""),
            "category": str(tech["category"] or "Start"),
            "order": tech["order"],
            "icon": copy_texture(tech["texture"]),
            "requires": requires,
            "cost": {str(k): int(v) * count for k, v in tbl(up["items"]).items()} if up and tbl(up["items"]) else {},
            "seconds": (up["ticks"] or 0) * count / TICKS_PER_SECOND if up else 0,
            "unlocks": unlocks,
        })

    branches = []
    for _, cat in data["tech_categories"].items():
        hidden = set(values(cat["hidden_categories"]))
        sub_textures = values(cat["textures"])
        subs = []
        for i, sub in enumerate(values(cat["sub_categories"])):
            if sub in hidden:
                continue
            tex = sub_textures[i] if i < len(sub_textures) else cat["texture"]
            subs.append({"name": str(sub), "icon": copy_texture(tex)})
        branches.append({"name": str(cat["name"]), "icon": copy_texture(cat["texture"]), "subs": subs})
    branches.append({"name": "Story & Start", "icon": None,
                     "subs": [{"name": "Story", "icon": None}, {"name": "Start", "icon": None}]})

    # Lua tables have no stable iteration order: sort everything so re-exports give identical files
    for e in entries.values():
        if "techs" in e:
            e["techs"].sort()
    techs.sort(key=lambda t: t["id"])

    with open(os.path.join(OUT, "data.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write("window.DESYNCED_DATA = ")
        json.dump(sorted(entries.values(), key=lambda e: (e["group"], e["name"], e["id"])), f, indent=1, sort_keys=True)
        f.write(";\nwindow.DESYNCED_TECH = ")
        json.dump({"branches": branches, "techs": techs}, f, indent=1, sort_keys=True)
        f.write(";\n")

    with_icon = sum(1 for e in entries.values() if e["icon"])
    print(f"Exported {len(entries)} entries ({with_icon} with icons) to {OUT}")


if __name__ == "__main__":
    main()
