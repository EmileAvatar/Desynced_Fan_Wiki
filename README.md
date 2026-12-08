# Desynced Fan Wiki (unofficial)

### 👉 Open the site: **[emileavatar.github.io/Desynced_Fan_Wiki](https://emileavatar.github.io/Desynced_Fan_Wiki/)**

> **Unofficial fan tool. Not an official Desynced product.**
> This is a free, non-commercial reference tool. It is not affiliated with, endorsed or sponsored by Stage Games, Inc., Forklift Interactive or Gamersky Games.
>
> *Desynced* and all game data, text, icons and images in this repository (`assets/`) are © Stage Games, Inc. All rights belong to their respective owners. The data was read from the game's own mod files (`mods/main.zip`) in a legally purchased copy of the game, for reference only. See the [Desynced EULA](https://store.steampowered.com/eula/1450900_eula_0).
>
> If you are a rights holder and want anything changed or removed, please get in touch and it will be done promptly.
>
> Built with the help of AI (Claude, by Anthropic). See [AI disclosure](#ai-disclosure). Data extraction uses [Desynced-Wiki-Scripts](https://github.com/Mazorlion/Desynced-Wiki-Scripts) by [Mazorlion](https://github.com/Mazorlion).

A single-page reference for Desynced research and production chains:

- **Blueprints** (top-right tab): blueprints to copy into the game, in **Layouts** (multi-building blueprints), **Bots** and **Buildings**. Each lists premade blueprints (community ones credited to their authors) and the ones saved in your browser.
  - A layout shows the author's picture, a top-down grid of every building (what it makes, locked slots, recurring requests, channels, and optionally where each building sends its output), what it costs to build, and the blueprint string to copy.
  - **Import from game** takes any blueprint string, including layouts. **Export my blueprints** / **Import file** save everything to a file and load it on another PC.
- **Behaviours** (top-right tab): a reference for the visual-programming nodes, all 171 in the game's 14 categories. Each node shows its inputs, outputs and exec paths, the game's explanation, and, where available, an example program to copy and paste in-game. It also lists the 10 example programs that ship with the game.
- **Production** (top-right tab): a production planner. Pick a bot, building, component or material per faction, set a quantity and choose a component for each socket. It shows the raw resources for the whole build, the machines and time, and one box per item to craft, step by step down to a "Final · put together" section. Loadouts can be named and saved in your browser (local storage only) and reopened from the **Loadouts** page.
  - **Copy to game:** each bot or building loadout gives a blueprint string (`DSB…`) with its name, frame and components. In the game, open the Library and press **Paste Item**.
  - **Import from game:** paste a blueprint string copied in the game (hover a unit and press Ctrl+C, or copy one in the Library) on the Loadouts page to save it as a loadout. Behaviours and settings aren't kept.
- **Types** (top-right tab): everything sorted into **Raw Resources, Materials, Components, Buildings, Bots, Research Data, Production** and **Simulator**, with sub-tabs (e.g. Simple / Advanced / Hi-Tech).
  - Lists are in **crafting order**: an item never appears above something it's made from.
  - **Production** lists every machine with everything it makes, in research order (Robot first, then Virus, Blight, Alien, Human). Built-in units show as their building, e.g. "Refinery (human)".
  - **Simulator** lists every Re-Simulator upgrade (e.g. Worker → Engineer), with the charge, time and Simulation Core needed.
- **Faction tabs** (Virus, Human, Robots, Alien, Blight): the same Types, showing only that faction plus shared items, and a **Research Tree** laid out like the in-game tree (cost, time, prerequisite lines, unlocked items).
- **Right side:** click any item for a large image, its description, the total base resources, any Re-Simulator upgrade, and its **production chain**, stacked from the raw resource at the top to the finished item at the bottom. Machines in the chain are clickable.
- **Search** jumps to any item, component, bot or building.

## Official links

- [Desynced on Steam](https://store.steampowered.com/app/1450900/Desynced/): buy and play the game
- [Official site](https://www.desyncedgame.com/)
- [Desynced community wiki](https://wiki.desyncedgame.com/Main_Page): guides and full details
- [Desynced EULA](https://store.steampowered.com/eula/1450900_eula_0)

## Using it

Open `index.html` in a browser. There's no server or build step, and it works offline.

## Repository layout

```
index.html          the whole site (HTML, CSS and JS in one file)
assets/data.js      generated game data: items, recipes, research tree
assets/icons/       generated icons copied from the game files
assets/blueprints.js  premade blueprints (hand-written; community ones with credit)
assets/community/   pictures from community blueprints (by their authors, used with permission)
tools/export_data.py  regenerates assets/ from your own copy of the game
```

## Updating after a game patch

You need Python 3.13+ and Desynced installed. Keep this repo next to a clone of Desynced-Wiki-Scripts:

```
<parent>/
├── Desynced-Wiki-Scripts/          git clone https://github.com/Mazorlion/Desynced-Wiki-Scripts
│   └── game_data/                  main.zip extracted here
└── Desynced_Fan_Wiki/              this repo
```

1. **Extract the game's mod files.** Unzip `<Steam>\steamapps\common\Desynced\Desynced\Content\mods\main.zip` into `Desynced-Wiki-Scripts\game_data\`. You can skip `sounds/`, `scenarios/maps/` and `textures/landscape/`.
2. **Set up Python once.** Run this in `Desynced-Wiki-Scripts`:
   ```powershell
   python -m venv .venv
   .venv\Scripts\pip install lupa colorlog jinja2
   ```
3. **Export.** Run this in `Desynced_Fan_Wiki`:
   ```powershell
   ..\Desynced-Wiki-Scripts\.venv\Scripts\python tools\export_data.py
   ```
   Options: `--wiki-scripts DIR`, `--game-data DIR`, `--out DIR`.

Notes:
- Game durations are in ticks (5 ticks = 1 second). Research cost = recipe items × `progress_count`.
- Descriptions use the game's markup: `<hl>…</>` is a highlighted value and `<bl>…</>` is a blue label.

## Credits

- **Data extraction:** [Desynced-Wiki-Scripts](https://github.com/Mazorlion/Desynced-Wiki-Scripts) by [Mazorlion](https://github.com/Mazorlion) (MIT License, © 2023 Mazorlion). These are the scripts used to export game data for the Desynced community wiki. Our exporter uses its Lua loader to read the game's data files. See [NOTICE](NOTICE).
- **Blueprint string format:** from Stage Games' share-string decoder [dsconvert.js](https://github.com/ribrdb/DesyncedJavaScriptUtils) (MIT License, © 2023 Stage Games Inc.). The encoder and decoder in `index.html` were written for this site following that format and checked against strings copied from the game. See [NOTICE](NOTICE).
- **Community blueprints:** shared with their authors' permission, credited on each blueprint. "Starter Factory: Metal Bar and Metal Plate" (blueprint and screenshot) by **STM**, Desynced Discord #blueprint-share. See [NOTICE](NOTICE).
- **Project:** EmileAvatar.

## AI disclosure

This project was built with the help of AI: [Claude](https://www.anthropic.com/claude) (Anthropic), working in Claude Code. Directed and reviewed by EmileAvatar, Claude:

- wrote the data exporter (`tools/export_data.py`), which reads items, recipes and the research tree from the game files using the Desynced-Wiki-Scripts loader and copies the icons;
- designed and wrote the site (`index.html`): the research tree layout, production chain view, search and disclaimer footer;
- researched Desynced's official pages (Steam page, community wiki, privacy policy, EULA) for the disclaimers, and wrote this README and the NOTICE.

The game data, text and images are **not** AI-generated. They come straight from the game's files. AI can make mistakes, so if something looks wrong, check it in-game or on the [community wiki](https://wiki.desyncedgame.com/Main_Page) and open an issue.
