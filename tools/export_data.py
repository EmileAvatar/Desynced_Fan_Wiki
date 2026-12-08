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
import re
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

    # ---- stats, exactly as the game's own hover tooltip shows them (ui/DefinitionTooltip.lua) ----
    # Base values (no boosts). Note Lua truthiness: 0 counts as "set", so test for None, not falsiness.
    def lua_or(*vals):
        return next((v for v in vals if v is not None and v is not False), None)

    def num(v):
        return str(int(v)) if float(v).is_integer() else f"{v:g}"

    def drop0(s):  # the game strips ".0" (gsub("%.0", ""))
        return s.replace(".0", "")

    # data.damage_names lives in data/utilities.lua, which the loader doesn't run: read the small table from the text
    damage_names = {}
    with open(os.path.join(GAME_DATA, "data", "utilities.lua"), encoding="utf-8") as uf:
        block = re.search(r"data\.damage_names\s*=\s*\{(.*?)\}", uf.read(), re.S)
        if block:
            damage_names = dict(re.findall(r"(\w+)\s*=\s*\"([^\"]*)\"", block.group(1)))

    def game_stats(obj):
        st = []

        def stat(name, value):
            st.append([name, str(value)])

        if obj["attachment_size"] or tbl(obj["registers"]) or obj["get_ui"]:  # component stats
            rng = lua_or(obj["range"], obj["attack_radius"], obj["trigger_radius"], obj["transfer_radius"], obj["terraforming_range"])
            ct = obj["charge_time"]
            if rng is not None:
                stat("Range", num(rng))
            if obj["minimum_range"] and obj["minimum_range"] > 0:
                stat("Min. Range", num(obj["minimum_range"]))
            if ct and obj["repair"] is not None:
                stat("Repair/sec", drop0(f"{obj['repair'] * TICKS_PER_SECOND / ct:.1f}"))
            if ct and obj["shoot_speed"] is not None and obj["damage"] is not None:
                stat("DPS", f"{obj['damage'] * TICKS_PER_SECOND / ct:.0f}")
            if obj["damage_type"]:
                stat("Damage Type", damage_names.get(str(obj["damage_type"]), str(obj["damage_type"])))
            if obj["blast"] is not None:
                stat("Blast Radius", num(obj["blast"]))
            if obj["shoot_target"]:
                t = str(obj["shoot_target"])
                stat("Targeting", "Ground Only" if t == "ground" else "Air Only" if t == "air" else "Air/Ground")
            if ct:
                stat("Charge Time", drop0(f"{ct / TICKS_PER_SECOND:.1f}") + "s")
            if obj["damage"] is not None:
                stat("Damage", num(obj["damage"]))
                stat("Attack Pattern", "Blast" if obj["blast"] is not None else "Beam" if obj["beam_range"] is not None
                     else "Pulse" if obj["pulse"] else "Single Target")
            if obj["extra_effect_name"]:
                stat("Effect", str(obj["extra_effect_name"]))
            if obj["damage"] is not None:
                stat("Move and Fire", "Yes" if obj["shoot_while_moving"] else "No")
            if obj["power"] and obj["power"] > 0:
                stat("Power Production", num(obj["power"] * TICKS_PER_SECOND))
            if obj["solar_power_generated"]:  # not in the game's tooltip, but stated in the description (e.g. Solar Cell: 50)
                stat("Power Production (daylight)", num(obj["solar_power_generated"] * TICKS_PER_SECOND))
            if obj["power"] and obj["power"] < 0:
                stat("Power Usage", f"{-obj['power'] * TICKS_PER_SECOND:.0f}")
            if obj["power_storage"] is not None:
                stat("Power Storage", num(obj["power_storage"]))
            if obj["drain_rate"] is not None:
                stat("Drain Rate", num(obj["drain_rate"] * TICKS_PER_SECOND))
            if obj["charge_rate"] is not None:
                stat("Charge Rate", num(obj["charge_rate"] * TICKS_PER_SECOND))
            if obj["bandwidth"] is not None:
                stat("Bandwidth", num(obj["bandwidth"] * TICKS_PER_SECOND))
            if obj["consume_item"]:
                item = data["items"][obj["consume_item"]]
                stat("Consumed", str(item["name"]) if item else str(obj["consume_item"]))
            if obj["uplink_rate"]:
                stat("Uplink Speed", f"{100 / obj['uplink_rate']:.0f}%")
        for _, v in (tbl(obj["extra_stat"]) or {}).items():  # per-definition extra lines {icon, value, name}
            v = tbl(v)
            if v and v[3] is not None and lupa.lua_type(v[2]) is None:
                stat(str(v[3]), str(v[2]))
        if obj["visibility_range"] is not None or obj["cost_modifier"] is not None or obj["health_points"] is not None:  # frames
            stat("Durability", num(lua_or(obj["health_points"], 100)))
            if obj["visibility_range"] is not None:
                stat("Visibility Range", num(obj["visibility_range"]))
            if obj["drone_range"] is not None:
                stat("Drone Range", num(obj["drone_range"]))
            if obj["movement_speed"] is not None:
                stat("Movement Speed", f"{obj['movement_speed']:.0f}")
            if obj["component_boost"] and obj["component_boost"] > 0:
                stat("Component Efficiency", f"{100 + obj['component_boost']}%")
            if obj["power"] and obj["power"] > 0:
                stat("Power Production", num(obj["power"] * TICKS_PER_SECOND))
            if obj["power"] and obj["power"] < 0:
                stat("Power Usage", num(-obj["power"] * TICKS_PER_SECOND))
            if obj["cost_modifier"] and 0 < obj["cost_modifier"] < 1:
                stat("Movement Speed Increase", f"{100 / obj['cost_modifier']:.0f}%")
        if obj["slot_type"] and str(obj["slot_type"]) != "storage":
            stat("Slot Type", str(obj["slot_type"]))
        return st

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
            # components built into this frame, e.g. the human Refinery has c_human_refinery ("Production")
            builtin = {str(c[1]) for _, c in (tbl(obj["components"]) or {}).items() if tbl(c) and c[1]}
            if builtin:
                e["builtin"] = sorted(builtin)
            # component sockets come from the frame's visual: {name, size} with size Small/Medium/Large/Internal
            visual = data["visuals"][obj["visual"]] if obj["visual"] else None
            sockets, socket_list = {}, []
            vsock = (tbl(visual["sockets"]) if visual else None) or {}
            for i in sorted(k for k in vsock.keys() if isinstance(k, int)):
                s = vsock[i]
                size = str(s[2]) if tbl(s) and s[2] else ""
                if size:
                    sockets[size] = sockets.get(size, 0) + 1
                socket_list.append(size)  # keep empty entries so the indices still match the game's
            # footprint in tiles (w, h) for drawing multi-building layouts; 1x1 when the visual has none
            ts = tbl(visual["tile_size"]) if visual else None
            if ts and ts[1] and ts[2] and (int(ts[1]), int(ts[2])) != (1, 1):
                e["tile_size"] = [int(ts[1]), int(ts[2])]
            if sockets:
                e["sockets"] = sockets
                # in the game's own order: a blueprint's socket index is the 1-based position in this list
                e["socket_list"] = socket_list
            # inventory slots: storage, plus special ones (anomaly, gas, virus, garage, bughole)
            slots = {str(k): int(v) for k, v in (tbl(obj["slots"]) or {}).items() if v}
            if slots:
                e["slots"] = slots
        if group in ("component", "frame"):
            stats = game_stats(obj)
            if stats:
                e["stats"] = stats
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

    # ---- Re-Simulator upgrades ----
    # The Re-Simulator building (f_building_sim) has a built-in "Kernel" unit (c_resimulator) with its own
    # recipe table: put a bot/component in, spend faction "charge", get the upgraded version.
    # use/fill keys: bb = robot, hb = human, yb = virus, rb = blight, ab = alien charge.
    charge_of = {"bb": "robot", "hb": "human", "yb": "virus", "rb": "blight", "ab": "alien"}
    kernel = data["components"]["c_resimulator"]
    resim_upgrades, resim_charges = [], []
    for src_id, r in (tbl(kernel["resim_recipes"]) if kernel else {}).items():
        r = tbl(r)
        if not r or r["hidden"] or r["event"]:
            continue
        common = {
            "charge": charge_of.get(str(r["use"] or r["fill"]), str(r["use"] or r["fill"])),
            "amount": int(r["amount"] or 0),
            "seconds": (r["time"] or 0) / TICKS_PER_SECOND,
            "requires": str(r["requires"]) if r["requires"] else None,
        }
        if r["to"] and r["use"]:
            resim_upgrades.append({"from": str(src_id), "to": str(r["to"]), **common})
        elif r["fill"]:
            resim_charges.append({"item": str(src_id), **common})
    charge_rank = {c: i for i, c in enumerate(charge_of.values())}
    resim_upgrades.sort(key=lambda u: (charge_rank.get(u["charge"], 9), u["from"]))
    resim_charges.sort(key=lambda c: (charge_rank.get(c["charge"], 9), c["item"]))
    resim_ids = ({u["from"] for u in resim_upgrades} | {u["to"] for u in resim_upgrades}
                 | {c["item"] for c in resim_charges}
                 | {x["requires"] for x in resim_upgrades + resim_charges if x["requires"]})

    # built-in components of frames (e.g. Integrated Capacitor) need a name + icon too
    builtin_ids = {c for e in entries.values() for c in e.get("builtin", [])}

    # Make sure producers/inputs that aren't in the list still resolve to a name+icon
    for src in ("components", "frames", "items"):
        for obj_id, obj in data[src].items():
            obj_id = str(obj_id)
            if obj_id in entries:
                continue
            referenced = obj_id in resim_ids or obj_id in builtin_ids or any(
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

    # ---- Behaviours: the visual-programming instruction set + the game's example programs ----
    # Instructions without a category are legacy nodes the game converts to newer ones: skipped.
    instructions = []
    for key, ins in data["instructions"].items():
        ins = tbl(ins)
        if not ins or not ins["category"] or not ins["name"]:
            continue
        args = []
        for _, a in (tbl(ins["args"]) or {}).items():
            a = tbl(a)
            if a:
                arg = {"kind": str(a[1]), "name": str(a[2] or ""), "desc": str(a[3] or ""),
                       "type": str(a[4]) if a[4] else None}
                if a[5]:  # "is extra param": hidden under the node's "Extra Options" in the game's editor
                    arg["extra"] = True
                args.append(arg)
        ex = tbl(ins["exec_arg"])  # the node's own exec output, e.g. "No Match"
        instructions.append({
            "id": str(key),
            "name": str(ins["name"]),
            "category": str(ins["category"]),
            "icon": copy_texture(ins["icon"]),
            "desc": str(ins["desc"] or ""),
            "explain": str(ins["explain"] or ""),
            "args": args,
            # index = which exec value the node's own (top-right) exec pin stands for
            "exec_arg": {"index": int(ex[1]) if isinstance(ex[1], (int, float)) else None,
                         "name": str(ex[2] or ""), "desc": str(ex[3] or "")} if ex else None,
            "node_ui": ins["node_ui"] is not None,  # the node has its own extra controls in the game's editor
            "var_args": ins["var_args"] is not None,
            "altnames": sorted(str(v) for v in values(ins["altnames"])),
            "sample": str(ins["sample"]) if ins["sample"] else None,
        })
    instructions.sort(key=lambda i: (i["category"], i["name"], i["id"]))
    # example programs: data.behaviors is a list of share strings, each preceded by a "-- Name" comment
    examples = []
    with open(os.path.join(GAME_DATA, "data", "behaviors.lua"), encoding="utf-8") as bf:
        name = None
        for line in bf:
            s = line.strip()
            if s.startswith("--"):
                name = s.lstrip("-").strip()
            elif s.startswith('"'):
                examples.append({"name": name or f"Example {len(examples) + 1}", "code": s.strip('",')})
                name = None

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
        f.write(";\nwindow.DESYNCED_RESIM = ")
        json.dump({"upgrades": resim_upgrades, "charges": resim_charges}, f, indent=1, sort_keys=True)
        f.write(";\nwindow.DESYNCED_BEHAVIOR = ")
        json.dump({"instructions": instructions, "examples": examples}, f, indent=1, sort_keys=True)
        f.write(";\n")

    with_icon = sum(1 for e in entries.values() if e["icon"])
    print(f"Exported {len(entries)} entries ({with_icon} with icons) to {OUT}")


if __name__ == "__main__":
    main()
