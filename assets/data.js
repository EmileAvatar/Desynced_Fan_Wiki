window.DESYNCED_DATA = [
 {
  "category": "Internal",
  "desc": "Programmable automatic base management",
  "group": "component",
  "icon": "icons/components__ai_controller.png",
  "id": "c_autobase",
  "name": "AI Behavior Controller",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_behavior": 1,
    "crystal": 10
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 16.0,
    "c_assembler": 40.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_robots_alien_research"
  ]
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/components__int.png",
  "id": "c_ai_bot_behavior",
  "name": "AI Bot",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Allows repair of all damaged units and buildings in a radius",
  "group": "component",
  "icon": "icons/components__Component_Repairer_01_M_aoe.png",
  "id": "c_repairer_aoe",
  "name": "AOE Repairer",
  "power": -75,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_repairer_small_aoe": 1,
    "hdframe": 2,
    "icchip": 3
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 10.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_defense2"
  ]
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/components__int.png",
  "id": "c_explorable_admin_fix",
  "name": "Admin Console",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "Large",
  "desc": "Alien and Robot technology, capable of producing Alien constructs and devices",
  "group": "component",
  "icon": "icons/components__Component_AdvancedAlienFactory_01_M.png",
  "id": "c_adv_alien_factory",
  "name": "Advanced Alien Factory",
  "power": -2000,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "cpu": 10,
    "energized_artifact": 10,
    "hdframe": 30
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 40.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_energy_manipulation"
  ]
 },
 {
  "category": "Large",
  "desc": "High-tech production facility for advanced robotic components",
  "group": "component",
  "icon": "icons/components__component_adv_assembler_01_l.png",
  "id": "c_advanced_assembler",
  "name": "Advanced Assembler",
  "power": -1750,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_assembler": 1,
    "cable": 10,
    "hdframe": 20,
    "icchip": 10
   },
   "kind": "production",
   "producers": {
    "c_assembler": 40.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_structures4"
  ]
 },
 {
  "category": "Medium",
  "desc": "High-tech production facility for advanced robotic materials",
  "group": "component",
  "icon": "icons/components__component_adv_refinery_01_l.png",
  "id": "c_advanced_refinery",
  "name": "Advanced Refinery",
  "power": -2000,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_refinery": 1,
    "hdframe": 10,
    "icchip": 5,
    "optic_cable": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 40.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_structures5"
  ]
 },
 {
  "category": "Internal",
  "desc": "Central source of power and control for the Alien",
  "group": "component",
  "icon": "icons/components__alien_powercore.png",
  "id": "c_alien_powercore",
  "name": "Alien Core",
  "race": "alien",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "Allows interfacing with alien structures",
  "group": "component",
  "icon": "icons/components__alien_decryption_key.png",
  "id": "c_alien_key",
  "name": "Alien Decryption Key",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "cpu": 1,
    "hdframe": 1,
    "power_petal": 10
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 8.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_energy_folding"
  ]
 },
 {
  "category": "Large",
  "desc": "A component formed from Alien and Robot technology, capable of producing Alien constructs and devices",
  "group": "component",
  "icon": "icons/components__Component_Alien_Factory_01_L.png",
  "id": "c_alien_factory_robots",
  "name": "Alien Factory",
  "power": -2500,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_plasma": 10,
    "obsidian_brick": 20,
    "reinforced_plate": 10
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 30.0,
    "c_reforming_pool": 20.0,
    "c_reforming_pool_comp": 20.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_energy_form"
  ]
 },
 {
  "category": "hidden",
  "desc": "Creates or expands your logistics network, transferring power to nearby units and buildings. Produces no power on its own.",
  "group": "component",
  "icon": "icons/components__alien_powercore.png",
  "id": "c_alien_field",
  "name": "Alien Field",
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "A locking device of unknown origin",
  "group": "component",
  "icon": "icons/components__alien_lock.png",
  "id": "c_alien_lock",
  "name": "Alien Lock",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Central source of power and control for the Alien",
  "group": "component",
  "icon": "icons/components__alien_powercore.png",
  "id": "c_alien_powergenerator",
  "name": "Alien Power Nova",
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "Expands functionality of Re-Simulator, adding Alien recipes",
  "group": "component",
  "icon": "icons/components__resimulator_alien.png",
  "id": "c_alien_ac",
  "name": "Alien Simulation Core",
  "power": -500,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_resimulator_core": 1,
    "energized_artifact": 10
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 20.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_anomaly_technology"
  ]
 },
 {
  "category": "Internal",
  "desc": "Alien undetectability",
  "group": "component",
  "icon": "icons/components__alien_stealth.png",
  "id": "c_alien_stealth",
  "name": "Alien Stealth Module",
  "power": -250,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "cpu": 1,
    "obsidian_brick": 5
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 8.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_energy_form"
  ]
 },
 {
  "category": "Internal",
  "desc": "Crystalline framework for storing anomaly energies",
  "group": "component",
  "icon": "icons/components__component_anomaly_lattice.png",
  "id": "c_anomaly_lattice",
  "name": "Anomaly Lattice",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 2,
    "crystalized_obsidian": 2
   },
   "kind": "production",
   "producers": {
    "c_reforming_pool": 6.0,
    "c_reforming_pool_comp": 6.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_production2"
  ]
 },
 {
  "category": "Medium",
  "desc": "Main production facility for robotic components and robotic materials",
  "group": "component",
  "icon": "icons/components__Component_Assembler_01_M.png",
  "id": "c_assembler",
  "name": "Assembler",
  "power": -50,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal": 10,
    "metalplate": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 8.0,
    "c_fabricator": 8.0,
    "c_human_factory": 16.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_robot_tech_basic",
   "t_robots_ai"
  ]
 },
 {
  "category": "hidden",
  "desc": "Internal repair functions",
  "group": "component",
  "icon": "icons/alien__alienbuilding_alienheart.png",
  "id": "c_alien_heart_repair",
  "name": "Auto Repair Module",
  "power": -25,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Internal repair functions",
  "group": "component",
  "icon": "icons/components__repairkit_human.png",
  "id": "c_human_repairkit",
  "name": "Auto Repair Module",
  "power": -25,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Mounted rapid-fire cannons. Effective against air targets.",
  "group": "component",
  "icon": "icons/human__human_autocannons.png",
  "id": "c_human_autocannons",
  "name": "Autocannons",
  "power": -100,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "Additional small, low-powered programmable device. Can be added to units and buildings without an integrated behavior controller.",
  "group": "component",
  "icon": "icons/components__basic_cpu.png",
  "id": "c_behavior",
  "name": "Behavior Controller",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 8.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_signals2"
  ]
 },
 {
  "category": "Internal",
  "desc": "bitlock effect",
  "group": "component",
  "icon": "icons/components__Component_Virus3.png",
  "id": "c_virus_bitlock_effect",
  "name": "BitLock Effect",
  "power": -25,
  "race": "virus",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Imbued with acidic venom that damages metal",
  "group": "component",
  "icon": "icons/hidden__bug__integrated_ravager_bite.png",
  "id": "c_trilobyte_attack3",
  "name": "Bite",
  "race": "virus",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "Allows units to move into blighted areas, provides <hl>50</> power from the blight",
  "group": "component",
  "icon": "icons/components__blight_protection.png",
  "id": "c_blight_shield",
  "name": "Blight Charger",
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 5,
    "circuit_board": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 4.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_blight_shield"
  ]
 },
 {
  "category": "hidden",
  "desc": "Allows units to move into blighted areas, provides <hl>50</> power from the blight",
  "group": "component",
  "icon": "icons/hidden__integrated_blight_shield.png",
  "id": "c_integrated_blight_shield",
  "name": "Blight Charger",
  "race": "blight",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Container that holds blight gas",
  "group": "component",
  "icon": "icons/components__component_blightcontainer_01_m.png",
  "id": "c_blight_container_m",
  "name": "Blight Container Medium",
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_blight_container_s": 1,
    "crystal_powder": 5,
    "reinforced_plate": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 16.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_blight_shield"
  ]
 },
 {
  "category": "Small",
  "desc": "Small Container that holds blight gas",
  "group": "component",
  "icon": "icons/components__component_blightcontainer_01_s.png",
  "id": "c_blight_container_s",
  "name": "Blight Container Small",
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal_powder": 2,
    "reinforced_plate": 4
   },
   "kind": "production",
   "producers": {
    "c_assembler": 8.0,
    "c_human_factory": 8.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_blight_research"
  ]
 },
 {
  "category": "Medium",
  "desc": "Charges itself by consuming blight crystals, storing energy and supplies power to your logistics network every second, but only when required",
  "group": "component",
  "icon": "icons/components__component_blightcrystalpower_01_m.png",
  "id": "c_blightcrystal_power",
  "name": "Blight Crystal Power",
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 10,
    "blightbar": 10,
    "c_crystal_power": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 10.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_blight_power"
  ]
 },
 {
  "category": "Small",
  "desc": "Extracts blight gas when placed inside a blighted area",
  "group": "component",
  "icon": "icons/components__component_blightextractor_01_s.png",
  "id": "c_blight_extractor",
  "name": "Blight Extractor",
  "power": -50,
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal_powder": 10,
    "reinforced_plate": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 8.0,
    "c_human_factory": 8.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_robots_blight_discovery"
  ]
 },
 {
  "category": "Medium",
  "desc": "Slowly regenerates nearby resources up to 200, only works if placed inside the blight. Magnification can be boosted with Anomaly Particles.",
  "group": "component",
  "icon": "icons/components__Component_Blight1.png",
  "id": "c_blight_magnifier",
  "name": "Blight Magnifier",
  "power": -500,
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_datacube": 5,
    "blightbar": 10,
    "micropro": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 12.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_blight_conversion"
  ]
 },
 {
  "category": "Medium",
  "desc": "Blight power extraction cell generating <hl>1000</> power inside the blight",
  "group": "component",
  "icon": "icons/components__Component_BlightPowerGenerator_01_M.png",
  "id": "c_blight_power",
  "name": "Blight Power Generator",
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_plasma": 20,
    "blightbar": 10,
    "obsidian": 20
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 12.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_blight_power"
  ]
 },
 {
  "category": "Large",
  "desc": "Alien Power Generator",
  "group": "component",
  "icon": "icons/components__Component_BlightPowerGenerator_01_L.png",
  "id": "c_alien_powergenerator_comp",
  "name": "Blight Power Nova Component",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "hdframe": 20,
    "shaped_obsidian": 10
   },
   "kind": "production",
   "producers": {
    "c_adv_alien_factory": 30.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_energy_manipulation"
  ]
 },
 {
  "category": "Internal",
  "desc": "Connects Blight instances into Re-Simulator world stability",
  "group": "component",
  "icon": "icons/components__resimulator_blight.png",
  "id": "c_blight_ac",
  "name": "Blight Simulation Core",
  "power": -500,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "anomaly_cluster": 1,
    "c_resimulator_core": 1,
    "datakey_blight": 5
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 8.0,
    "c_human_aicenter": 24.0,
    "c_human_factory": 20.0,
    "c_mission_human_aicenter": 30.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_blight_conversion"
  ]
 },
 {
  "category": "Small",
  "desc": "Blight crystal turret",
  "group": "component",
  "icon": "icons/components__Component_StarterTurret_Red_01_S.png",
  "id": "c_portable_turret_red",
  "name": "Blight Turret",
  "power": -50,
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_plasma": 5,
    "c_portable_turret": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 3.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_blight_plasma"
  ]
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/frame__replace.png",
  "id": "c_bug_harvest",
  "name": "Bug Harvest",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/components__terraformer.png",
  "id": "c_bug_spawn",
  "name": "Bug Hive Spawner",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Clones waves of bugs into existence by replicating existing copies of the virus. A temporary wave of bugs will be spawned when provided with the required resources.",
  "group": "component",
  "icon": "icons/components__bug_wave_spawner.png",
  "id": "c_bug_wave_spawner",
  "name": "Bug Wave Spawner",
  "race": "virus",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "Stores excess power from your logistics network making it available when needed",
  "group": "component",
  "icon": "icons/components__capacitor.png",
  "id": "c_capacitor",
  "name": "Capacitor",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1,
    "crystal": 10
   },
   "kind": "production",
   "producers": {
    "c_assembler": 6.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_power10"
  ]
 },
 {
  "category": "hidden",
  "desc": "Claw away Obsidian rock from its roots",
  "group": "component",
  "icon": "icons/hidden__bug__integrated_ravager_claws.png",
  "id": "c_virus_claws",
  "name": "Claws",
  "race": "virus",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Virus Component for breaking down Tech",
  "group": "component",
  "icon": "icons/components__Component_VirusTurret_01_M.png",
  "id": "c_virus_recycler",
  "name": "Component Recycler",
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 5,
    "infected_circuit_board": 10
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_robots_virus_bugs"
  ]
 },
 {
  "category": "Internal",
  "desc": "All-purpose system for building construction",
  "group": "component",
  "icon": "icons/components__int.png",
  "id": "c_construction",
  "name": "Constructor",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "Consumes items until inventory is empty",
  "group": "component",
  "icon": "icons/frame__replace.png",
  "id": "c_sandbox_consumer",
  "name": "Consumer",
  "race": "",
  "recipe": null,
  "size": "Internal",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Temporarily prevents enemy units from moving",
  "group": "component",
  "icon": "icons/components__Component_Virus3.png",
  "id": "c_virus_bitlock",
  "name": "Crypto BitLock",
  "power": -25,
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_plate": 5,
    "infected_circuit_board": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 6.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_robots_virus_cryto"
  ]
 },
 {
  "category": "Small",
  "desc": "Charges itself by consuming crystals, storing energy and supplies <hl>150</> power to your logistics network every second, but only when required",
  "group": "component",
  "icon": "icons/components__component_crystalpower_01_s.png",
  "id": "c_crystal_power",
  "name": "Crystal Power",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal": 10,
    "metalbar": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 4.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_power0"
  ]
 },
 {
  "category": "Internal",
  "desc": "Damage Over Time",
  "group": "component",
  "icon": "icons/components__module_speed.png",
  "id": "c_dot_effect",
  "name": "Damage Over Time",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/items__leaves_power.png",
  "id": "c_damage_plant_internal",
  "name": "Damage Planet Internal",
  "power": -5,
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/items__leaves_power.png",
  "id": "c_damage_plant",
  "name": "Damage Plant",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "Large",
  "desc": "Allows creation of research using Simulation Datacubes",
  "group": "component",
  "icon": "icons/components__Component_DataAnalyzer_01_L.png",
  "id": "c_data_analyzer",
  "name": "Data Analyzer",
  "power": -1000,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 5,
    "icchip": 5,
    "optic_cable": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 24.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_research2"
  ]
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/components__int.png",
  "id": "c_explorable_fix_lvl2",
  "name": "Datakey Socket",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Allows deconstruction of Alien units",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_alien_deconstructor.png",
  "id": "c_alien_deconstructor",
  "name": "Deconstructor",
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Small",
  "desc": "Allows disassembly of completed units and buildings, refunding 100% of their cost",
  "group": "component",
  "icon": "icons/components__Component_Deconstructor_01_S.png",
  "id": "c_deconstructor",
  "name": "Deconstructor",
  "power": -500,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1,
    "crystal": 10
   },
   "kind": "production",
   "producers": {
    "c_assembler": 6.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_robot_tech_basic",
   "t_robots_ai"
  ]
 },
 {
  "category": "hidden",
  "desc": "Basic defensive turret",
  "group": "component",
  "icon": "icons/components__turret_defensedrone.png",
  "id": "c_defense_drone_turret",
  "name": "Defense Drone Turret",
  "power": -50,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "Unpacks into a completed unit or building",
  "group": "component",
  "icon": "icons/components__deployment.png",
  "id": "c_deployer",
  "name": "Deployer",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1,
    "crystal": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 6.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_storage1"
  ]
 },
 {
  "category": "hidden",
  "desc": "Initial planetary colonization support package, cannot deploy while frame is active",
  "group": "component",
  "icon": "icons/hidden__integrated_deployer.png",
  "id": "c_deployment",
  "name": "Deployment",
  "race": "robot",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Teleport jump short distances",
  "group": "component",
  "icon": "icons/components__alien_integrated_component.png",
  "id": "c_integrated_teleporter",
  "name": "Displace Ability",
  "power": -25,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Small",
  "desc": "Overloads a unit or building, causing power drain and other adverse effects",
  "group": "component",
  "icon": "icons/components__Component_StarterTurret_01_Drain.png",
  "id": "c_turret_powerflower",
  "name": "Drain Turret",
  "power": -25,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "alien_artifact": 1,
    "cpu": 1,
    "power_petal": 5
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 3.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_obsidian_maniputalion"
  ]
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/items__leaves_power.png",
  "id": "c_turret_powerflower_effect",
  "name": "Drain Turret Internal",
  "power": -100,
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Flight center with  <hl>6 slots</> for logistic drones",
  "group": "component",
  "icon": "icons/components__component_dronehub_01_m.png",
  "id": "c_drone_launcher",
  "name": "Drone Launcher",
  "power": -25,
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "micropro": 10,
    "optic_cable": 10,
    "transformer": 5
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 12.0,
    "c_human_factory_robots": 24.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_adv_drones"
  ]
 },
 {
  "category": "Small",
  "desc": "Holds two drones",
  "group": "component",
  "icon": "icons/components__component_droneport_s.png",
  "id": "c_drone_port",
  "name": "Drone Port",
  "power": -25,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 2,
    "hdframe": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 8.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_storage4"
  ]
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/frame__replace.png",
  "id": "c_egg_hatch",
  "name": "Egg",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Extracts blight gas when placed inside a blighted area",
  "group": "component",
  "icon": "icons/human__human_blightextractor.png",
  "id": "c_human_blight_extractor",
  "name": "Extractor",
  "power": -50,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_observer_eye.png",
  "id": "c_observer_eye",
  "name": "Eye",
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Small",
  "desc": "A small fabrication system able to process raw resources and simple components. Missing ingredients are available via register.",
  "group": "component",
  "icon": "icons/components__Component_Fabricator_01_S.png",
  "id": "c_fabricator",
  "name": "Fabricator",
  "power": -25,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal": 5,
    "metalbar": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 4.0,
    "c_fabricator": 4.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_robot_tech_basic",
   "t_robots_ai"
  ]
 },
 {
  "category": "Large",
  "desc": "Giving form and function to Alien constructs",
  "group": "component",
  "icon": "icons/components__Component_Crucible_01_L.png",
  "id": "c_alien_factory_comp",
  "name": "Formation Crucible Component",
  "power": -25,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "hdframe": 20,
    "shaped_obsidian": 20
   },
   "kind": "production",
   "producers": {
    "c_adv_alien_factory": 30.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_resim_tech"
  ]
 },
 {
  "category": "hidden",
  "desc": "Energized attack",
  "group": "component",
  "icon": "icons/components__Component_AlienAttackIntegrated.png",
  "id": "c_fusion_bolt",
  "name": "Fusion Bolt",
  "power": -325,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Expends Anomaly Particles to produce power",
  "group": "component",
  "icon": "icons/frame__building_3x3_fg.png",
  "id": "c_fusion_generator",
  "name": "Fusion Reactor",
  "power": 50000,
  "race": "robot",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Expends enriched fuel rods to produce power",
  "group": "component",
  "icon": "icons/components__fusion_reactor.png",
  "id": "c_fusion_reactor",
  "name": "Fusion Reactor",
  "power": 50,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "Global Overclocking Rate <hl>+5%</>, must be equipped on a Re-Simulator",
  "group": "component",
  "icon": "icons/components__module_simulation_efficiency.png",
  "id": "c_moduleefficiency_5",
  "name": "Global Overclocking Boost",
  "race": "robot",
  "recipe": null,
  "size": "Internal",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "Global Overclocking Rate <hl>+50%</>, must be equipped on a Re-Simulator",
  "group": "component",
  "icon": "icons/components__module_simulation_efficiency.png",
  "id": "c_moduleefficiency_g",
  "name": "Global Overclocking Boost",
  "race": "robot",
  "recipe": null,
  "size": "Internal",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Imbued with acidic venom that damages metal",
  "group": "component",
  "icon": "icons/hidden__bug__integrated_greelobyte.png",
  "id": "c_trilobyte_attack_t2",
  "name": "Greelobyte",
  "race": "virus",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Initial planetary colonization support package, cannot deploy while frame is active",
  "group": "component",
  "icon": "icons/hidden__integrated_deployer.png",
  "id": "c_human_deployment",
  "name": "HQ Deployment",
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Small",
  "desc": "Hacks units or buildings to be controllable by you. Set the target and hack code into the first register to activate.",
  "group": "component",
  "icon": "icons/components__Component_HackingTool_01_S.png",
  "id": "c_hacking_tool",
  "name": "Hacking Tool",
  "power": -5,
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "ldframe": 5,
    "micropro": 5,
    "microscope": 5
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 20.0,
    "c_human_factory_robots": 20.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_hacking_tool"
  ]
 },
 {
  "category": "Large",
  "desc": "Mounted Missile turret",
  "group": "component",
  "icon": "icons/human__human_rocket_launcher.png",
  "id": "c_human_missilelauncher",
  "name": "Heavy Rocket Launcher",
  "power": -250,
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_micro_reactor": 1,
    "ceramictiles": 20
   },
   "kind": "production",
   "producers": {
    "c_human_vehiclefactory": 10.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_human_defense3",
   "t_human_faction_npc"
  ]
 },
 {
  "category": "hidden",
  "desc": "Stores excess power from your logistics network making it available when needed",
  "group": "component",
  "icon": "icons/hidden__higrade_capacitor.png",
  "id": "c_higrade_capacitor",
  "name": "Hi-Grade Capacitor",
  "race": "robot",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Infected obsidian hive",
  "group": "component",
  "icon": "icons/components__hive_spawner.png",
  "id": "c_hive_spawner",
  "name": "Hive Spawner",
  "power": -750,
  "race": "virus",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/components__terraformer.png",
  "id": "c_bug_homeless",
  "name": "Homeless Bug",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "Large",
  "desc": "Robot Science Analyzer for Human Technology",
  "group": "component",
  "icon": "icons/components__component_ScienceAnalyzer_01_l.png",
  "id": "c_human_science_analyzer_robots",
  "name": "Human Science Analyzer",
  "power": -2000,
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "ldframe": 20,
    "micropro": 10,
    "microscope": 10
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 24.0,
    "c_human_factory_robots": 24.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_power_cores"
  ]
 },
 {
  "category": "Internal",
  "desc": "Expands functionality of Re-Simulator, adding Human recipes",
  "group": "component",
  "icon": "icons/components__resimulator_human.png",
  "id": "c_human_ac",
  "name": "Human Simulation Core",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "anomaly_cluster": 1,
    "c_resimulator_core": 1
   },
   "kind": "production",
   "producers": {
    "c_human_aicenter": 24.0,
    "c_human_factory": 20.0,
    "c_mission_human_aicenter": 30.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_human_technology"
  ]
 },
 {
  "category": "Medium",
  "desc": "Hybrid technology that generates a powerful condensed plasma beam. Limited effectiveness against air targets.",
  "group": "component",
  "icon": "icons/components__Component_AlienBeamTurret_01_M.png",
  "id": "c_hybrid_beam_cannon",
  "name": "Hybrid Beam Cannon",
  "power": -500,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "cpu": 3,
    "energized_artifact": 1,
    "hdframe": 10
   },
   "kind": "production",
   "producers": {
    "c_adv_alien_factory": 30.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_energy_manipulation"
  ]
 },
 {
  "category": "Large",
  "desc": "A Large Factory equipped for making Human devices",
  "group": "component",
  "icon": "icons/components__Component_Amalgamator_01_L.png",
  "id": "c_human_factory_robots",
  "name": "Hybrid Human Factory",
  "power": -1000,
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumsheet": 20,
    "micropro": 5,
    "transformer": 10
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 10.0,
    "c_alien_factory_robots": 10.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_humanproduction"
  ]
 },
 {
  "category": "Internal",
  "desc": "Energy shield - Uses power to charge a shield that mitigates up to <hl>150</> damage",
  "group": "component",
  "icon": "icons/components__portable_shieldgenerator_red.png",
  "id": "c_shield_generator3",
  "name": "Hyper Shield Generator",
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_plasma": 10,
    "c_shield_generator2": 1,
    "hdframe": 1,
    "icchip": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_power5"
  ]
 },
 {
  "category": "hidden",
  "desc": "Stores excess power from your logistics network making it available when needed",
  "group": "component",
  "icon": "icons/hidden__integrated_capacitor.png",
  "id": "c_integrated_capacitor",
  "name": "Integrated Capacitor",
  "race": "robot",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Power system built directly into structure",
  "group": "component",
  "icon": "icons/hidden__integrated_cell.png",
  "id": "c_integrated_cell",
  "name": "Integrated Cell",
  "power": 200,
  "race": "robot",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Expends fuel rods to produce power for the structures",
  "group": "component",
  "icon": "icons/components__micro_reactor.png",
  "id": "c_integrated_micro_reactor",
  "name": "Integrated Micro Reactor",
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Power system built directly into structure",
  "group": "component",
  "icon": "icons/hidden__integrated_power_cell.png",
  "id": "c_integrated_power_cell",
  "name": "Integrated Power Cell",
  "power": 1000,
  "race": "robot",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Creates or expands your logistics network, transferring power to nearby units and buildings. Produces no power on its own.",
  "group": "component",
  "icon": "icons/components__powerrelay.png",
  "id": "c_internal_field",
  "name": "Integrated Power Field",
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Energized attack",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_ripper.png",
  "id": "c_alien_ripper",
  "name": "Integrated Ripper",
  "power": -150,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Adapted alien technology that purifies a blighted area",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_alien_terraformer.png",
  "id": "c_alien_terraformer",
  "name": "Integrated Terraformer",
  "power": -1000,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/frame__replace.png",
  "id": "c_explorable_scannable",
  "name": "Intel Scanner",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Scan explorables internals to access the console. Can be used to gain the hacking code of enemy factions.",
  "group": "component",
  "icon": "icons/human__human_intel_scanner.png",
  "id": "c_human_small_scanner",
  "name": "Intel Scanner",
  "power": -50,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Small",
  "desc": "Scan explorables internals to access the console. Can be used to gain the hacking code of enemy factions.",
  "group": "component",
  "icon": "icons/components__Component_Scanner_01_S.png",
  "id": "c_small_scanner",
  "name": "Intel Scanner",
  "power": -50,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 5,
    "icchip": 1,
    "silicon": 10
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 4.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_defense2"
  ]
 },
 {
  "category": "hidden",
  "desc": "",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_interface.png",
  "id": "c_admin_shell",
  "name": "Interface",
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "Container for holding anomaly items",
  "group": "component",
  "icon": "icons/components__component_anomaly_container_i.png",
  "id": "c_anomaly_container_i",
  "name": "Internal Anomaly Containment",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blightbar": 1,
    "microscope": 1
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 6.0,
    "c_human_factory": 2.0,
    "c_human_factory_robots": 4.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_power_cores",
   "t_robots_alien_research"
  ]
 },
 {
  "category": "Internal",
  "desc": "Container for holding blight gas",
  "group": "component",
  "icon": "icons/components__component_blightcontainer_01_i.png",
  "id": "c_blight_container_i",
  "name": "Internal Blight Container",
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal_powder": 2,
    "reinforced_plate": 2
   },
   "kind": "production",
   "producers": {
    "c_assembler": 8.0,
    "c_human_factory": 8.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_robots_blight_discovery"
  ]
 },
 {
  "category": "Internal",
  "desc": "Holds a single drone",
  "group": "component",
  "icon": "icons/components__drone_comp.png",
  "id": "c_drone_comp",
  "name": "Internal Drone Port",
  "power": -25,
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 3,
    "energized_plate": 3
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 8.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_storage2"
  ]
 },
 {
  "category": "Internal",
  "desc": "Increased structural integrity, adds 200 durability",
  "group": "component",
  "icon": "icons/components__module_health.png",
  "id": "c_modulehealth",
  "name": "Internal Health Module",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "icchip": 1,
    "refined_crystal": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_structures4"
  ]
 },
 {
  "category": "Internal",
  "desc": "Increase unit movement speed by 20%",
  "group": "component",
  "icon": "icons/components__module_speed.png",
  "id": "c_modulespeed",
  "name": "Internal Movement Speed Module",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "icchip": 1,
    "refined_crystal": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_power12"
  ]
 },
 {
  "category": "Internal",
  "desc": "Overclock component by 20%",
  "group": "component",
  "icon": "icons/components__module_efficiency.png",
  "id": "c_moduleefficiency",
  "name": "Internal Overclocking Module",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "icchip": 1,
    "refined_crystal": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_particle_forge"
  ]
 },
 {
  "category": "Internal",
  "desc": "Uses the internal socket as an item slot",
  "group": "component",
  "icon": "icons/components__internal_storage.png",
  "id": "c_internal_storage",
  "name": "Internal Storage",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "reinforced_plate": 5,
    "wire": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 4.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_storage1"
  ]
 },
 {
  "category": "Internal",
  "desc": "Container for holding virus infected items",
  "group": "component",
  "icon": "icons/components__component_viruscontainer_01_i.png",
  "id": "c_virus_container_i",
  "name": "Internal Virus Containment",
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 2,
    "reinforced_plate": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 8.0,
    "c_human_aicenter": 8.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_robots_virus_vaccine"
  ]
 },
 {
  "category": "Internal",
  "desc": "Increase visibility range by 5",
  "group": "component",
  "icon": "icons/components__module_visibility.png",
  "id": "c_modulevisibility",
  "name": "Internal Visibility Module",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "icchip": 1,
    "refined_crystal": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_storage4"
  ]
 },
 {
  "category": "Medium",
  "desc": "Powerful condensed plasma beam",
  "group": "component",
  "icon": "icons/components__Component_AlienPlasmaBeam_01_M.png",
  "id": "c_alien_ion_lance",
  "name": "Ion Lance",
  "power": -350,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystalized_obsidian": 5,
    "plasma_crystal": 5
   },
   "kind": "production",
   "producers": {
    "c_alien_factory": 5.0,
    "c_alien_factory_comp": 5.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_alien_energetics2",
   "t_alien_faction_npc"
  ]
 },
 {
  "category": "hidden",
  "desc": "",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_time_egg.png",
  "id": "c_time_egg_transference",
  "name": "Item Transference",
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Enables automatic transfer of inventory directly between units and buildings in range",
  "group": "component",
  "icon": "icons/components__Component_Transporter_01_M.png",
  "id": "c_crane",
  "name": "Item Transporter",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "cable": 5,
    "crystal_powder": 5,
    "icchip": 2
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 4.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_storage2"
  ]
 },
 {
  "category": "hidden",
  "desc": "Enables automatic transfer of inventory directly between adjacent units and buildings",
  "group": "component",
  "icon": "icons/hidden__internal_transporter.png",
  "id": "c_internal_crane1",
  "name": "Item Transporter",
  "race": "robot",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Enables automatic transfer of inventory directly between units and buildings in range",
  "group": "component",
  "icon": "icons/hidden__internal_transporter.png",
  "id": "c_internal_crane2",
  "name": "Item Transporter",
  "race": "robot",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Enables automatic transfer of inventory directly between units and buildings in range",
  "group": "component",
  "icon": "icons/hidden__internal_transporter.png",
  "id": "c_internal_transporter",
  "name": "Item Transporter",
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Reconstructs objects on a simulation level",
  "group": "component",
  "icon": "icons/components__resimulator_robot.png",
  "id": "c_resimulator",
  "name": "Kernel",
  "power": -2000,
  "race": "robot",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Large",
  "desc": "Landing Pad",
  "group": "component",
  "icon": "icons/components__Component_LandingPad_01_L.png",
  "id": "c_landing_pad",
  "name": "Landing Pad",
  "power": -25,
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "ldframe": 20,
    "micropro": 5,
    "transformer": 10
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 12.0,
    "c_human_factory_robots": 24.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_shuttles"
  ]
 },
 {
  "category": "Large",
  "desc": "Rechargeable cell that can store a large amount of power",
  "group": "component",
  "icon": "icons/components__component_battery_01_l.png",
  "id": "c_large_battery",
  "name": "Large Battery",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "ldframe": 4,
    "micropro": 5,
    "transformer": 10
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 6.0,
    "c_human_factory_robots": 12.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_power_units"
  ]
 },
 {
  "category": "Large",
  "desc": "Increased structural integrity, adds 1000 durability",
  "group": "component",
  "icon": "icons/components__Component_ModuleHealth_01_L.png",
  "id": "c_modulehealth_l",
  "name": "Large Health Module",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 10,
    "icchip": 10
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 20.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_research2"
  ]
 },
 {
  "category": "Large",
  "desc": "Increase unit movement speed by 120%",
  "group": "component",
  "icon": "icons/components__Component_ModuleSpeed_01_L.png",
  "id": "c_modulespeed_l",
  "name": "Large Movement Speed Module",
  "power": -10,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 10,
    "icchip": 10
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 20.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_research2"
  ]
 },
 {
  "category": "Large",
  "desc": "Overclock component by 150%",
  "group": "component",
  "icon": "icons/components__Component_ModuleEfficiency_01_L.png",
  "id": "c_moduleefficiency_l",
  "name": "Large Overclocking Module",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 10,
    "icchip": 10
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 20.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_power12"
  ]
 },
 {
  "category": "Large",
  "desc": "Creates or expands your logistics network, transferring power to nearby units and buildings. Produces no power on its own.",
  "group": "component",
  "icon": "icons/components__component_powerrelay_01_l.png",
  "id": "c_large_power_relay",
  "name": "Large Power Field",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_power_relay": 1,
    "ldframe": 10,
    "refined_crystal": 10
   },
   "kind": "production",
   "producers": {
    "c_assembler": 12.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_power_units"
  ]
 },
 {
  "category": "Large",
  "desc": "Transmits <hl>500</> power to a remote target",
  "group": "component",
  "icon": "icons/components__Component_PowerTransmitter_01_M.png",
  "id": "c_large_power_transmitter",
  "name": "Large Power Transmitter",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "micropro": 5,
    "transformer": 10
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 8.0,
    "c_human_factory_robots": 16.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_storage3"
  ]
 },
 {
  "category": "Large",
  "desc": "A larger storage component with <hl>20 slots</>",
  "group": "component",
  "icon": "icons/components__Component_LargeStorage_01_L.png",
  "id": "c_large_storage",
  "name": "Large Storage",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "fused_electrodes": 1,
    "hdframe": 5,
    "optic_cable": 10
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_storage3"
  ]
 },
 {
  "category": "Large",
  "desc": "Increase visibility range by 20",
  "group": "component",
  "icon": "icons/components__Component_ModuleVisibility_01_L.png",
  "id": "c_modulevisibility_l",
  "name": "Large Visibility Module",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 10,
    "icchip": 10
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 20.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_storage3"
  ]
 },
 {
  "category": "Large",
  "desc": "Constant <hl>200</> power generation per second, <hl>400</> when located on the plateau",
  "group": "component",
  "icon": "icons/components__Component_WindTurbine_01_M.png",
  "id": "c_wind_turbine_l",
  "name": "Large Wind Turbine",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_wind_turbine": 1,
    "circuit_board": 3,
    "hdframe": 2,
    "wire": 10
   },
   "kind": "production",
   "producers": {
    "c_assembler": 20.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_power11"
  ]
 },
 {
  "category": "Medium",
  "desc": "Laser that mines <hl>laterite</> and <hl>obsidian</>",
  "group": "component",
  "icon": "icons/components__Component_LaserExtractor_01_M.png",
  "id": "c_extractor",
  "name": "Laser Extractor",
  "power": -100,
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "micropro": 1,
    "smallreactor": 1,
    "transformer": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 8.0,
    "c_human_factory_robots": 6.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_extractor"
  ]
 },
 {
  "category": "Small",
  "desc": "Laser Mining Tool - extracts metal and crystal with high efficiency (2x)",
  "group": "component",
  "icon": "icons/components__Component_Miner_02_S.png",
  "id": "c_adv_miner",
  "name": "Laser Mining Tool",
  "power": -15,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "fused_electrodes": 2,
    "icchip": 2,
    "optic_cable": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 10.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_robotics4"
  ]
 },
 {
  "category": "Medium",
  "desc": "Upgraded turret that fires a strong laser",
  "group": "component",
  "icon": "icons/components__component_laserturret_01_m.png",
  "id": "c_laser_turret",
  "name": "Laser Turret",
  "power": -100,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_turret": 1,
    "fused_electrodes": 10,
    "hdframe": 5,
    "refined_crystal": 10
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 1.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_robotics3"
  ]
 },
 {
  "category": "hidden",
  "desc": "Launches a satellite",
  "group": "component",
  "icon": "icons/components__satellite_launcher.png",
  "id": "c_satellite_launcher",
  "name": "Launcher",
  "power": -100,
  "race": "robot",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Launches a satellite",
  "group": "component",
  "icon": "icons/components__space_launcher.png",
  "id": "c_space_launcher",
  "name": "Launcher",
  "power": -100,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Small",
  "desc": "Illuminates the immediate area. Brightness and color can be changed via a register.",
  "group": "component",
  "icon": "icons/components__component_light_01_s.png",
  "id": "c_light",
  "name": "Light",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal": 1,
    "metalbar": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 1.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_power0"
  ]
 },
 {
  "category": "Small",
  "desc": "Illuminates the immediate area. Brightness and color can be changed via RGB registers.",
  "group": "component",
  "icon": "icons/components__component_light_02_s.png",
  "id": "c_light_rgb",
  "name": "Light RGB",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal": 1,
    "metalbar": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 1.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_power0"
  ]
 },
 {
  "category": "Large",
  "desc": "Enables automatic transfer of inventory directly between units and buildings in range",
  "group": "component",
  "icon": "icons/components__Component_Range5Transporter_01_L.png",
  "id": "c_phase_transporter5",
  "name": "Long Range Phase Transporter",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "cpu": 10,
    "crystalized_obsidian": 5,
    "uframe": 10
   },
   "kind": "production",
   "producers": {
    "c_adv_alien_factory": 30.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_power21"
  ]
 },
 {
  "category": "Medium",
  "desc": "External mount doubles scanning range",
  "group": "component",
  "icon": "icons/components__Component_Radar_01_M.png",
  "id": "c_radar",
  "name": "Long-Range Radar",
  "power": -5,
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "ldframe": 1,
    "optic_cable": 5,
    "transformer": 10
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 6.0,
    "c_human_factory_robots": 12.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_ldframe"
  ]
 },
 {
  "category": "hidden",
  "desc": "Imbued with acidic venom that damages metal",
  "group": "component",
  "icon": "icons/hidden__bug__integrated_malika.png",
  "id": "c_trilobyte_attack2",
  "name": "Malika",
  "race": "virus",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Manipulates various resources into other resources. Usable inside the blight.",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_resource_manipulator.png",
  "id": "c_alien_converter",
  "name": "Manipulator",
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Rechargeable cell that can store up to <hl>100,000</> power",
  "group": "component",
  "icon": "icons/components__Component_Battery_01_M.png",
  "id": "c_battery",
  "name": "Medium Battery",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_small_battery": 1,
    "hdframe": 2,
    "icchip": 1,
    "refined_crystal": 10
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 16.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_power2"
  ]
 },
 {
  "category": "Medium",
  "desc": "A medium sized Capacitor with a greater storage amount",
  "group": "component",
  "icon": "icons/components__component_crystalbattery_01_m.png",
  "id": "c_medium_capacitor",
  "name": "Medium Capacitor",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_capacitor": 1,
    "circuit_board": 2,
    "energized_plate": 3
   },
   "kind": "production",
   "producers": {
    "c_assembler": 4.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_power1"
  ]
 },
 {
  "category": "Medium",
  "desc": "Increased structural integrity, adds 600 durability",
  "group": "component",
  "icon": "icons/components__Component_ModuleHealth_01_M.png",
  "id": "c_modulehealth_m",
  "name": "Medium Health Module",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 8,
    "icchip": 8
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 16.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_robotics2"
  ]
 },
 {
  "category": "Medium",
  "desc": "Increase unit movement speed by 80%",
  "group": "component",
  "icon": "icons/components__Component_ModuleSpeed_01_M.png",
  "id": "c_modulespeed_m",
  "name": "Medium Movement Speed Module",
  "power": -10,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 8,
    "icchip": 8
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 16.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_defense2"
  ]
 },
 {
  "category": "Medium",
  "desc": "Overclock component by 100%",
  "group": "component",
  "icon": "icons/components__Component_ModuleEfficiency_01_M.png",
  "id": "c_moduleefficiency_m",
  "name": "Medium Overclocking Module",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 8,
    "icchip": 8
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 16.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_power2"
  ]
 },
 {
  "category": "Medium",
  "desc": "Expands storage of Frame by <hl>9 slots</>",
  "group": "component",
  "icon": "icons/components__Component_Storage_01_M.png",
  "id": "c_medium_storage",
  "name": "Medium Storage",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_small_storage": 1,
    "cable": 10,
    "hdframe": 6
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 4.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_storage4"
  ]
 },
 {
  "category": "Medium",
  "desc": "Increase visibility range by 15",
  "group": "component",
  "icon": "icons/components__Component_ModuleVisibility_01_M.png",
  "id": "c_modulevisibility_m",
  "name": "Medium Visibility Module",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 8,
    "icchip": 8
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 16.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_storage2"
  ]
 },
 {
  "category": "Small",
  "desc": "Strong energy pulse released against an adjacent target",
  "group": "component",
  "icon": "icons/components__component_melee_pulse.png",
  "id": "c_melee_pulse",
  "name": "Melee Pulse Attack",
  "power": -50,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_plate": 5,
    "silicon": 2
   },
   "kind": "production",
   "producers": {
    "c_assembler": 1.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_power10"
  ]
 },
 {
  "category": "hidden",
  "desc": "Alien mining",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_alien_miner.png",
  "id": "c_alien_miner",
  "name": "Miner",
  "power": -25,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Human designed mining equipment that is capable of harvesting most resources",
  "group": "component",
  "icon": "icons/hidden__integrated_miner.png",
  "id": "c_human_miner",
  "name": "Miner",
  "power": -100,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Small",
  "desc": "Basic mining drill - extracts metal and crystal",
  "group": "component",
  "icon": "icons/components__Component_Miner_01_S.png",
  "id": "c_miner",
  "name": "Miner",
  "power": -15,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal": 5,
    "metalbar": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 4.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_robot_tech_basic",
   "t_robots_ai"
  ]
 },
 {
  "category": "hidden",
  "desc": "",
  "group": "component",
  "icon": "icons/components__mini_fission_plant.png",
  "id": "c_fission_reactor",
  "name": "Mini Fission Plant",
  "power": 100,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Large",
  "desc": "Mounted Missile turret",
  "group": "component",
  "icon": "icons/components__Component_MissileLauncher_01_L.png",
  "id": "c_missile_turret",
  "name": "Missile Launcher",
  "power": -250,
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "ldframe": 5,
    "micropro": 5,
    "smallreactor": 5
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 4.0,
    "c_human_factory_robots": 8.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_power_units"
  ]
 },
 {
  "category": "hidden",
  "desc": "Powerful plasma lightning strike",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_monolith_lightning.png",
  "id": "c_monolith_lightning",
  "name": "Monolith Lightning",
  "power": -750,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Large",
  "desc": "Powerful plasma lightning strike",
  "group": "component",
  "icon": "icons/components__Component_Monolith_01_L.png",
  "id": "c_monolith_lightning_comp",
  "name": "Monolith Lightning Component",
  "power": -500,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "hdframe": 20,
    "shaped_obsidian": 15
   },
   "kind": "production",
   "producers": {
    "c_adv_alien_factory": 30.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_power21"
  ]
 },
 {
  "category": "hidden",
  "desc": "Imbued with acidic venom that damages metal",
  "group": "component",
  "icon": "icons/hidden__bug__integrated_mothika.png",
  "id": "c_mothika_attack",
  "name": "Mothika",
  "race": "virus",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Large",
  "desc": "Uploads data to orbital mainframe for tech research",
  "group": "component",
  "icon": "icons/components__Component_NexaSpire_01_L.png",
  "id": "c_alien_research_comp",
  "name": "Nexaspire Component",
  "power": -500,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "hdframe": 20,
    "shaped_obsidian": 10
   },
   "kind": "production",
   "producers": {
    "c_adv_alien_factory": 30.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_anomaly_technology"
  ]
 },
 {
  "category": "Small",
  "desc": "Energized attack",
  "group": "component",
  "icon": "icons/components__Component_Alien_Particle_Ripper.png",
  "id": "c_particle_ripper",
  "name": "Particle Ripper",
  "power": -150,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_plasma": 15,
    "shaped_obsidian": 15
   },
   "kind": "production",
   "producers": {
    "c_alien_factory": 7.0,
    "c_alien_factory_comp": 7.0,
    "c_alien_factory_robots": 20.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_exoskeletons"
  ]
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/components__int.png",
  "id": "c_phase_plant",
  "name": "Phase Plant",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Enables automatic transfer of inventory directly between units and buildings in range",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_phase_teleporter_3.png",
  "id": "c_alien_crane2",
  "name": "Phase Transporter",
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Enables automatic transfer of inventory directly between units and buildings in range",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_phase_teleporter_4.png",
  "id": "c_alien_crane3",
  "name": "Phase Transporter",
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Overloads a unit or building with phase power, causing it be teleported away",
  "group": "component",
  "icon": "icons/components__component_turret_01_l_Phase.png",
  "id": "c_turret_phaseflower",
  "name": "Phase Turret",
  "power": -125,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "alien_artifact": 1,
    "cpu": 1,
    "phase_leaf": 10
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 24.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_teleportation"
  ]
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/items__leaves_phase.png",
  "id": "c_turret_phaseflower_effect",
  "name": "Phase Turret Internal",
  "power": -100,
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Powerful and Penetrating Beam weapon. Limited effectiveness against air targets.",
  "group": "component",
  "icon": "icons/components__Component_PhotonBeam_01_M.png",
  "id": "c_photon_beam",
  "name": "Photon Beam",
  "power": -100,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_photon_cannon": 1,
    "crystal_powder": 5,
    "hdframe": 5,
    "icchip": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 1.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_power2"
  ]
 },
 {
  "category": "Medium",
  "desc": "Hyper-advanced turret",
  "group": "component",
  "icon": "icons/components__Component_PhotonCannon_01_M.png",
  "id": "c_photon_cannon",
  "name": "Photon Cannon",
  "power": -125,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_adv_portable_turret": 1,
    "hdframe": 5,
    "icchip": 5,
    "refined_crystal": 2
   },
   "kind": "production",
   "producers": {
    "c_assembler": 1.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_power12"
  ]
 },
 {
  "category": "hidden",
  "desc": "Energized attack",
  "group": "component",
  "icon": "icons/components__Component_AlienAttackIntegrated.png",
  "id": "c_plasma_shot",
  "name": "Plasma Blast",
  "power": -325,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Alien food production",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_plasma_bloom.png",
  "id": "c_alien_feeder",
  "name": "Plasma Bloom",
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Large",
  "desc": "Alien food production",
  "group": "component",
  "icon": "icons/components__Component_PlasmaBloom_01_M.png",
  "id": "c_plasma_bloom_comp",
  "name": "Plasma Bloom Component",
  "power": -150,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "hdframe": 20,
    "shaped_obsidian": 10
   },
   "kind": "production",
   "producers": {
    "c_adv_alien_factory": 30.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_energy_manipulation"
  ]
 },
 {
  "category": "Medium",
  "desc": "Plasma Cannon",
  "group": "component",
  "icon": "icons/components__Component_PlasmaCannon_01_M.png",
  "id": "c_plasma_cannon",
  "name": "Plasma Cannon",
  "power": -175,
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_plasma": 10,
    "c_photon_cannon": 1,
    "cpu": 5,
    "hdframe": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_particle_forge"
  ]
 },
 {
  "category": "hidden",
  "desc": "Energized attack",
  "group": "component",
  "icon": "icons/components__Component_AlienPlasmaSlicer.png",
  "id": "c_alien_mini_turret",
  "name": "Plasma Slicer",
  "power": -100,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Small",
  "desc": "Plasma Turret",
  "group": "component",
  "icon": "icons/components__Component_PlasmaTurret_01_S.png",
  "id": "c_plasma_turret",
  "name": "Plasma Turret",
  "power": -75,
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blightbar": 10,
    "c_portable_turret_red": 1,
    "hdframe": 2,
    "icchip": 3
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_blight_magnifier"
  ]
 },
 {
  "category": "Internal",
  "desc": "Expends fuel rods to produce power for the structures",
  "group": "component",
  "icon": "icons/components__portable_micro_reactor.png",
  "id": "c_micro_reactor",
  "name": "Portable Micro Reactor",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "smallreactor": 20,
    "steelblock": 10
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 20.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_human_faction_npc",
   "t_human_industry2",
   "t_human_tech_basic"
  ]
 },
 {
  "category": "Internal",
  "desc": "Creates or expands your logistics network with a small area, transferring power to nearby units and buildings. Produces no power on its own. Most useful on a moveable unit given its short range.",
  "group": "component",
  "icon": "icons/components__powerrelay.png",
  "id": "c_portable_relay",
  "name": "Portable Power Field",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal": 1,
    "metalbar": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 12.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_power0"
  ]
 },
 {
  "category": "Internal",
  "desc": "Short range detection of resources and other objects in the world. All conditions must be met.",
  "group": "component",
  "icon": "icons/components__portable_radar.png",
  "id": "c_portable_radar",
  "name": "Portable Radar",
  "power": -5,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1,
    "metalbar": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 6.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_signals1"
  ]
 },
 {
  "category": "Internal",
  "desc": "Energy shield - Uses power to charge a shield that mitigates up to <hl>60</> damage",
  "group": "component",
  "icon": "icons/components__portable_shieldgenerator_purple.png",
  "id": "c_shield_generator",
  "name": "Portable Shield Generator",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1,
    "energized_plate": 3,
    "silicon": 2
   },
   "kind": "production",
   "producers": {
    "c_assembler": 4.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_power10"
  ]
 },
 {
  "category": "Internal",
  "desc": "Enables automatic transfer of inventory directly between adjacent units and buildings",
  "group": "component",
  "icon": "icons/components__portable_transporter.png",
  "id": "c_portablecrane",
  "name": "Portable Transporter",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 5,
    "wire": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 10.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_signals3"
  ]
 },
 {
  "category": "Internal",
  "desc": "Transmits <hl>500</> power per second over a small area",
  "group": "component",
  "icon": "icons/components__powercell.png",
  "id": "c_power_cell",
  "name": "Power Cell",
  "power": 500,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "fused_electrodes": 10,
    "icchip": 10,
    "optic_cable": 10,
    "refined_crystal": 20
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 20.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_storage3"
  ]
 },
 {
  "category": "Large",
  "desc": "Produces an exceptional amount of power per second over a small area",
  "group": "component",
  "icon": "icons/components__component_powercore_01_l.png",
  "id": "c_power_core",
  "name": "Power Core",
  "power": 2000,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 20,
    "icchip": 5,
    "robot_datacube": 20
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 24.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_power5"
  ]
 },
 {
  "category": "Medium",
  "desc": "Creates or expands your logistics network, transferring power to nearby units and buildings. Produces no power on its own.",
  "group": "component",
  "icon": "icons/components__Component_PowerRelay_01_M.png",
  "id": "c_power_relay",
  "name": "Power Field",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_small_relay": 1,
    "energized_plate": 5,
    "wire": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 12.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_power1"
  ]
 },
 {
  "category": "hidden",
  "desc": "Transfers power to a single unit or building outside the logistics network",
  "group": "component",
  "icon": "icons/human__human_power_transmitter.png",
  "id": "c_internal_transmitter",
  "name": "Power Plant Transmitter",
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Transfers power to a single unit or building outside the logistics network",
  "group": "component",
  "icon": "icons/components__Component_PowerTransmitter_01_M.png",
  "id": "c_power_transmitter",
  "name": "Power Transmitter",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 2,
    "hdframe": 2,
    "wire": 10
   },
   "kind": "production",
   "producers": {
    "c_assembler": 5.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_power11"
  ]
 },
 {
  "category": "Small",
  "desc": "Produces continuous power over a small area",
  "group": "component",
  "icon": "icons/components__Component_PowerCell_01_S.png",
  "id": "c_power_unit",
  "name": "Power Unit",
  "power": 1000,
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "ldframe": 10,
    "micropro": 5,
    "smallreactor": 10
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 8.0,
    "c_human_factory_robots": 16.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_power_units"
  ]
 },
 {
  "category": "Internal",
  "desc": "Produces items to fill inventory",
  "group": "component",
  "icon": "icons/frame__replace.png",
  "id": "c_sandbox_producer",
  "name": "Producer",
  "race": "",
  "recipe": null,
  "size": "Internal",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Nexus point for drones, plasma crystal and worker production",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_pylon.png",
  "id": "c_alien_droneport",
  "name": "Production",
  "power": -25,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Giving form and function to Alien constructs",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_formation_crucible.png",
  "id": "c_alien_factory",
  "name": "Production",
  "power": -25,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "A small fabrication system able to process raw resources and simple components. Missing ingredients are available via register.",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_bloom_producer.png",
  "id": "c_bloom_producer",
  "name": "Production",
  "power": -150,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "The core of the heart structure",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_heart_shard.png",
  "id": "c_heart_factory",
  "name": "Production",
  "power": -25,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "A small fabrication system able to process raw resources and simple components. Missing ingredients are available via register.",
  "group": "component",
  "icon": "icons/components__human_aicenter.png",
  "id": "c_human_aicenter",
  "name": "Production",
  "power": -500,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Human Training and Mecha production facilities",
  "group": "component",
  "icon": "icons/components__human_barracks.png",
  "id": "c_human_barracks",
  "name": "Production",
  "power": -5000,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Primary exploration and production facilities",
  "group": "component",
  "icon": "icons/components__human_commandcenter.png",
  "id": "c_human_commandcenter",
  "name": "Production",
  "power": -500,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Blight analysis and supercomputing data facilities",
  "group": "component",
  "icon": "icons/components__human_datacomplex.png",
  "id": "c_human_datacomplex",
  "name": "Production",
  "power": -10000,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Factory production facilities",
  "group": "component",
  "icon": "icons/components__human_factory.png",
  "id": "c_human_factory",
  "name": "Production",
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Material processing facilities",
  "group": "component",
  "icon": "icons/components__human_refinery.png",
  "id": "c_human_refinery",
  "name": "Production",
  "power": -3000,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Aerospace production facilities",
  "group": "component",
  "icon": "icons/components__human_spaceport.png",
  "id": "c_human_spaceport",
  "name": "Production",
  "power": -5000,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Vehicle Factory production facilities",
  "group": "component",
  "icon": "icons/components__human_vehiclefactory.png",
  "id": "c_human_vehiclefactory",
  "name": "Production",
  "power": -6000,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Multifaceted hardware and equipment for researching enigmatic technologies",
  "group": "component",
  "icon": "icons/components__mission_human_aicenter.png",
  "id": "c_mission_human_aicenter",
  "name": "Production",
  "power": -500,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Re-materialize entities at the particle level created from anomaly particles",
  "group": "component",
  "icon": "icons/frame__building_3x3_pf.png",
  "id": "c_particle_forge",
  "name": "Production",
  "power": -15000,
  "race": "robot",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Restructuring of alien matter reshape and reform",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_reforming_pool.png",
  "id": "c_reforming_pool",
  "name": "Production",
  "power": -25,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Disruptive energy pulse released against an adjacent target",
  "group": "component",
  "icon": "icons/components__Component_PulseDisrupter_01_M.png",
  "id": "c_pulse_disrupter",
  "name": "Pulse Disruptor Attack",
  "power": -100,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_melee_pulse": 1,
    "hdframe": 5,
    "refined_crystal": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 1.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_power11"
  ]
 },
 {
  "category": "Medium",
  "desc": "Short range rapid-fire pulse lasers. Very effective against air targets.",
  "group": "component",
  "icon": "icons/components__Component_PulseLasers_01_M.png",
  "id": "c_pulselasers",
  "name": "Pulse Lasers",
  "power": -50,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_portable_turret": 1,
    "energized_plate": 6,
    "wire": 4
   },
   "kind": "production",
   "producers": {
    "c_assembler": 1.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_power1"
  ]
 },
 {
  "category": "hidden",
  "desc": "Energized attack",
  "group": "component",
  "icon": "icons/components__Component_AlienAttackIntegrated.png",
  "id": "c_alien_attack",
  "name": "Pulse Ripper",
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "Adapted alien technology that purifies a blighted area",
  "group": "component",
  "icon": "icons/components__grass_terraformer.png",
  "id": "c_terraformer",
  "name": "Purifying Terraformer",
  "power": -1000,
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blightbar": 10,
    "micropro": 10,
    "obsidian": 20
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_grass_terraformer"
  ]
 },
 {
  "category": "hidden",
  "desc": "Vehicle mounted sensor array",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_alien_broad_sensors.png",
  "id": "c_alien_sensor_wide",
  "name": "Radar",
  "power": -10,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Array of sensor and data processing equipment",
  "group": "component",
  "icon": "icons/components__radar_array.png",
  "id": "c_radar_array",
  "name": "Radar",
  "power": -250,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Vehicle mounted sensor array",
  "group": "component",
  "icon": "icons/hidden__integrated_radar_suite.png",
  "id": "c_radar_suite",
  "name": "Radar Suite",
  "power": -50,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "Allows remote reception and modification of logic",
  "group": "component",
  "icon": "icons/components__radio_receiver.png",
  "id": "c_radio_receiver",
  "name": "Radio Receiver",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1,
    "silicon": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 2.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_storage1"
  ]
 },
 {
  "category": "Internal",
  "desc": "Allows remote transmission of logic to Receiver Components",
  "group": "component",
  "icon": "icons/components__radio_transmitter.png",
  "id": "c_radio_transmitter",
  "name": "Radio Transmitter",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1,
    "silicon": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 2.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_storage1"
  ]
 },
 {
  "category": "Medium",
  "desc": "Electromagnetic force particle cannon. Limited effectiveness against air targets.",
  "group": "component",
  "icon": "icons/components__Component_Railgun_01_M.png",
  "id": "c_railgun",
  "name": "Railgun",
  "power": -250,
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_photon_beam": 1,
    "ldframe": 10,
    "micropro": 5,
    "smallreactor": 10
   },
   "kind": "production",
   "producers": {
    "c_human_factory_robots": 1.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_power_cores"
  ]
 },
 {
  "category": "Large",
  "desc": "Large re-simulation component",
  "group": "component",
  "icon": "icons/components__ResimulatorRobot_L.png",
  "id": "c_resimulator_large",
  "name": "Re-Simulator Component",
  "power": -2000,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 20,
    "crystal_powder": 20,
    "hdframe": 20,
    "silicon": 20
   },
   "kind": "production",
   "producers": {
    "c_assembler": 30.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_research1"
  ]
 },
 {
  "category": "Small",
  "desc": "Long-range recoilless rifle",
  "group": "component",
  "icon": "icons/human__human_light_cannon.png",
  "id": "c_light_cannon",
  "name": "Recoilless Rifle",
  "power": -50,
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumrod": 5,
    "aluminiumsheet": 5
   },
   "kind": "production",
   "producers": {
    "c_human_barracks": 4.0,
    "c_human_commandcenter": 16.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_human_faction_npc",
   "t_human_industry1"
  ]
 },
 {
  "category": "Medium",
  "desc": "Advanced production facility for advanced material production",
  "group": "component",
  "icon": "icons/components__Component_Refinery_01_M.png",
  "id": "c_refinery",
  "name": "Refinery",
  "power": -250,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_fabricator": 1,
    "circuit_board": 10,
    "energized_plate": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 24.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_research1"
  ]
 },
 {
  "category": "Internal",
  "desc": "Expands functionality of Re-Simulator, allowing basic synthesization of components with Alien units",
  "group": "component",
  "icon": "icons/components__resynthesizer_alien.png",
  "id": "c_alien_sc",
  "name": "Reformation Core",
  "power": -500,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_resimulator_core": 1,
    "energized_artifact": 10
   },
   "kind": "production",
   "producers": {
    "c_adv_alien_factory": 20.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_resim_tech"
  ]
 },
 {
  "category": "Large",
  "desc": "A component version of the Reforming Pool",
  "group": "component",
  "icon": "icons/components__Component_ReformingPool_01_L.png",
  "id": "c_reforming_pool_comp",
  "name": "Reforming Pool Component",
  "power": -200,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "alien_artifact": 1,
    "hdframe": 10,
    "shaped_obsidian": 15
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 30.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_anomaly_heart"
  ]
 },
 {
  "category": "Medium",
  "desc": "Allows repair of damaged units",
  "group": "component",
  "icon": "icons/components__Component_RepairPort_01_M.png",
  "id": "c_repairport",
  "name": "Repair Garage",
  "power": -10,
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumrod": 5,
    "engine": 1
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 4.0,
    "c_human_factory_robots": 8.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_humanproduction"
  ]
 },
 {
  "category": "Internal",
  "desc": "Can repair the unit or building it is equipped on",
  "group": "component",
  "icon": "icons/components__repairkit.png",
  "id": "c_repairkit",
  "name": "Repair Kit",
  "power": -10,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1,
    "crystal": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 10.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_signals3"
  ]
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/components__int.png",
  "id": "c_explorable_fix",
  "name": "Repair Required",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Allows repair of damaged units and buildings",
  "group": "component",
  "icon": "icons/components__Component_Repairer_01_M.png",
  "id": "c_repairer",
  "name": "Repairer",
  "power": -10,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 5,
    "reinforced_plate": 10
   },
   "kind": "production",
   "producers": {
    "c_assembler": 10.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_signals3"
  ]
 },
 {
  "category": "hidden",
  "desc": "Spires for gathering and processing information",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_alien_research.png",
  "id": "c_alien_research",
  "name": "Research",
  "power": -100,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Manipulates various resources into other resources. Usable inside the blight.",
  "group": "component",
  "icon": "icons/components__Component_Blight3.png",
  "id": "c_blight_converter",
  "name": "Resource Converter",
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_datacube": 1,
    "blightbar": 10,
    "micropro": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 12.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_blight_magnifier"
  ]
 },
 {
  "category": "hidden",
  "desc": "An integrated component capable of producing Runner Bots",
  "group": "component",
  "icon": "icons/hidden__carrier_factory.png",
  "id": "c_carrier_factory",
  "name": "Robot Factory",
  "power": -25,
  "race": "robot",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Large",
  "desc": "Robot configured hive for bug generation",
  "group": "component",
  "icon": "icons/components__Component_VirusDecomposer_01_L.png",
  "id": "c_virus_decomposer",
  "name": "Robot Hive",
  "power": -350,
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "bug_carapace": 20,
    "energized_plate": 5,
    "infected_circuit_board": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 10.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_robots_recycling"
  ]
 },
 {
  "category": "Medium",
  "desc": "Dedicated laboratory for robotics",
  "group": "component",
  "icon": "icons/components__component_roboticsfactory_01_m.png",
  "id": "c_robotics_factory",
  "name": "Robotics Assembler",
  "power": -150,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_fabricator": 1,
    "circuit_board": 5,
    "reinforced_plate": 10
   },
   "kind": "production",
   "producers": {
    "c_assembler": 4.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_robotics10"
  ]
 },
 {
  "category": "hidden",
  "desc": "",
  "group": "component",
  "icon": "icons/hidden__integrated_satellite_system.png",
  "id": "c_satellite",
  "name": "Satellite System",
  "race": "robot",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Imbued with acidic venom that damages metal",
  "group": "component",
  "icon": "icons/hidden__bug__integrated_gastarias.png",
  "id": "c_trilobyte_attack1",
  "name": "Scale Worm",
  "race": "virus",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "Short range detection of resources and other objects in the world",
  "group": "component",
  "icon": "icons/components__scout_radar.png",
  "id": "c_scout_radar",
  "name": "Scout Radar",
  "power": -5,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 6.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_robot_tech_basic",
   "t_robots_ai"
  ]
 },
 {
  "category": "Large",
  "desc": "Scans for entities beyond visual range",
  "group": "component",
  "icon": "icons/components__Component_SensorSpikeComRadar_01_M.png",
  "id": "c_sensor_spike_comp",
  "name": "Sensor Spike Component",
  "power": -10,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "hdframe": 20,
    "shaped_obsidian": 10
   },
   "kind": "production",
   "producers": {
    "c_adv_alien_factory": 30.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_anomaly_technology"
  ]
 },
 {
  "category": "hidden",
  "desc": "Vehicle mounted sensor array",
  "group": "component",
  "icon": "icons/components__alien_integrated_component.png",
  "id": "c_alien_sensor",
  "name": "Sensors",
  "power": -5,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Powerful condensed plasma beam",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_sentinel_ion_lance.png",
  "id": "c_sentinel_lance",
  "name": "Sentinel Ion Lance",
  "power": -400,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Large",
  "desc": "Powerful condensed plasma beam",
  "group": "component",
  "icon": "icons/components__Component_SentinelTurret_01_M.png",
  "id": "c_sentinel_lance_comp",
  "name": "Sentinel Ion Lance Turret",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "hdframe": 10,
    "shaped_obsidian": 15
   },
   "kind": "production",
   "producers": {
    "c_adv_alien_factory": 30.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_exoskeletons"
  ]
 },
 {
  "category": "Internal",
  "desc": "Designate locked inventory slots on this unit or building for dumping of excess items",
  "group": "component",
  "icon": "icons/components__shared_storage.png",
  "id": "c_shared_storage",
  "name": "Shared Storage",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 4.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_signals2"
  ]
 },
 {
  "category": "Internal",
  "desc": "Energy shield - Uses power to charge a shield that mitigates up to <hl>100</> damage",
  "group": "component",
  "icon": "icons/components__portable_shieldgenerator.png",
  "id": "c_shield_generator2",
  "name": "Shield Generator",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_shield_generator": 1,
    "cable": 2,
    "circuit_board": 1,
    "refined_crystal": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 6.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_power12"
  ]
 },
 {
  "category": "Internal",
  "desc": "Show text instead of the visual register",
  "group": "component",
  "icon": "icons/components__signpost.png",
  "id": "c_signpost",
  "name": "Sign Post",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 1.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_signals1"
  ]
 },
 {
  "category": "Internal",
  "desc": "Allow reading of the signal register from a specific unit or building",
  "group": "component",
  "icon": "icons/components__signal_reader.png",
  "id": "c_signal_reader",
  "name": "Signal Reader",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 1.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_signals1"
  ]
 },
 {
  "category": "Internal",
  "desc": "An empty socketable core that interfaces with the Re-Simulator. Useless by itself.",
  "group": "component",
  "icon": "icons/components__resimulator_core.png",
  "id": "c_resimulator_core",
  "name": "Simulation Core",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 10,
    "silica": 10
   },
   "kind": "production",
   "producers": {
    "c_data_analyzer": 30.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_research1"
  ]
 },
 {
  "category": "Small",
  "desc": "Allows repair of all damaged units and buildings in a radius",
  "group": "component",
  "icon": "icons/components__Component_Repairer_01_S_aoe.png",
  "id": "c_repairer_small_aoe",
  "name": "Small AOE Repairer",
  "power": -25,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_repairer": 1,
    "circuit_board": 5,
    "hdframe": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 10.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_storage1"
  ]
 },
 {
  "category": "Small",
  "desc": "A longer ranged small defensive turret",
  "group": "component",
  "icon": "icons/components__Component_AdvancedTurret_01_S.png",
  "id": "c_adv_portable_turret",
  "name": "Small Advanced Turret",
  "power": -25,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_portable_turret": 1,
    "circuit_board": 1,
    "energized_plate": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 5.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_power1"
  ]
 },
 {
  "category": "Small",
  "desc": "Rechargeable power cell",
  "group": "component",
  "icon": "icons/components__component_capacitor_01_s.png",
  "id": "c_small_battery",
  "name": "Small Battery",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1,
    "crystal": 10
   },
   "kind": "production",
   "producers": {
    "c_assembler": 12.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_power10"
  ]
 },
 {
  "category": "hidden",
  "desc": "Produces continuous power over a large area",
  "group": "component",
  "icon": "icons/components__fusion_reactor_small.png",
  "id": "c_small_fusion_reactor",
  "name": "Small Fusion Reactor",
  "power": 1000,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Small",
  "desc": "Increased structural integrity, adds 400 durability",
  "group": "component",
  "icon": "icons/components__Component_ModuleHealth_01_S.png",
  "id": "c_modulehealth_s",
  "name": "Small Health Module",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 5,
    "icchip": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 12.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_structures4"
  ]
 },
 {
  "category": "Small",
  "desc": "Increase unit movement speed by 50%",
  "group": "component",
  "icon": "icons/components__Component_ModuleSpeed_01_S.png",
  "id": "c_modulespeed_s",
  "name": "Small Movement Speed Module",
  "power": -10,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 5,
    "icchip": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 12.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_power2"
  ]
 },
 {
  "category": "Small",
  "desc": "Overclock component by 50%",
  "group": "component",
  "icon": "icons/components__Component_ModuleEfficiency_01_S.png",
  "id": "c_moduleefficiency_s",
  "name": "Small Overclocking Module",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 5,
    "icchip": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 12.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_power5"
  ]
 },
 {
  "category": "Small",
  "desc": "Creates or expands your logistics network, transferring power to nearby units and buildings. Produces no power on its own.",
  "group": "component",
  "icon": "icons/components__Component_PowerRelay_01_S.png",
  "id": "c_small_relay",
  "name": "Small Power Field",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1,
    "reinforced_plate": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 6.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_power0"
  ]
 },
 {
  "category": "Small",
  "desc": "Scans for entities beyond visual range",
  "group": "component",
  "icon": "icons/components__Component_Radar_01_S.png",
  "id": "c_small_radar",
  "name": "Small Radar",
  "power": -5,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_portable_radar": 1,
    "hdframe": 2,
    "optic_cable": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_defense2"
  ]
 },
 {
  "category": "Small",
  "desc": "Expands storage of Frame by <hl>4 slots</>",
  "group": "component",
  "icon": "icons/components__Component_Storage_01_S.png",
  "id": "c_small_storage",
  "name": "Small Storage",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1,
    "hdframe": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 4.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_storage1"
  ]
 },
 {
  "category": "Small",
  "desc": "Basic defensive turret",
  "group": "component",
  "icon": "icons/components__Component_StarterTurret_01_S.png",
  "id": "c_portable_turret",
  "name": "Small Turret",
  "power": -25,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1,
    "metalbar": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 3.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_robot_tech_basic",
   "t_robots_ai"
  ]
 },
 {
  "category": "Small",
  "desc": "Increase visibility range by 10",
  "group": "component",
  "icon": "icons/components__Component_ModuleVisibility_01_S.png",
  "id": "c_modulevisibility_s",
  "name": "Small Visibility Module",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 5,
    "icchip": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 12.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_defense2"
  ]
 },
 {
  "category": "Small",
  "desc": "Photovoltaic cell that supplies <hl>50</> power to your grid during daylight, with increased output throughout summer",
  "group": "component",
  "icon": "icons/components__Component_SolarPanel_01_S.png",
  "id": "c_solar_cell",
  "name": "Solar Cell",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 2,
    "crystal": 10
   },
   "kind": "production",
   "producers": {
    "c_assembler": 16.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_power10"
  ]
 },
 {
  "category": "Medium",
  "desc": "Solar Panel that generates <hl>300</> power throughout the day and <hl>100</> during the night, with increased output during summer",
  "group": "component",
  "icon": "icons/components__Component_SolarPanel_01_M.png",
  "id": "c_solar_panel",
  "name": "Solar Panel",
  "power": 100,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_solar_cell": 1,
    "hdframe": 5,
    "icchip": 1,
    "refined_crystal": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_power2"
  ]
 },
 {
  "category": "hidden",
  "desc": "A small fabrication system able to process raw resources and simple components. Missing ingredients are available via register.",
  "group": "component",
  "icon": "icons/human__human_space_elevator.png",
  "id": "c_space_elevator_factory",
  "name": "Space Elevator",
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Alien undetectability",
  "group": "component",
  "icon": "icons/components__alien_integrated_component.png",
  "id": "c_integrated_stealth",
  "name": "Stealth Ability",
  "power": -50,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Mounted Support Grenade Launcher",
  "group": "component",
  "icon": "icons/human__human_support_launcher.png",
  "id": "c_human_supportlauncher",
  "name": "Support Launcher",
  "power": -50,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "hidden",
  "desc": "Allow advanced synthesization of Alien and non Alien units",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_reformation_synthesizer.png",
  "id": "c_synthesis_pool",
  "name": "Synthesizer",
  "power": -500,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "A turret weapon for mounting on tanks",
  "group": "component",
  "icon": "icons/human__human_tank_turret_01.png",
  "id": "c_human_tank_turret",
  "name": "Tank Turret",
  "power": -150,
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "ceramictiles": 10,
    "polymer": 5,
    "smallreactor": 5
   },
   "kind": "production",
   "producers": {
    "c_human_vehiclefactory": 10.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_human_defense2",
   "t_human_faction_npc"
  ]
 },
 {
  "category": "hidden",
  "desc": "Transports units over a great distance. Interact with the teleporter to dock the unit you wish to teleport. Can only link and teleport to another teleporter.",
  "group": "component",
  "icon": "icons/hidden__alien__integrated_alien_teleporter.png",
  "id": "c_alien_teleporter",
  "name": "Teleporter",
  "power": -150,
  "race": "alien",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "Alien technology that extracts blight from the ground creating an area of blight",
  "group": "component",
  "icon": "icons/components__terraformer.png",
  "id": "c_blight_terraformer",
  "name": "Terraformer",
  "power": -250,
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blightbar": 10,
    "micropro": 10,
    "obsidian": 20
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_blight_terraformer"
  ]
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/frame__replace.png",
  "id": "c_testdummy_healer",
  "name": "Test Dummy Healer",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "Large",
  "desc": "The Simulator",
  "group": "component",
  "icon": "icons/components__alienbuilding_simulator_comp.png",
  "id": "c_the_simulator",
  "name": "The Simulator",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "rainbow_research": 50,
    "rainbowframe": 50
   },
   "kind": "production",
   "producers": {
    "c_adv_alien_factory": 30.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_simulator_robots"
  ]
 },
 {
  "category": "Large",
  "desc": "Special alien component for material transference",
  "group": "component",
  "icon": "icons/components__Component_TimeEgg_01_L.png",
  "id": "c_time_egg_transference_comp",
  "name": "Time Egg Component",
  "power": -250,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "hdframe": 20,
    "shaped_obsidian": 30
   },
   "kind": "production",
   "producers": {
    "c_adv_alien_factory": 30.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_anomaly_technology"
  ]
 },
 {
  "category": "hidden",
  "desc": "Imbued with acidic venom that damages metal",
  "group": "component",
  "icon": "icons/hidden__bug__integrated_trilobite.png",
  "id": "c_trilobyte_attack",
  "name": "Trilobyte Attack",
  "race": "virus",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "consumes components into silica and infected circuit boards",
  "group": "component",
  "icon": "icons/components__int.png",
  "id": "c_trilobyte_consume",
  "name": "Trilobyte Consume",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Medium sized turret with good damage and range",
  "group": "component",
  "icon": "icons/components__component_standardTurret_01_m.png",
  "id": "c_turret",
  "name": "Turret",
  "power": -50,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_adv_portable_turret": 1,
    "hdframe": 5,
    "wire": 10
   },
   "kind": "production",
   "producers": {
    "c_assembler": 1.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_power12"
  ]
 },
 {
  "category": "Small",
  "desc": "Short-range twin-autocannons. Effective against air targets.",
  "group": "component",
  "icon": "icons/components__Component_TwinTurret_01_S.png",
  "id": "c_twin_autocannons",
  "name": "Twin Autocannons",
  "power": -50,
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumrod": 5,
    "c_pulselasers": 1,
    "smallreactor": 2,
    "transformer": 2
   },
   "kind": "production",
   "producers": {
    "c_human_factory_robots": 1.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_humanproduction"
  ]
 },
 {
  "category": "Internal",
  "desc": "Teleport jump short distances",
  "group": "component",
  "icon": "icons/components__alien_portable_teleporter.png",
  "id": "c_portable_teleporter",
  "name": "Unit Displacer",
  "power": -100,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "cpu": 1,
    "obsidian_brick": 5,
    "phase_leaf": 2
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 8.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_phase"
  ]
 },
 {
  "category": "Large",
  "desc": "Transports units over a great distance. Interact with the teleporter to dock the unit you wish to teleport. Can only link and teleport to another teleporter.",
  "group": "component",
  "icon": "icons/components__Component_UnitTeleporter_01_L.png",
  "id": "c_unit_teleport",
  "name": "Unit Teleporter",
  "power": -150,
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "cpu": 10,
    "hdframe": 20,
    "obsidian_brick": 20,
    "phase_leaf": 10
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 16.0
   }
  },
  "size": "Large",
  "stack": 1,
  "techs": [
   "t_teleportation"
  ]
 },
 {
  "category": "hidden",
  "desc": "Human Orbital Comm-Link",
  "group": "component",
  "icon": "icons/components__human_science.png",
  "id": "c_human_science",
  "name": "Uplink",
  "power": -2500,
  "race": "human",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Uploads data to orbital mainframe for tech research",
  "group": "component",
  "icon": "icons/components__Component_Uplink_01_M.png",
  "id": "c_uplink",
  "name": "Uplink",
  "power": -100,
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1,
    "metalbar": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 4.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_robot_tech_basic",
   "t_robots_ai"
  ]
 },
 {
  "category": "Small",
  "desc": "Strong energy pulse containing the virus released against adjacent targets",
  "group": "component",
  "icon": "icons/components__Component_ViralPulse_01_S.png",
  "id": "c_viral_pulse",
  "name": "Viral Pulse Attack",
  "power": -75,
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_pulse_disrupter": 1,
    "hdframe": 5,
    "infected_circuit_board": 2
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_storage3"
  ]
 },
 {
  "category": "Small",
  "desc": "Virus turret",
  "group": "component",
  "icon": "icons/components__Component_StarterTurret_Green_01_S.png",
  "id": "c_portable_turret_green",
  "name": "Viral Turret",
  "power": -50,
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_portable_turret": 1,
    "infected_circuit_board": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 3.0
   }
  },
  "size": "Small",
  "stack": 1,
  "techs": [
   "t_robots_virus_cryto"
  ]
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/textures__tech__virus.png",
  "id": "c_virus",
  "name": "Virus",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "Protection from the virus for nearby units and buildings",
  "group": "component",
  "icon": "icons/components__virus_cure.png",
  "id": "c_virus_cure",
  "name": "Virus Cure",
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "bug_carapace": 5,
    "reinforced_plate": 2
   },
   "kind": "production",
   "producers": {
    "c_assembler": 8.0,
    "c_human_factory": 12.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_robots_virus_cure"
  ]
 },
 {
  "category": "Medium",
  "desc": "Destabilizes Obsidian using viral pattern",
  "group": "component",
  "icon": "icons/components__Component_Virus4.png",
  "id": "c_virus_destabilizer",
  "name": "Virus Destabilizer",
  "power": -25,
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_virus_bitlock": 1,
    "hdframe": 5,
    "obsidian_infected": 3
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_robots_virus_bugs"
  ]
 },
 {
  "category": "Medium",
  "desc": "Spawn a resource into existence using a Virus hacked duplication glitch instigated from an alternate simulation",
  "group": "component",
  "icon": "icons/components__Component_Virus1.png",
  "id": "c_virus_duplicator",
  "name": "Virus Duplicator",
  "power": -1000,
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 5,
    "infected_circuit_board": 10,
    "obsidian_infected": 3
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 40.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_robots_antivirus"
  ]
 },
 {
  "category": "hidden",
  "desc": "Manipulates various resources into other resources",
  "group": "component",
  "icon": "icons/hidden__bug__integrated_ravager_virus_infector.png",
  "id": "c_ravager_virus_converter",
  "name": "Virus Infector",
  "race": "virus",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Internal",
  "desc": "Manipulates various resources into other resources",
  "group": "component",
  "icon": "icons/components__virus_infector.png",
  "id": "c_virus_converter",
  "name": "Virus Infector",
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 5,
    "infected_circuit_board": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_robots_virus_bugs"
  ]
 },
 {
  "category": "Internal",
  "desc": "",
  "group": "component",
  "icon": "icons/frame__replace.png",
  "id": "c_virus_entity_holder",
  "name": "Virus Possessor",
  "race": "",
  "recipe": null,
  "size": "",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Temporarily glitch a unit or building into a bug and take control of it for a limited time",
  "group": "component",
  "icon": "icons/components__Component_VirusDestabilizer_01_M.png",
  "id": "c_virus_possessor",
  "name": "Virus Possessor",
  "power": -500,
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 10,
    "infected_circuit_board": 10,
    "obsidian_infected": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_robots_virus_possession"
  ]
 },
 {
  "category": "Internal",
  "desc": "Protects from receiving the virus and removes any viruses when equipped",
  "group": "component",
  "icon": "icons/components__virus_protection.png",
  "id": "c_virus_protection",
  "name": "Virus Protection",
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "infected_circuit_board": 1,
    "reinforced_plate": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 8.0,
    "c_human_factory": 12.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_robotics_virus_discovery"
  ]
 },
 {
  "category": "Medium",
  "desc": "Virus Turret with virus beam transmission",
  "group": "component",
  "icon": "icons/components__Component_VirusRay_01_M.png",
  "id": "c_virus_jamming",
  "name": "Virus Ray",
  "power": -125,
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_portable_turret_green": 1,
    "hdframe": 5,
    "infected_circuit_board": 3
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 6.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_robots_virus_jamming"
  ]
 },
 {
  "category": "Internal",
  "desc": "Connects Virus instances into Re-Simulator world stability",
  "group": "component",
  "icon": "icons/components__resimulator_virus.png",
  "id": "c_virus_ac",
  "name": "Virus Simulation Core",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_resimulator_core": 1,
    "virus_source_code": 3
   },
   "kind": "production",
   "producers": {
    "c_data_analyzer": 40.0,
    "c_human_aicenter": 16.0,
    "c_mission_human_aicenter": 20.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_robots_antivirus"
  ]
 },
 {
  "category": "Internal",
  "desc": "Anchors a Warp Gate destination to a unit location",
  "group": "component",
  "icon": "icons/components__component_virusanchor_01_i.png",
  "id": "c_warp_anchor",
  "name": "Warp Anchor",
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 2,
    "obsidian_infected": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 40.0
   }
  },
  "size": "Internal",
  "stack": 1,
  "techs": [
   "t_robots_virus_bug_attacks"
  ]
 },
 {
  "category": "Medium",
  "desc": "Warp temporarily to another place",
  "group": "component",
  "icon": "icons/components__Component_VirusPosessor_01_M.png",
  "id": "c_warp_bridge",
  "name": "Warp Bridge",
  "power": -1000,
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 20,
    "infected_circuit_board": 20
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 40.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_robots_virus_bug_attacks"
  ]
 },
 {
  "category": "hidden",
  "desc": "Imbued with acidic venom that damages metal",
  "group": "component",
  "icon": "icons/hidden__bug__integrated_wasp_dive_attack.png",
  "id": "c_wasp_attack1",
  "name": "Wasp Dive Attack",
  "race": "virus",
  "recipe": null,
  "size": "Hidden",
  "stack": 1
 },
 {
  "category": "Medium",
  "desc": "Constant <hl>50</> power generation per second, <hl>100</> when located on the plateau",
  "group": "component",
  "icon": "icons/components__Component_WindTurbine_01_M.png",
  "id": "c_wind_turbine",
  "name": "Wind Turbine",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 3,
    "energized_plate": 6,
    "wire": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 20.0
   }
  },
  "size": "Medium",
  "stack": 1,
  "techs": [
   "t_power1"
  ]
 },
 {
  "builtin": [
   "c_fission_reactor",
   "c_human_explorer_slot2",
   "c_human_small_scanner",
   "c_integrated_blight_shield",
   "c_intel_extractor",
   "c_mission_human_docker"
  ],
  "category": "bot",
  "desc": "Advanced rover with a hi-tech data acquisition and transfer suite",
  "group": "frame",
  "health": 500,
  "icon": "icons/human__human_ai_explorer_02.png",
  "id": "f_human_AI_explorer",
  "name": "AI Explorer",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_micro_reactor": 1,
    "polymer": 20,
    "transformer": 5
   },
   "kind": "production",
   "producers": {
    "c_human_vehiclefactory": 20.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 5,
   "virus": 3
  },
  "sockets": {
   "Internal": 4
  },
  "techs": [
   "t_human_comm2",
   "t_human_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_satellite_launcher"
  ],
  "category": "building",
  "desc": "This structure allows for the construction and launching of satellites capable of operating in space.",
  "group": "frame",
  "health": 1000,
  "icon": "icons/frame__Building_Amac_01_XL.png",
  "id": "f_amac",
  "name": "AMAC",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 10,
    "ldframe": 10,
    "micropro": 10,
    "smallreactor": 10
   },
   "kind": "construction",
   "seconds": 70.0
  },
  "size": "Special",
  "slots": {
   "storage": 4
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_satellites"
  ]
 },
 {
  "category": "other",
  "desc": "",
  "group": "frame",
  "icon": "icons/human__Human_Foundations_3.png",
  "id": "f_human_foundation_adv",
  "name": "Advanced Human Foundation",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "steelblock": 5
   },
   "kind": "construction",
   "seconds": 1.0
  },
  "size": "Foundation",
  "techs": [
   "t_human_faction_npc",
   "t_human_industry2"
  ]
 },
 {
  "builtin": [
   "c_adv_miner"
  ],
  "category": "bot",
  "desc": "",
  "group": "frame",
  "health": 5,
  "icon": "icons/frame__drone_miner_b.png",
  "id": "f_drone_adv_miner",
  "name": "Advanced Miner Drone",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "engine": 1,
    "ldframe": 10,
    "micropro": 5
   },
   "kind": "production",
   "producers": {
    "c_drone_comp": 24.0,
    "c_drone_launcher": 16.0,
    "c_drone_port": 24.0,
    "c_robotics_factory": 20.0
   }
  },
  "size": "Drone",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_storage2"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "icon": "icons/values__alien.png",
  "id": "f_alien_explorable",
  "name": "Alien Explorable",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal": 10,
    "obsidian": 20
   },
   "kind": "construction",
   "seconds": 60.0
  },
  "size": "",
  "slots": {
   "storage": 6
  }
 },
 {
  "builtin": [
   "c_alien_field",
   "c_alien_powercore",
   "c_observer_eye"
  ],
  "category": "building",
  "desc": "Alien structure capable of scanning wide areas and detecting anomalies",
  "group": "frame",
  "health": 1000,
  "icon": "icons/alien__alienbuilding_observer.png",
  "id": "f_alien_observer",
  "name": "Alien Observer",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 20,
    "crystalized_obsidian": 20,
    "energized_artifact": 1
   },
   "kind": "construction",
   "seconds": 40.0
  },
  "size": "Alien",
  "slots": {
   "anomaly": 1,
   "storage": 3
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_command2",
   "t_alien_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_alien_powercore",
   "c_integrated_teleporter",
   "c_plasma_shot"
  ],
  "category": "bot",
  "desc": "An Alien combat unit with integrated teleportation",
  "group": "frame",
  "health": 700,
  "icon": "icons/alien__alienunit_pincer.png",
  "id": "f_alien_pincer",
  "name": "Alien Pincer",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "shaped_obsidian": 20
   },
   "kind": "production",
   "producers": {
    "c_alien_factory": 24.0,
    "c_alien_factory_comp": 40.0
   }
  },
  "size": "Unit",
  "slots": {
   "anomaly": 1,
   "storage": 2
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_extractor",
   "t_alien_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_alien_mini_turret",
   "c_alien_powercore",
   "c_alien_sensor",
   "c_integrated_stealth"
  ],
  "category": "bot",
  "desc": "Advanced unit with sensor array and stealth capability",
  "group": "frame",
  "health": 450,
  "icon": "icons/alien__alienunit_scout_a.png",
  "id": "f_alien_scout",
  "name": "Alien Scout",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "shaped_obsidian": 15
   },
   "kind": "production",
   "producers": {
    "c_alien_factory": 12.0,
    "c_alien_factory_comp": 20.0,
    "c_heart_factory": 24.0
   }
  },
  "size": "Unit",
  "slots": {
   "anomaly": 1,
   "storage": 3
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_alien_extractor",
   "t_alien_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_alien_powercore"
  ],
  "category": "bot",
  "desc": "An Alien vehicle for transporting items and units",
  "group": "frame",
  "health": 400,
  "icon": "icons/alien__alienunit_transport_a.png",
  "id": "f_alien_transport",
  "name": "Alien Transport",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "shaped_obsidian": 15
   },
   "kind": "production",
   "producers": {
    "c_alien_factory": 24.0,
    "c_alien_factory_comp": 40.0
   }
  },
  "size": "Unit",
  "slots": {
   "anomaly": 1,
   "garage": 5,
   "storage": 12
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_faction_npc",
   "t_alien_producer"
  ]
 },
 {
  "builtin": [
   "c_alien_core",
   "c_alien_crane3"
  ],
  "category": "bot",
  "desc": "Basic Alien unit",
  "group": "frame",
  "health": 100,
  "icon": "icons/alien__alienunit_worker_a.png",
  "id": "f_alien_worker",
  "name": "Alien Worker",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "anomaly_cluster": 1,
    "blight_plasma": 20
   },
   "kind": "production",
   "producers": {
    "c_alien_droneport": 32.0,
    "c_heart_factory": 24.0
   }
  },
  "size": "Unit",
  "slots": {
   "anomaly": 1,
   "storage": 2
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_faction_npc",
   "t_alien_feeder",
   "t_alien_tech_basic"
  ]
 },
 {
  "builtin": [
   "c_human_barracks",
   "c_integrated_micro_reactor"
  ],
  "category": "building",
  "desc": "The Barracks handles both the training of Human operators and Mech production",
  "group": "frame",
  "health": 800,
  "icon": "icons/human__Human_Building_2x2_Barracks.png",
  "id": "f_human_barracks",
  "name": "Barracks",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "concreteslab": 20,
    "gearbox": 5,
    "steelblock": 20
   },
   "kind": "construction",
   "seconds": 30.0
  },
  "size": "Human",
  "slots": {
   "storage": 8
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_human_defense1",
   "t_human_faction_npc"
  ]
 },
 {
  "category": "other",
  "desc": "",
  "group": "frame",
  "icon": "icons/human__Human_Foundations_00.png",
  "id": "f_human_foundation_basic",
  "name": "Basic Human Foundation",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "concreteslab": 1
   },
   "kind": "construction",
   "seconds": 1.0
  },
  "size": "Foundation",
  "techs": [
   "t_human_faction_npc",
   "t_human_industry1"
  ]
 },
 {
  "builtin": [
   "c_internal_crane1"
  ],
  "category": "building",
  "desc": "A position marker in the world with item transfer ability",
  "group": "frame",
  "health": 1,
  "icon": "icons/frame__deployment_beacon.png",
  "id": "f_beacon",
  "name": "Beacon",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "beacon_frame": 1
   },
   "kind": "construction",
   "seconds": 1.0
  },
  "size": "Other",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_signals2"
  ]
 },
 {
  "builtin": [
   "c_human_blight_extractor",
   "c_human_datacomplex",
   "c_integrated_micro_reactor"
  ],
  "category": "building",
  "desc": "Allows extraction and research of the blight.",
  "group": "frame",
  "health": 750,
  "icon": "icons/human__Human_Building_5x5_BlightResearch.png",
  "id": "f_human_datacomplex",
  "name": "Blight Complex",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "concreteslab": 50,
    "smallreactor": 5,
    "steelblock": 50
   },
   "kind": "construction",
   "seconds": 70.0
  },
  "size": "Human",
  "slots": {
   "gas": 3,
   "storage": 8,
   "virus": 3
  },
  "sockets": {
   "Internal": 3
  },
  "techs": [
   "t_human_comm2",
   "t_human_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_alien_powercore",
   "c_alien_powergenerator"
  ],
  "category": "bot",
  "desc": "Alien mass power generator",
  "group": "frame",
  "health": 800,
  "icon": "icons/alien__alienbuilding_powergenerator.png",
  "id": "f_alien_powergenerator",
  "name": "Blight Power Nova",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "plasma_crystal": 15,
    "shaped_obsidian": 30
   },
   "kind": "production",
   "producers": {
    "c_alien_factory": 40.0,
    "c_alien_factory_comp": 60.0,
    "c_heart_factory": 32.0
   }
  },
  "size": "Alien",
  "slots": {
   "anomaly": 2,
   "storage": 4
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_faction_npc",
   "t_alien_producer"
  ]
 },
 {
  "category": "building",
  "desc": "Blight energy barrier",
  "group": "frame",
  "health": 1000,
  "icon": "icons/frame__Building_Wall_c.png",
  "id": "f_wall_bli",
  "name": "Blight Wall",
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 2,
    "hdframe": 2
   },
   "kind": "construction",
   "seconds": 10.0
  },
  "size": "Wall",
  "techs": [
   "t_blight_plasma"
  ]
 },
 {
  "category": "other",
  "desc": "The ground foundation that gives a speed boost",
  "group": "frame",
  "health": 1,
  "icon": "icons/human__Human_Foundations_05.png",
  "id": "f_human_foundation5",
  "name": "Blue Markings",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "concreteslab": 3
   },
   "kind": "construction",
   "seconds": 1.0
  },
  "size": "Foundation",
  "techs": [
   "t_human_comm3",
   "t_human_faction_npc"
  ]
 },
 {
  "category": "building",
  "desc": "Can support a Large Component but lacks an inventory space",
  "group": "frame",
  "health": 100,
  "icon": "icons/frame__Building_1x1_B.png",
  "id": "f_building1x1b",
  "name": "Building 1x1 (1L)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 4,
    "hdframe": 5
   },
   "kind": "construction",
   "seconds": 10.0
  },
  "size": "Large",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 2,
   "Large": 1
  },
  "techs": [
   "t_structures2"
  ]
 },
 {
  "category": "building",
  "desc": "Sacrifices Inventory Space to be able to support a Medium Component",
  "group": "frame",
  "health": 100,
  "icon": "icons/frame__Building_1x1_A.png",
  "id": "f_building1x1a",
  "name": "Building 1x1 (1M)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 2,
    "reinforced_plate": 5
   },
   "kind": "construction",
   "seconds": 9.0
  },
  "size": "Medium",
  "slots": {
   "storage": 2
  },
  "sockets": {
   "Internal": 2,
   "Medium": 1
  },
  "techs": [
   "t_robotics10"
  ]
 },
 {
  "category": "building",
  "desc": "Basic 1x1 Building with Good Inventory space, but supports only one Small Component",
  "group": "frame",
  "health": 100,
  "icon": "icons/frame__building_1x1_d.png",
  "id": "f_building1x1d",
  "name": "Building 1x1 (1S)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal": 5,
    "metalbar": 10
   },
   "kind": "construction",
   "seconds": 7.0
  },
  "size": "Small",
  "slots": {
   "storage": 4
  },
  "sockets": {
   "Internal": 2,
   "Small": 1
  },
  "techs": [
   "t_robot_tech_basic",
   "t_robots_ai"
  ]
 },
 {
  "category": "building",
  "desc": "Provides a second Small Component Slot at the expense of Inventory Space",
  "group": "frame",
  "health": 100,
  "icon": "icons/frame__building_1x1_c.png",
  "id": "f_building1x1c",
  "name": "Building 1x1 (2S)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 2,
    "metalplate": 15
   },
   "kind": "construction",
   "seconds": 9.0
  },
  "size": "Small",
  "slots": {
   "storage": 2
  },
  "sockets": {
   "Internal": 2,
   "Small": 2
  },
  "techs": [
   "t_structures1"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 250,
  "icon": "icons/frame__building_2x1_d.png",
  "id": "f_building2x1d",
  "name": "Building 1x2 (1M)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "fused_electrodes": 5,
    "hdframe": 5,
    "icchip": 2
   },
   "kind": "construction",
   "seconds": 14.0
  },
  "size": "Medium",
  "slots": {
   "storage": 24
  },
  "sockets": {
   "Internal": 2,
   "Medium": 1
  },
  "techs": [
   "t_storage3"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 250,
  "icon": "icons/frame__building_2x1_g.png",
  "id": "f_building2x1g",
  "name": "Building 1x2 (1M)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 3,
    "metalbar": 12,
    "metalplate": 12
   },
   "kind": "construction",
   "seconds": 10.0
  },
  "size": "Medium",
  "slots": {
   "storage": 4
  },
  "sockets": {
   "Internal": 3,
   "Medium": 1
  },
  "techs": [
   "t_robot_tech_basic",
   "t_robots_ai"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 400,
  "icon": "icons/frame__building_2x1_b.png",
  "id": "f_building2x1b",
  "name": "Building 1x2 (1M1L)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_plate": 4,
    "hdframe": 5,
    "icchip": 1
   },
   "kind": "construction",
   "seconds": 14.0
  },
  "size": "Large",
  "slots": {
   "storage": 4
  },
  "sockets": {
   "Internal": 2,
   "Large": 1,
   "Medium": 1
  },
  "techs": [
   "t_structures4"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 300,
  "icon": "icons/frame__building_2x1_f.png",
  "id": "f_building2x1f",
  "name": "Building 1x2 (1M1S)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 2,
    "metalbar": 20,
    "metalplate": 20
   },
   "kind": "construction",
   "seconds": 12.0
  },
  "size": "Medium",
  "slots": {
   "storage": 4
  },
  "sockets": {
   "Internal": 2,
   "Medium": 1,
   "Small": 1
  },
  "techs": [
   "t_structures1"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 400,
  "icon": "icons/frame__building_2x1_a.png",
  "id": "f_building2x1a",
  "name": "Building 1x2 (2M)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 4,
    "reinforced_plate": 30
   },
   "kind": "construction",
   "seconds": 14.0
  },
  "size": "Medium",
  "slots": {
   "storage": 4
  },
  "sockets": {
   "Internal": 4,
   "Medium": 2
  },
  "techs": [
   "t_robotics10"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 600,
  "icon": "icons/frame__building_2x1_c.png",
  "id": "f_building2x1c",
  "name": "Building 1x2 (2M)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 4,
    "refined_crystal": 5
   },
   "kind": "construction",
   "seconds": 16.0
  },
  "size": "Medium",
  "slots": {
   "storage": 8
  },
  "sockets": {
   "Internal": 4,
   "Medium": 2
  },
  "techs": [
   "t_structures2"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 600,
  "icon": "icons/frame__building_2x1_e.png",
  "id": "f_building2x1e",
  "name": "Building 1x2 (2S1M)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 4,
    "refined_crystal": 6
   },
   "kind": "construction",
   "seconds": 16.0
  },
  "size": "Medium",
  "slots": {
   "storage": 8
  },
  "sockets": {
   "Internal": 2,
   "Medium": 1,
   "Small": 2
  },
  "techs": [
   "t_structures2"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 1000,
  "icon": "icons/frame__building_2x2_e.png",
  "id": "f_building2x2e",
  "name": "Building 2x2 (1M3S)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "fused_electrodes": 7,
    "hdframe": 5,
    "icchip": 3
   },
   "kind": "construction",
   "seconds": 24.0
  },
  "size": "Medium",
  "slots": {
   "storage": 12
  },
  "sockets": {
   "Internal": 3,
   "Medium": 1,
   "Small": 3
  },
  "techs": [
   "t_structures5"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 700,
  "icon": "icons/frame__building_2x2_F.png",
  "id": "f_building2x2f",
  "name": "Building 2x2 (2M)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 4,
    "energized_plate": 8
   },
   "kind": "construction",
   "seconds": 16.0
  },
  "size": "Medium",
  "slots": {
   "storage": 8
  },
  "sockets": {
   "Internal": 2,
   "Medium": 2
  },
  "techs": [
   "t_robotics0"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 800,
  "icon": "icons/frame__Building_2x2_A.png",
  "id": "f_building2x2a",
  "name": "Building 2x2 (2M1L)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_plate": 8,
    "hdframe": 5,
    "icchip": 2
   },
   "kind": "construction",
   "seconds": 18.0
  },
  "size": "Large",
  "slots": {
   "storage": 12
  },
  "sockets": {
   "Internal": 3,
   "Large": 1,
   "Medium": 2
  },
  "techs": [
   "t_structures4"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 1000,
  "icon": "icons/frame__building_2x2_c.png",
  "id": "f_building2x2c",
  "name": "Building 2x2 (2M1L)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "fused_electrodes": 10,
    "hdframe": 10,
    "icchip": 2
   },
   "kind": "construction",
   "seconds": 24.0
  },
  "size": "Large",
  "slots": {
   "storage": 16
  },
  "sockets": {
   "Internal": 3,
   "Large": 1,
   "Medium": 2
  },
  "techs": [
   "t_robotics3"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 1000,
  "icon": "icons/frame__building_2x2_d.png",
  "id": "f_building2x2d",
  "name": "Building 2x2 (2M1L)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "fused_electrodes": 8,
    "hdframe": 5,
    "icchip": 2
   },
   "kind": "construction",
   "seconds": 30.0
  },
  "size": "Large",
  "slots": {
   "storage": 12
  },
  "sockets": {
   "Internal": 3,
   "Large": 1,
   "Medium": 2
  },
  "techs": [
   "t_structures5"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 700,
  "icon": "icons/frame__Building_2x2_B.png",
  "id": "f_building2x2b",
  "name": "Building 2x2 (3M)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_plate": 12,
    "icchip": 2
   },
   "kind": "construction",
   "seconds": 18.0
  },
  "size": "Medium",
  "slots": {
   "storage": 6
  },
  "sockets": {
   "Internal": 3,
   "Medium": 3
  },
  "techs": [
   "t_structures4"
  ]
 },
 {
  "builtin": [
   "c_integrated_cell"
  ],
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 800,
  "icon": "icons/frame__building_3x2_B.png",
  "id": "f_building3x2b",
  "name": "Building 2x3 (2M2S)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 10,
    "icchip": 10,
    "refined_crystal": 5
   },
   "kind": "construction",
   "seconds": 24.0
  },
  "size": "Medium",
  "slots": {
   "storage": 8
  },
  "sockets": {
   "Internal": 3,
   "Medium": 2,
   "Small": 2
  },
  "techs": [
   "t_structures4"
  ]
 },
 {
  "builtin": [
   "c_integrated_power_cell"
  ],
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 1200,
  "icon": "icons/frame__building_3x2_a.png",
  "id": "f_building3x2a",
  "name": "Building 3x2 (1L3M)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "fused_electrodes": 20,
    "icchip": 10,
    "optic_cable": 20,
    "uframe": 15
   },
   "kind": "construction",
   "seconds": 50.0
  },
  "size": "Large",
  "slots": {
   "storage": 12
  },
  "sockets": {
   "Internal": 4,
   "Large": 1,
   "Medium": 3
  },
  "techs": [
   "t_robotics3"
  ]
 },
 {
  "builtin": [
   "c_bunker_repair_2",
   "c_human_autocannons",
   "c_human_repairkit",
   "c_integrated_micro_reactor",
   "c_internal_field"
  ],
  "category": "building",
  "desc": "Hardened structure equipped with mounted autocannons and advanced network integration. Unit garages provide repairs.",
  "group": "frame",
  "health": 1000,
  "icon": "icons/human__human_building_bunker_01.png",
  "id": "f_human_bunker",
  "name": "Bunker",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "concreteslab": 10,
    "steelblock": 10
   },
   "kind": "construction",
   "seconds": 16.0
  },
  "size": "Human",
  "slots": {
   "storage": 2
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_human_defense1",
   "t_human_faction_npc",
   "t_human_tech_basic"
  ]
 },
 {
  "category": "bot",
  "desc": "A fast human operator Mech for short range transportation",
  "group": "frame",
  "health": 100,
  "icon": "icons/human__Human_CarrierMech.png",
  "id": "f_human_carrier",
  "name": "Carrier",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumrod": 4,
    "aluminiumsheet": 4
   },
   "kind": "production",
   "producers": {
    "c_human_barracks": 6.0,
    "c_human_commandcenter": 30.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 2
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_human_defense2",
   "t_human_faction_npc",
   "t_human_tech_basic"
  ]
 },
 {
  "builtin": [
   "c_deployment",
   "c_higrade_capacitor"
  ],
  "category": "bot",
  "desc": "",
  "group": "frame",
  "health": 400,
  "icon": "icons/frame__bot_2m_ad.png",
  "id": "f_bot_2m_as",
  "name": "Command Center",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "fused_electrodes": 20,
    "icchip": 10,
    "uframe": 20
   },
   "kind": "production",
   "producers": {
    "c_robotics_factory": 16.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 8
  },
  "sockets": {
   "Internal": 2,
   "Medium": 2
  },
  "techs": [
   "t_robotics4"
  ]
 },
 {
  "builtin": [
   "c_human_commandcenter",
   "c_small_fusion_reactor"
  ],
  "category": "building",
  "desc": "Command structure with a range of basic functions supporting establishment of base of operations",
  "group": "frame",
  "health": 800,
  "icon": "icons/human__Human_Building_3x3_CommandHQ.png",
  "id": "f_human_commandcenter",
  "name": "Command HQ",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "concreteslab": 30,
    "polymer": 30,
    "smallreactor": 30
   },
   "kind": "construction",
   "seconds": 48.0
  },
  "size": "Human",
  "slots": {
   "storage": 16
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_human_faction_npc",
   "t_human_industry3"
  ]
 },
 {
  "builtin": [
   "c_admin_shell",
   "c_alien_field",
   "c_alien_powercore"
  ],
  "category": "building",
  "desc": "Alien simulation interface structure",
  "group": "frame",
  "health": 700,
  "icon": "icons/alien__alienbuilding_console.png",
  "id": "f_alien_console",
  "name": "Console",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystalized_obsidian": 20,
    "energized_artifact": 1,
    "plasma_crystal": 10
   },
   "kind": "construction",
   "seconds": 50.0
  },
  "size": "Alien",
  "slots": {
   "anomaly": 1,
   "storage": 3
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_command3",
   "t_alien_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_integrated_capacitor"
  ],
  "category": "bot",
  "desc": "This bot is the first to mount a medium component",
  "group": "frame",
  "health": 350,
  "icon": "icons/frame__bot_1m_a.png",
  "id": "f_bot_1m_a",
  "name": "Cub",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 10,
    "energized_plate": 10,
    "wire": 10
   },
   "kind": "production",
   "producers": {
    "c_robotics_factory": 12.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 2
  },
  "sockets": {
   "Internal": 2,
   "Medium": 1
  },
  "techs": [
   "t_robotics0"
  ]
 },
 {
  "builtin": [
   "c_integrated_capacitor"
  ],
  "category": "bot",
  "desc": "A faster upgrade to the worker bot with additional inventory",
  "group": "frame",
  "health": 200,
  "icon": "icons/frame__bot_1s_b.png",
  "id": "f_bot_1s_b",
  "name": "Dashbot",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 5,
    "energized_plate": 1
   },
   "kind": "production",
   "producers": {
    "c_robotics_factory": 6.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 2
  },
  "sockets": {
   "Internal": 2,
   "Small": 1
  },
  "techs": [
   "t_robotics10"
  ]
 },
 {
  "category": "building",
  "desc": "Strong Building but lacking inventory",
  "group": "frame",
  "health": 500,
  "icon": "icons/frame__building_1x1_h.png",
  "id": "f_building1x1h",
  "name": "Defense Block",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "reinforced_plate": 5
   },
   "kind": "construction",
   "seconds": 14.0
  },
  "size": "Medium",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 1,
   "Medium": 1
  },
  "techs": [
   "t_structures1"
  ]
 },
 {
  "builtin": [
   "c_defense_drone_turret"
  ],
  "category": "bot",
  "desc": "",
  "group": "frame",
  "health": 75,
  "icon": "icons/frame__drone_defense_a.png",
  "id": "f_drone_defense_a",
  "name": "Defense Drone",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "engine": 1,
    "fused_electrodes": 2,
    "icchip": 2
   },
   "kind": "production",
   "producers": {
    "c_drone_comp": 24.0,
    "c_drone_launcher": 16.0,
    "c_drone_port": 24.0,
    "c_robotics_factory": 20.0
   }
  },
  "size": "Drone",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_storage2"
  ]
 },
 {
  "builtin": [
   "c_alien_miner",
   "c_alien_powercore"
  ],
  "category": "bot",
  "desc": "Alien structure capable of harvesting most resources",
  "group": "frame",
  "health": 1500,
  "icon": "icons/alien__alienbuilding_2x2_miner.png",
  "id": "f_alien_miner",
  "name": "Drill Spike",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "shaped_obsidian": 20
   },
   "kind": "production",
   "producers": {
    "c_alien_factory": 18.0,
    "c_alien_factory_comp": 64.0,
    "c_heart_factory": 24.0
   }
  },
  "size": "Unit",
  "slots": {
   "anomaly": 2,
   "storage": 5
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_faction_npc",
   "t_alien_producer"
  ]
 },
 {
  "category": "bot",
  "desc": "Small flying transport drone. Must be assigned to a drone port to take orders.",
  "group": "frame",
  "health": 5,
  "icon": "icons/frame__drone_transfer_a.png",
  "id": "f_drone_transfer_a",
  "name": "Drone",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "cable": 1,
    "circuit_board": 2,
    "hdframe": 1
   },
   "kind": "production",
   "producers": {
    "c_drone_comp": 24.0,
    "c_drone_launcher": 16.0,
    "c_drone_port": 24.0,
    "c_robotics_factory": 20.0
   }
  },
  "size": "Drone",
  "slots": {
   "storage": 1
  },
  "techs": [
   "t_storage4"
  ]
 },
 {
  "builtin": [
   "c_higrade_capacitor"
  ],
  "category": "bot",
  "desc": "Engineer unit with excellent production speed and extensive upgradeability",
  "group": "frame",
  "health": 200,
  "icon": "icons/frame__bot_1s_adw.png",
  "id": "f_bot_1s_adw",
  "name": "Engineer",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "fused_electrodes": 2,
    "icchip": 1,
    "uframe": 2
   },
   "kind": "production",
   "producers": {
    "c_robotics_factory": 12.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 2
  },
  "sockets": {
   "Internal": 4,
   "Small": 1
  },
  "techs": [
   "t_robotics3"
  ]
 },
 {
  "builtin": [
   "c_human_factory",
   "c_integrated_micro_reactor"
  ],
  "category": "building",
  "desc": "Human factories are able to produce hi-tech materials and Human components",
  "group": "frame",
  "health": 700,
  "icon": "icons/human__Human_Building_3x3_Factory.png",
  "id": "f_human_factory",
  "name": "Factory",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "ceramictiles": 30,
    "concreteslab": 20,
    "gearbox": 5
   },
   "kind": "construction",
   "seconds": 24.0
  },
  "size": "Human",
  "slots": {
   "storage": 8
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_human_faction_npc",
   "t_human_industry2"
  ]
 },
 {
  "builtin": [
   "c_higrade_capacitor",
   "c_integrated_blight_shield"
  ],
  "category": "bot",
  "desc": "A fast flying drone that can perform construction based logistics operations outside of the logistics network when docked in a landing pad",
  "group": "frame",
  "health": 80,
  "icon": "icons/frame__flyer_medium.png",
  "id": "f_flyer_m",
  "name": "Flyer",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "engine": 2,
    "ldframe": 5,
    "micropro": 1
   },
   "kind": "production",
   "producers": {
    "c_landing_pad": 20.0,
    "c_robotics_factory": 40.0
   }
  },
  "size": "Drone",
  "slots": {
   "storage": 2
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_shuttles"
  ]
 },
 {
  "builtin": [
   "c_alien_factory",
   "c_alien_powercore"
  ],
  "category": "building",
  "desc": "Primary unit production building",
  "group": "frame",
  "health": 700,
  "icon": "icons/alien__alienbuilding_2x2_producer.png",
  "id": "f_alien_producer",
  "name": "Formation Crucible",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "shaped_obsidian": 30
   },
   "kind": "construction",
   "seconds": 40.0
  },
  "size": "Alien",
  "slots": {
   "anomaly": 2,
   "storage": 5
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_extractor",
   "t_alien_faction_npc"
  ]
 },
 {
  "category": "other",
  "desc": "The ground foundation that gives a speed boost",
  "group": "frame",
  "health": 1,
  "icon": "icons/frame__Foundations_2.png",
  "id": "f_foundation",
  "name": "Foundation",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "foundationplate": 1
   },
   "kind": "construction",
   "seconds": 1.0
  },
  "size": "Foundation",
  "techs": [
   "t_robot_tech_basic",
   "t_robots_ai"
  ]
 },
 {
  "category": "other",
  "desc": "The ground foundation that gives a speed boost",
  "group": "frame",
  "health": 1,
  "icon": "icons/frame__Foundations_4.png",
  "id": "f_foundation_adv",
  "name": "Foundation (Advanced)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "foundationplate": 1,
    "reinforced_plate": 3
   },
   "kind": "construction",
   "seconds": 1.0
  },
  "size": "Foundation",
  "techs": [
   "t_structures4"
  ]
 },
 {
  "category": "other",
  "desc": "The ground foundation that gives a speed boost",
  "group": "frame",
  "health": 1,
  "icon": "icons/frame__Foundations_3.png",
  "id": "f_foundation_basic",
  "name": "Foundation (Basic)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "foundationplate": 1,
    "metalplate": 2
   },
   "kind": "construction",
   "seconds": 1.0
  },
  "size": "Foundation",
  "techs": [
   "t_structures2"
  ]
 },
 {
  "builtin": [
   "c_fission_reactor",
   "c_human_repairkit",
   "c_internal_field",
   "c_transport_repair"
  ],
  "category": "bot",
  "desc": "Human transportation and logistics barge, with network and repair capabilities",
  "group": "frame",
  "health": 500,
  "icon": "icons/human__human_vehicle_transport_01.png",
  "id": "f_human_transport",
  "name": "Freighter",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumrod": 20,
    "aluminiumsheet": 20,
    "gearbox": 10
   },
   "kind": "production",
   "producers": {
    "c_human_vehiclefactory": 24.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 8
  },
  "sockets": {
   "Internal": 4
  },
  "techs": [
   "t_human_faction_npc",
   "t_human_industry2"
  ]
 },
 {
  "builtin": [
   "c_fusion_generator"
  ],
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 1000,
  "icon": "icons/frame__building_3x3_fg.png",
  "id": "f_building_fg",
  "name": "Fusion Generator",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "fused_electrodes": 100,
    "uframe": 200
   },
   "kind": "construction",
   "seconds": 120.0
  },
  "size": "Special",
  "slots": {
   "storage": 4
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_fusion_generator"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 150,
  "icon": "icons/frame__Building_Gate_a.png",
  "id": "f_gate",
  "name": "Gate",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal_powder": 1,
    "hdframe": 1
   },
   "kind": "construction",
   "seconds": 10.0
  },
  "size": "Wall",
  "techs": [
   "t_research1"
  ]
 },
 {
  "builtin": [
   "c_trilobyte_attack_t2",
   "c_trilobyte_consume"
  ],
  "category": "bot",
  "desc": "",
  "group": "frame",
  "health": 56,
  "icon": "icons/bugs__greelobyte.png",
  "id": "f_trilobyte1a",
  "name": "Greelobyte",
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "bug_carapace": 20,
    "silica": 10,
    "virus_research_data": 10
   },
   "kind": "production",
   "producers": {
    "c_virus_decomposer": 9.0
   }
  },
  "size": "Virus",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 2
  }
 },
 {
  "category": "other",
  "desc": "The ground foundation that gives a speed boost",
  "group": "frame",
  "health": 1,
  "icon": "icons/human__Human_Foundations_06.png",
  "id": "f_human_foundation6",
  "name": "Green Markings",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "concreteslab": 3
   },
   "kind": "construction",
   "seconds": 1.0
  },
  "size": "Foundation",
  "techs": [
   "t_human_comm2",
   "t_human_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_integrated_capacitor"
  ],
  "category": "bot",
  "desc": "A bot with a medium socket, excellent speed and expanded storage",
  "group": "frame",
  "health": 350,
  "icon": "icons/frame__bot_1m_b.png",
  "id": "f_bot_1m_b",
  "name": "Hauler",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 5,
    "hdframe": 5,
    "optic_cable": 5
   },
   "kind": "production",
   "producers": {
    "c_robotics_factory": 16.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 4
  },
  "sockets": {
   "Internal": 3,
   "Medium": 1
  },
  "techs": [
   "t_robotics2"
  ]
 },
 {
  "builtin": [
   "c_alien_field",
   "c_alien_heart_repair",
   "c_alien_powercore",
   "c_heart_factory"
  ],
  "category": "building",
  "desc": "The primary structure for an alien base.",
  "group": "frame",
  "health": 2000,
  "icon": "icons/alien__alienbuilding_alienheart.png",
  "id": "f_alien_heart_shard",
  "name": "Heart Shard",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystalized_obsidian": 30,
    "energized_artifact": 1,
    "shaped_obsidian": 30
   },
   "kind": "construction",
   "seconds": 80.0
  },
  "size": "Alien",
  "slots": {
   "anomaly": 3,
   "storage": 8
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_alien_command3",
   "t_alien_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_bunker_repair_4",
   "c_human_autocannons",
   "c_human_repairkit",
   "c_integrated_micro_reactor",
   "c_internal_field"
  ],
  "category": "building",
  "desc": "A more heavily armored version of the bunker with additional unit repair garages",
  "group": "frame",
  "health": 1500,
  "icon": "icons/human__human_building_bunker_01.png",
  "id": "f_heavy_bunker",
  "name": "Heavy Bunker",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "ceramictiles": 30,
    "concreteslab": 30,
    "steelblock": 30
   },
   "kind": "construction",
   "seconds": 24.0
  },
  "size": "Human",
  "slots": {
   "storage": 2
  },
  "sockets": {
   "Internal": 1,
   "Medium": 1
  },
  "techs": [
   "t_human_defense2",
   "t_human_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_alien_powercore",
   "c_fusion_bolt"
  ],
  "category": "bot",
  "desc": "Heavy Alien soldier unit",
  "group": "frame",
  "health": 2500,
  "icon": "icons/alien__alienunit_heavysoldier.png",
  "id": "f_alien_hvy_soldier",
  "name": "Heavy Obsidian Soldier",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystalized_obsidian": 5,
    "energized_artifact": 1,
    "shaped_obsidian": 25
   },
   "kind": "production",
   "producers": {
    "c_alien_factory": 32.0,
    "c_alien_factory_comp": 56.0
   }
  },
  "size": "Unit",
  "slots": {
   "anomaly": 1,
   "storage": 2
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_energetics3",
   "t_alien_faction_npc"
  ]
 },
 {
  "category": "other",
  "desc": "The ground foundation that gives a speed boost",
  "group": "frame",
  "health": 1,
  "icon": "icons/human__Human_Foundations_09.png",
  "id": "f_human_foundation9",
  "name": "Hex Foundation",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_plate": 3,
    "foundationplate": 1
   },
   "kind": "construction",
   "seconds": 1.0
  },
  "size": "Foundation",
  "techs": [
   "t_research2"
  ]
 },
 {
  "builtin": [
   "c_integrated_capacitor"
  ],
  "category": "bot",
  "desc": "An upgraded version of the Cub, adding a small socket in the back",
  "group": "frame",
  "health": 550,
  "icon": "icons/frame__bot_1m1s_a.png",
  "id": "f_bot_1m1s",
  "name": "Hound",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 10,
    "hdframe": 5,
    "optic_cable": 2
   },
   "kind": "production",
   "producers": {
    "c_robotics_factory": 16.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 4
  },
  "sockets": {
   "Internal": 3,
   "Medium": 1,
   "Small": 1
  },
  "techs": [
   "t_robotics2"
  ]
 },
 {
  "category": "other",
  "desc": "",
  "group": "frame",
  "icon": "icons/human__Human_Foundations_1.png",
  "id": "f_human_foundation",
  "name": "Human Foundation",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "concreteslab": 2
   },
   "kind": "construction",
   "seconds": 2.0
  },
  "size": "Foundation",
  "techs": [
   "t_human_defense1",
   "t_human_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_fission_reactor",
   "c_human_miner"
  ],
  "category": "bot",
  "desc": "Human operated Mech with adaptable fusion beam drillers",
  "group": "frame",
  "health": 50,
  "icon": "icons/human__human_mech_miner_01.png",
  "id": "f_human_miner",
  "name": "Human Miner Mech",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "engine": 1,
    "ldframe": 5,
    "micropro": 1
   },
   "kind": "production",
   "producers": {
    "c_human_barracks": 10.0,
    "c_human_factory": 30.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 2
  }
 },
 {
  "builtin": [
   "c_fission_reactor",
   "c_human_tank_turret"
  ],
  "category": "hidden",
  "desc": "A human armored fighting vehicle armed with a turret",
  "group": "frame",
  "health": 1000,
  "icon": "icons/human__human_tank.png",
  "id": "f_human_tank",
  "name": "Human Tank",
  "race": "human",
  "recipe": null,
  "size": "Unit",
  "slots": {
   "storage": 2
  },
  "sockets": {
   "Internal": 1,
   "Medium": 1
  }
 },
 {
  "builtin": [
   "c_alien_powercore",
   "c_alien_ripper"
  ],
  "category": "bot",
  "desc": "Alien soldier unit combining robot and alien technology",
  "group": "frame",
  "health": 800,
  "icon": "icons/alien__alienunit_hybridsoldier.png",
  "id": "f_hybrid_alien_soldier",
  "name": "Hybrid Obsidian Soldier",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "anomaly_heart": 1,
    "hdframe": 10,
    "shaped_obsidian": 20
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 32.0
   }
  },
  "size": "Unit",
  "slots": {
   "anomaly": 1,
   "storage": 2
  },
  "sockets": {
   "Internal": 2,
   "Small": 1
  },
  "techs": [
   "t_anomaly_heart"
  ]
 },
 {
  "builtin": [
   "c_alien_core",
   "c_alien_crane2",
   "c_alien_powercore"
  ],
  "category": "bot",
  "desc": "Alien unit",
  "group": "frame",
  "health": 350,
  "icon": "icons/alien__alienunit_hybrid_worker.png",
  "id": "f_hybrid_worker",
  "name": "Hybrid Worker",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "anomaly_heart": 1,
    "reinforced_plate": 5,
    "shaped_obsidian": 10
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 32.0
   }
  },
  "size": "Unit",
  "slots": {
   "anomaly": 1,
   "storage": 3
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_anomaly_heart"
  ]
 },
 {
  "builtin": [
   "c_fission_reactor",
   "c_human_autocannons",
   "c_human_supportlauncher"
  ],
  "category": "bot",
  "desc": "Human piloted skirmisher Mech with light support weapons",
  "group": "frame",
  "health": 400,
  "icon": "icons/human__Human_InfantryMech_01.png",
  "id": "f_human_infantrymech",
  "name": "Infantry Mech",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumrod": 1,
    "aluminiumsheet": 3,
    "gearbox": 2
   },
   "kind": "production",
   "producers": {
    "c_human_barracks": 6.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 2
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_human_defense1",
   "t_human_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_human_deployment",
   "c_small_fusion_reactor"
  ],
  "category": "bot",
  "desc": "Versatile dropship and short range explorer vessel capable of establishing a preliminary base of operations",
  "group": "frame",
  "health": 800,
  "icon": "icons/human__Human_Vehicle_Dropship_02.png",
  "id": "f_human_lander",
  "name": "Lander",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "concreteslab": 30,
    "polymer": 30,
    "smallreactor": 30
   },
   "kind": "production",
   "producers": {
    "c_human_spaceport": 72.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 8
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_human_faction_npc",
   "t_human_industry3"
  ]
 },
 {
  "builtin": [
   "c_internal_crane2"
  ],
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 1,
  "icon": "icons/frame__deployment_beacon_1.png",
  "id": "f_beacon_l",
  "name": "Large Beacon",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "beacon_frame": 5,
    "circuit_board": 1
   },
   "kind": "construction",
   "seconds": 3.0
  },
  "size": "Other",
  "slots": {
   "storage": 2
  },
  "sockets": {
   "Internal": 3
  },
  "techs": [
   "t_power11"
  ]
 },
 {
  "builtin": [
   "c_bug_spawner_large",
   "c_bug_wave_spawner",
   "c_hive_spawner",
   "c_virus_cure"
  ],
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 600,
  "icon": "icons/frame__bughive.png",
  "id": "f_bug_hive_large",
  "name": "Large Bug Hive",
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "bug_carapace": 40,
    "obsidian_infected": 40
   },
   "kind": "construction",
   "seconds": 16.0
  },
  "size": "Hive",
  "slots": {
   "bughole": 27,
   "storage": 8,
   "virus": 10
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_robots_virus_bug_attacks"
  ]
 },
 {
  "builtin": [
   "c_fission_reactor"
  ],
  "category": "bot",
  "desc": "A heavily armored fighting vehicle with a large turret mount",
  "group": "frame",
  "health": 1400,
  "icon": "icons/human__human_large_tank_frame_02.png",
  "id": "f_human_large_tankframe",
  "name": "Large Tank Frame",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_micro_reactor": 1,
    "polymer": 20,
    "smallreactor": 3
   },
   "kind": "production",
   "producers": {
    "c_human_vehiclefactory": 48.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 2
  },
  "sockets": {
   "Internal": 2,
   "Large": 1
  },
  "techs": [
   "t_human_defense3",
   "t_human_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_fission_reactor"
  ],
  "category": "bot",
  "desc": "A human light fighting vehicle with a gun mount",
  "group": "frame",
  "health": 150,
  "icon": "icons/human__human_vehicle_tank_01.png",
  "id": "f_human_lighttank",
  "name": "Light Frame",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumrod": 10,
    "aluminiumsheet": 10
   },
   "kind": "production",
   "producers": {
    "c_human_barracks": 16.0,
    "c_human_commandcenter": 48.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 2
  },
  "sockets": {
   "Internal": 1,
   "Small": 1
  },
  "techs": [
   "t_human_faction_npc",
   "t_human_industry1"
  ]
 },
 {
  "category": "other",
  "desc": "The ground foundation that gives a speed boost",
  "group": "frame",
  "health": 1,
  "icon": "icons/human__Human_Foundations_08.png",
  "id": "f_human_foundation8",
  "name": "Logo Foundation",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_plate": 3,
    "foundationplate": 1
   },
   "kind": "construction",
   "seconds": 1.0
  },
  "size": "Foundation",
  "techs": [
   "t_structures5"
  ]
 },
 {
  "builtin": [
   "c_trilobyte_attack2"
  ],
  "category": "bot",
  "desc": "",
  "group": "frame",
  "health": 200,
  "icon": "icons/bugs__scaramar.png",
  "id": "f_scaramar1",
  "name": "Malika",
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "bug_carapace": 15,
    "obsidian_infected": 15
   },
   "kind": "production",
   "producers": {
    "c_hive_spawner": 16.0
   }
  },
  "size": "Virus",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_robots_virus_bug_attacks"
  ]
 },
 {
  "builtin": [
   "c_higrade_capacitor"
  ],
  "category": "bot",
  "desc": "An advanced bot with a medium socket and exceptional speed and capacity",
  "group": "frame",
  "health": 600,
  "icon": "icons/frame__bot_1m_c.png",
  "id": "f_bot_1m_c",
  "name": "Mark V",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "fused_electrodes": 2,
    "icchip": 5,
    "uframe": 15
   },
   "kind": "production",
   "producers": {
    "c_robotics_factory": 16.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 4
  },
  "sockets": {
   "Internal": 4,
   "Medium": 1
  },
  "techs": [
   "t_robotics3"
  ]
 },
 {
  "builtin": [
   "c_miner"
  ],
  "category": "bot",
  "desc": "",
  "group": "frame",
  "health": 5,
  "icon": "icons/frame__drone_miner_a.png",
  "id": "f_drone_miner_a",
  "name": "Miner Drone",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "engine": 1,
    "micropro": 1,
    "transformer": 1
   },
   "kind": "production",
   "producers": {
    "c_drone_comp": 24.0,
    "c_drone_launcher": 16.0,
    "c_drone_port": 24.0,
    "c_robotics_factory": 20.0
   }
  },
  "size": "Drone",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_adv_drones"
  ]
 },
 {
  "builtin": [
   "c_fission_reactor",
   "c_human_miner"
  ],
  "category": "bot",
  "desc": "Human operated Mech with adaptable fusion beam drillers",
  "group": "frame",
  "health": 200,
  "icon": "icons/human__Human_MiningMech_01.png",
  "id": "f_human_adv_miner",
  "name": "Miner Mech",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumrod": 5,
    "aluminiumsheet": 5
   },
   "kind": "production",
   "producers": {
    "c_human_barracks": 10.0,
    "c_human_commandcenter": 50.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 3
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_human_faction_npc",
   "t_human_industry1"
  ]
 },
 {
  "builtin": [
   "c_alien_field",
   "c_alien_powercore",
   "c_monolith_effect",
   "c_monolith_lightning"
  ],
  "category": "building",
  "desc": "Primary defense structure",
  "group": "frame",
  "health": 4000,
  "icon": "icons/alien__alienbuilding_monolith.png",
  "id": "f_alien_monolith",
  "name": "Monolith",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystalized_obsidian": 20,
    "energized_artifact": 1,
    "shaped_obsidian": 20
   },
   "kind": "construction",
   "seconds": 80.0
  },
  "size": "Alien",
  "slots": {
   "anomaly": 1,
   "storage": 6
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_energetics3",
   "t_alien_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_mothika_attack"
  ],
  "category": "bot",
  "desc": "",
  "group": "frame",
  "health": 250,
  "icon": "icons/bugs__mothika.png",
  "id": "f_scaramar2",
  "name": "Mothika",
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "bug_carapace": 10,
    "obsidian_infected": 20
   },
   "kind": "production",
   "producers": {
    "c_hive_spawner": 16.0
   }
  },
  "size": "Virus",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_robots_virus_bug_attacks"
  ]
 },
 {
  "builtin": [
   "c_higrade_capacitor"
  ],
  "category": "bot",
  "desc": "A final hybrid engineer built from technologies that should not coexist inside a single simulation branch.",
  "group": "frame",
  "health": 1800,
  "icon": "icons/frame__bot_1s_adwr.png",
  "id": "f_hybrid_1s_adw",
  "name": "Multi-Frame Engineer",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "anomaly_heart": 1,
    "crystalized_obsidian": 10,
    "obsidian_infected": 10,
    "rainbow_research": 5,
    "rainbowframe": 5
   },
   "kind": "production",
   "producers": {
    "c_particle_forge": 24.0,
    "c_robotics_factory": 32.0
   }
  },
  "size": "Unit",
  "slots": {
   "anomaly": 2,
   "storage": 4
  },
  "sockets": {
   "Internal": 4,
   "Small": 1
  },
  "techs": [
   "t_robotics4"
  ]
 },
 {
  "builtin": [
   "c_higrade_capacitor"
  ],
  "category": "bot",
  "desc": "A final hybrid scout built from technologies that should not coexist inside a single simulation branch.",
  "group": "frame",
  "health": 1800,
  "icon": "icons/frame__bot_1s_asr.png",
  "id": "f_hybrid_1s_as",
  "name": "Multi-Frame Scout",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "anomaly_heart": 1,
    "crystalized_obsidian": 10,
    "obsidian_infected": 10,
    "rainbow_research": 5,
    "rainbowframe": 5
   },
   "kind": "production",
   "producers": {
    "c_particle_forge": 24.0,
    "c_robotics_factory": 32.0
   }
  },
  "size": "Unit",
  "slots": {
   "anomaly": 2,
   "storage": 4
  },
  "sockets": {
   "Internal": 4,
   "Small": 1
  },
  "techs": [
   "t_robotics4"
  ]
 },
 {
  "builtin": [
   "c_human_aicenter",
   "c_integrated_micro_reactor",
   "c_radar_array"
  ],
  "category": "building",
  "desc": "A hi-tech and multi-functional building handling micro and macro level networks",
  "group": "frame",
  "health": 500,
  "icon": "icons/human__Human_Building_2x2_CommsBuilding.png",
  "id": "f_human_communication",
  "name": "Multimodal AI Center",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "concreteslab": 10,
    "gearbox": 4,
    "smallreactor": 5,
    "steelblock": 10
   },
   "kind": "construction",
   "seconds": 50.0
  },
  "size": "Human",
  "slots": {
   "anomaly": 3,
   "storage": 4,
   "virus": 4
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_human_comm2",
   "t_human_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_alien_powercore",
   "c_alien_research"
  ],
  "category": "building",
  "desc": "Alien structure for research and communications",
  "group": "frame",
  "health": 700,
  "icon": "icons/alien__alienbuilding_2x2_research.png",
  "id": "f_alien_researcher",
  "name": "Nexaspire",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "obsidian_brick": 20
   },
   "kind": "construction",
   "seconds": 16.0
  },
  "size": "Alien",
  "slots": {
   "anomaly": 1,
   "storage": 5
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_faction_npc",
   "t_alien_feeder",
   "t_alien_tech_basic"
  ]
 },
 {
  "category": "bot",
  "desc": "Alien drone produced by Pylon",
  "group": "frame",
  "health": 50,
  "icon": "icons/alien__alienunit_probe.png",
  "id": "f_alien_probe",
  "name": "Nexus Probe",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "plasma_crystal": 1,
    "shaped_obsidian": 3
   },
   "kind": "production",
   "producers": {
    "c_alien_droneport": 8.0
   }
  },
  "size": "Drone",
  "slots": {
   "anomaly": 2,
   "storage": 2
  },
  "techs": [
   "t_alien_faction_npc",
   "t_alien_production3"
  ]
 },
 {
  "builtin": [
   "c_alien_powercore",
   "c_alien_teleporter",
   "c_nexus_teleporter_effect"
  ],
  "category": "building",
  "desc": "Transport units across large distances",
  "group": "frame",
  "health": 700,
  "icon": "icons/alien__alienbuilding_teleporter.png",
  "id": "f_alien_teleporter",
  "name": "Nexus Warp",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "plasma_crystal": 50,
    "shaped_obsidian": 20
   },
   "kind": "construction",
   "seconds": 40.0
  },
  "size": "Alien",
  "slots": {
   "anomaly": 1,
   "storage": 4
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_command2",
   "t_alien_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_alien_attack",
   "c_alien_powercore"
  ],
  "category": "bot",
  "desc": "Basic Alien combat unit",
  "group": "frame",
  "health": 2000,
  "icon": "icons/alien__alienunit_soldier_a.png",
  "id": "f_alien_soldier",
  "name": "Obsidian Soldier",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "shaped_obsidian": 20
   },
   "kind": "production",
   "producers": {
    "c_alien_factory": 24.0,
    "c_alien_factory_comp": 36.0
   }
  },
  "size": "Unit",
  "slots": {
   "anomaly": 1,
   "storage": 2
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_energetics2",
   "t_alien_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_alien_powercore"
  ],
  "category": "bot",
  "desc": "A heavy Alien combat vehicle with a turret mount",
  "group": "frame",
  "health": 1600,
  "icon": "icons/alien__alienunit_tankframe.png",
  "id": "f_alien_tankframe",
  "name": "Obsidian Tank Frame",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystalized_obsidian": 10,
    "energized_artifact": 1,
    "shaped_obsidian": 10
   },
   "kind": "production",
   "producers": {
    "c_alien_factory": 24.0,
    "c_alien_factory_comp": 36.0
   }
  },
  "size": "Unit",
  "slots": {
   "anomaly": 1,
   "storage": 2
  },
  "sockets": {
   "Internal": 1,
   "Medium": 1
  },
  "techs": [
   "t_alien_energetics2",
   "t_alien_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_particle_forge"
  ],
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 2000,
  "icon": "icons/frame__building_3x3_pf.png",
  "id": "f_building_pf",
  "name": "Particle Forge",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "fused_electrodes": 50,
    "uframe": 150
   },
   "kind": "construction",
   "seconds": 100.0
  },
  "size": "Special",
  "slots": {
   "anomaly": 10,
   "gas": 2,
   "storage": 4,
   "virus": 2
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_particle_forge"
  ]
 },
 {
  "category": "other",
  "desc": "The ground foundation that gives a speed boost",
  "group": "frame",
  "health": 1,
  "icon": "icons/human__Human_Foundations_01.png",
  "id": "f_human_foundation1",
  "name": "Pavement",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumrod": 2,
    "laterite": 2
   },
   "kind": "construction",
   "seconds": 1.0
  },
  "size": "Foundation",
  "techs": [
   "t_extractor"
  ]
 },
 {
  "builtin": [
   "c_phase_plant"
  ],
  "category": "building",
  "desc": "Flora on the plateau which causes matter disturbances. Can be used to provide excellent defenses.",
  "group": "frame",
  "icon": "icons/frame__phaseflower_frame.png",
  "id": "f_phase_plant",
  "name": "Phase Flower",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "anomaly_cluster": 1,
    "phase_leaf": 10
   },
   "kind": "construction",
   "seconds": 3.0
  },
  "size": "Other",
  "techs": [
   "t_phase"
  ]
 },
 {
  "builtin": [
   "c_alien_feeder",
   "c_alien_powercore",
   "c_bloom_producer"
  ],
  "category": "building",
  "desc": "Plasma production building",
  "group": "frame",
  "health": 800,
  "icon": "icons/alien__alienbuilding_2x2_feeder.png",
  "id": "f_alien_feeder",
  "name": "Plasma Bloom",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "shaped_obsidian": 25
   },
   "kind": "construction",
   "seconds": 30.0
  },
  "size": "Alien",
  "slots": {
   "anomaly": 2,
   "storage": 4
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_faction_npc",
   "t_alien_feeder"
  ]
 },
 {
  "builtin": [
   "c_damage_plant"
  ],
  "category": "building",
  "desc": "Flora on the plateau which causes disruptions in power. Can be used to provide excellent defenses.",
  "group": "frame",
  "icon": "icons/frame__powerflower_frame.png",
  "id": "f_damage_plant",
  "name": "Power Flower",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "anomaly_cluster": 1,
    "power_petal": 10
   },
   "kind": "construction",
   "seconds": 3.0
  },
  "size": "Other",
  "techs": [
   "t_energy_folding"
  ]
 },
 {
  "builtin": [
   "c_fusion_reactor",
   "c_internal_transmitter"
  ],
  "category": "building",
  "desc": "Power plants house fusion reactor cores that produce a tremendous amount of power",
  "group": "frame",
  "health": 500,
  "icon": "icons/human__Human_Building_2x2_PowerStation.png",
  "id": "f_human_powerplant",
  "name": "Power Plant",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "ceramictiles": 30,
    "concreteslab": 30,
    "polymer": 30,
    "smallreactor": 30
   },
   "kind": "construction",
   "seconds": 24.0
  },
  "size": "Human",
  "slots": {
   "storage": 4
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_human_defense3",
   "t_human_faction_npc"
  ]
 },
 {
  "category": "other",
  "desc": "The ground foundation that gives a speed boost",
  "group": "frame",
  "health": 1,
  "icon": "icons/human__Human_Foundations_07.png",
  "id": "f_human_foundation7",
  "name": "Purple Markings",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "concreteslab": 3
   },
   "kind": "construction",
   "seconds": 1.0
  },
  "size": "Foundation",
  "techs": [
   "t_human_comm2",
   "t_human_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_alien_droneport",
   "c_alien_field",
   "c_alien_powercore",
   "c_alien_terraformer",
   "c_pylon_effect"
  ],
  "category": "building",
  "desc": "Structure terraforms land to blight and expands the network",
  "group": "frame",
  "health": 500,
  "icon": "icons/alien__alienbuilding_pylon.png",
  "id": "f_alien_pylon",
  "name": "Pylon",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "shaped_obsidian": 15
   },
   "kind": "construction",
   "seconds": 16.0
  },
  "size": "Alien",
  "slots": {
   "anomaly": 2,
   "storage": 4
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_faction_npc",
   "t_alien_feeder"
  ]
 },
 {
  "builtin": [
   "c_ravager_virus_converter",
   "c_trilobyte_attack3",
   "c_virus_claws",
   "c_virus_protection"
  ],
  "category": "bot",
  "desc": "",
  "group": "frame",
  "health": 1400,
  "icon": "icons/bugs__gastarid.png",
  "id": "f_gastarid1",
  "name": "Ravager",
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "bug_carapace": 20,
    "obsidian_infected": 10
   },
   "kind": "production",
   "producers": {
    "c_hive_spawner": 16.0
   }
  },
  "size": "Virus",
  "slots": {
   "storage": 8
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_robots_virus_bug_attacks"
  ]
 },
 {
  "builtin": [
   "c_resimulator"
  ],
  "category": "building",
  "desc": "Reconstructs objects on a simulation level, charged via datacubes",
  "group": "frame",
  "health": 3000,
  "icon": "icons/frame__3x3_SIM.png",
  "id": "f_building_sim",
  "name": "Re-Simulator",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 50,
    "crystal_powder": 50,
    "hdframe": 50,
    "silicon": 50
   },
   "kind": "construction",
   "seconds": 60.0
  },
  "size": "Special",
  "slots": {
   "storage": 4
  },
  "sockets": {
   "Internal": 4
  },
  "techs": [
   "t_research1"
  ]
 },
 {
  "category": "other",
  "desc": "The ground foundation that gives a speed boost",
  "group": "frame",
  "health": 1,
  "icon": "icons/human__Human_Foundations_04.png",
  "id": "f_human_foundation4",
  "name": "Red Markings",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "concreteslab": 3
   },
   "kind": "construction",
   "seconds": 1.0
  },
  "size": "Foundation",
  "techs": [
   "t_human_comm1",
   "t_human_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_human_refinery",
   "c_integrated_micro_reactor"
  ],
  "category": "building",
  "desc": "The refinery handles the processing of simple to advanced materials",
  "group": "frame",
  "health": 500,
  "icon": "icons/human__Human_Building_2x2_Refinery.png",
  "id": "f_human_refinery",
  "name": "Refinery",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumrod": 10,
    "aluminiumsheet": 10
   },
   "kind": "construction",
   "seconds": 20.0
  },
  "size": "Human",
  "slots": {
   "storage": 8
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_human_faction_npc",
   "t_human_industry1"
  ]
 },
 {
  "builtin": [
   "c_alien_powercore",
   "c_reforming_pool",
   "c_synthesis_pool"
  ],
  "category": "building",
  "desc": "Structure capable reconstructing and refining raw materials",
  "group": "frame",
  "health": 800,
  "icon": "icons/alien__alienbuilding_reformingpool.png",
  "id": "f_alien_reformingpool",
  "name": "Reforming Pool",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "anomaly_cluster": 2,
    "energized_artifact": 1,
    "shaped_obsidian": 25
   },
   "kind": "construction",
   "seconds": 36.0
  },
  "size": "Alien",
  "slots": {
   "anomaly": 1,
   "garage": 2,
   "storage": 5
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_faction_npc",
   "t_alien_production2"
  ]
 },
 {
  "builtin": [
   "c_higrade_capacitor"
  ],
  "category": "bot",
  "desc": "Slow moving but mounts a large component and has exceptional inventory space",
  "group": "frame",
  "health": 700,
  "icon": "icons/frame__bot_1l_a.png",
  "id": "f_bot_1l_a",
  "name": "Rock",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 10,
    "icchip": 5,
    "optic_cable": 20
   },
   "kind": "production",
   "producers": {
    "c_robotics_factory": 16.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 8
  },
  "sockets": {
   "Internal": 2,
   "Large": 1
  },
  "techs": [
   "t_research2"
  ]
 },
 {
  "builtin": [
   "c_fission_reactor",
   "c_radar_suite"
  ],
  "category": "bot",
  "desc": "Fast scout and exploration vehicle",
  "group": "frame",
  "health": 500,
  "icon": "icons/human__human_rover_02.png",
  "id": "f_human_rover",
  "name": "Rover",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumrod": 20,
    "aluminiumsheet": 15
   },
   "kind": "production",
   "producers": {
    "c_human_commandcenter": 48.0,
    "c_human_vehiclefactory": 12.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 5
  },
  "sockets": {
   "Internal": 4
  },
  "techs": [
   "t_human_defense2",
   "t_human_faction_npc",
   "t_human_tech_basic"
  ]
 },
 {
  "category": "bot",
  "desc": "A small cargo bot for moving items",
  "group": "frame",
  "health": 5,
  "icon": "icons/frame__carrier_bot.png",
  "id": "f_carrier_bot",
  "name": "Runner",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal": 3,
    "metalplate": 3
   },
   "kind": "production",
   "producers": {
    "c_assembler": 3.0,
    "c_carrier_factory": 2.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 1
  },
  "techs": [
   "t_robot_tech_basic",
   "t_robots_ai"
  ]
 },
 {
  "builtin": [
   "c_satellite"
  ],
  "category": "other",
  "desc": "",
  "group": "frame",
  "health": 100,
  "icon": "icons/frame__satellite.png",
  "id": "f_satellite",
  "name": "Satellite",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "engine": 5,
    "ldframe": 10,
    "micropro": 5
   },
   "kind": "production",
   "producers": {
    "c_satellite_launcher": 6.0
   }
  },
  "size": "Drone",
  "slots": {
   "storage": 5
  },
  "sockets": {
   "Internal": 2,
   "Small": 1
  },
  "techs": [
   "t_satellites"
  ]
 },
 {
  "builtin": [
   "c_trilobyte_attack1"
  ],
  "category": "bot",
  "desc": "",
  "group": "frame",
  "health": 300,
  "icon": "icons/bugs__gastarias.png",
  "id": "f_gastarias1",
  "name": "Scale Worm",
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "bug_carapace": 20,
    "silicon": 10,
    "virus_research_data": 1
   },
   "kind": "production",
   "producers": {
    "c_virus_decomposer": 9.0
   }
  },
  "size": "Virus",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 2
  }
 },
 {
  "builtin": [
   "c_human_science",
   "c_integrated_micro_reactor"
  ],
  "category": "building",
  "desc": "The science lab is the center of research and communications",
  "group": "frame",
  "health": 500,
  "icon": "icons/human__Human_Building_2x2_ScienceLab.png",
  "id": "f_human_sciencelab",
  "name": "Science Lab",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumsheet": 10,
    "concreteslab": 5
   },
   "kind": "construction",
   "seconds": 18.0
  },
  "size": "Human",
  "slots": {
   "storage": 8
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_human_comm1",
   "t_human_faction_npc",
   "t_human_tech_basic"
  ]
 },
 {
  "builtin": [
   "c_higrade_capacitor"
  ],
  "category": "bot",
  "desc": "Advanced high-speed starter bot with a single small socket",
  "group": "frame",
  "health": 250,
  "icon": "icons/frame__bot_1s_ad.png",
  "id": "f_bot_1s_as",
  "name": "Scout",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "fused_electrodes": 2,
    "icchip": 1,
    "uframe": 3
   },
   "kind": "production",
   "producers": {
    "c_robotics_factory": 12.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 4
  },
  "sockets": {
   "Internal": 3,
   "Small": 1
  },
  "techs": [
   "t_robotics3"
  ]
 },
 {
  "builtin": [
   "c_lucanops_beam",
   "c_virus_protection"
  ],
  "category": "hidden",
  "desc": "",
  "group": "frame",
  "health": 6000,
  "icon": "icons/bugs__lucanops.png",
  "id": "f_lucanops1",
  "name": "Scyther",
  "race": "virus",
  "recipe": null,
  "size": "Virus",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 2
  }
 },
 {
  "builtin": [
   "c_alien_powercore",
   "c_alien_sensor_wide",
   "c_alien_terraformer",
   "c_sensortower_effect"
  ],
  "category": "building",
  "desc": "Alien wave receptor",
  "group": "frame",
  "health": 300,
  "icon": "icons/alien__alienbuilding_sensortower.png",
  "id": "f_alien_sensortower",
  "name": "Sensor Spike",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "plasma_crystal": 20,
    "shaped_obsidian": 15
   },
   "kind": "construction",
   "seconds": 12.0
  },
  "size": "Alien",
  "slots": {
   "anomaly": 1,
   "storage": 1
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_command2",
   "t_alien_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_alien_powercore",
   "c_sentinel_lance",
   "c_turret_building_effect"
  ],
  "category": "building",
  "desc": "Alien base mobile defense structure",
  "group": "frame",
  "health": 3000,
  "icon": "icons/alien__alienbuilding_defense_turret.png",
  "id": "f_alien_turret",
  "name": "Sentinel Tower",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "plasma_crystal": 10,
    "shaped_obsidian": 25
   },
   "kind": "production",
   "producers": {
    "c_alien_factory": 40.0,
    "c_alien_factory_comp": 64.0,
    "c_heart_factory": 32.0
   }
  },
  "size": "Unit",
  "slots": {
   "anomaly": 1,
   "storage": 2
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_energetics2",
   "t_alien_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_shieldworm_attack",
   "c_shieldworm_shield"
  ],
  "category": "hidden",
  "desc": "",
  "group": "frame",
  "health": 350,
  "icon": "icons/bugs__shieldworm.png",
  "id": "f_gastarias2",
  "name": "Shield Worm",
  "race": "virus",
  "recipe": null,
  "size": "Virus",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 2
  }
 },
 {
  "category": "bot",
  "desc": "An airborne fast-moving human vehicle",
  "group": "frame",
  "health": 80,
  "icon": "icons/human__human_vehicle_flyer_01.png",
  "id": "f_human_flyer",
  "name": "Shuttle",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "engine": 4,
    "polymer": 10,
    "smallreactor": 1
   },
   "kind": "production",
   "producers": {
    "c_human_spaceport": 20.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 3
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_human_comm3",
   "t_human_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_higrade_capacitor",
   "c_integrated_blight_shield"
  ],
  "category": "bot",
  "desc": "A bot that flies",
  "group": "frame",
  "health": 120,
  "icon": "icons/frame__flyer_small.png",
  "id": "f_flyer_bot",
  "name": "Shuttle Bot",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "engine": 2,
    "ldframe": 5,
    "micropro": 3
   },
   "kind": "production",
   "producers": {
    "c_robotics_factory": 12.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_shuttles"
  ]
 },
 {
  "builtin": [
   "c_alien_powercore"
  ],
  "category": "bot",
  "desc": "An Alien combat vehicle with a turret mount",
  "group": "frame",
  "health": 1000,
  "icon": "icons/alien__alienunit_tankframe.png",
  "id": "f_alien_smallframe",
  "name": "Small Obsidian Tank Frame",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "shaped_obsidian": 10
   },
   "kind": "production",
   "producers": {
    "c_alien_factory": 20.0,
    "c_alien_factory_comp": 30.0,
    "c_alien_factory_robots": 40.0
   }
  },
  "size": "Unit",
  "slots": {
   "anomaly": 1,
   "storage": 2
  },
  "sockets": {
   "Internal": 1,
   "Small": 1
  },
  "techs": [
   "t_exoskeletons"
  ]
 },
 {
  "builtin": [
   "c_satellite"
  ],
  "category": "other",
  "desc": "Small single thruster human satellite.",
  "group": "frame",
  "health": 50,
  "icon": "icons/frame__satellite_small.png",
  "id": "f_space_satellite",
  "name": "Small Satellite",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "c_micro_reactor": 1,
    "ceramictiles": 10,
    "engine": 5
   },
   "kind": "production",
   "producers": {
    "c_satellite_launcher": 20.0,
    "c_space_launcher": 6.0
   }
  },
  "size": "Drone",
  "slots": {
   "storage": 3
  },
  "sockets": {
   "Internal": 2,
   "Small": 1
  },
  "techs": [
   "t_human_comm3"
  ]
 },
 {
  "builtin": [
   "c_alien_converter",
   "c_alien_powercore"
  ],
  "category": "building",
  "desc": "This structure draws anomaly particles from blight crystal and forms anomaly clusters",
  "group": "frame",
  "health": 800,
  "icon": "icons/alien__alienbuilding_2x2_extractor.png",
  "id": "f_alien_extractor",
  "name": "Soulweaver",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 20,
    "energized_artifact": 1,
    "shaped_obsidian": 20
   },
   "kind": "construction",
   "seconds": 40.0
  },
  "size": "Alien",
  "slots": {
   "anomaly": 4,
   "storage": 6
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_faction_npc",
   "t_alien_producer"
  ]
 },
 {
  "builtin": [
   "c_human_spaceport",
   "c_integrated_micro_reactor",
   "c_space_launcher"
  ],
  "category": "building",
  "desc": "The production and launch facilities of human aerospace",
  "group": "frame",
  "health": 800,
  "icon": "icons/human__Human_Building_3x3_SpacePort.png",
  "id": "f_human_spaceport",
  "name": "Spaceport",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "ceramictiles": 30,
    "polymer": 30,
    "smallreactor": 20,
    "steelblock": 30
   },
   "kind": "construction",
   "seconds": 40.0
  },
  "size": "Human",
  "slots": {
   "storage": 16
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_human_comm3",
   "t_human_faction_npc"
  ]
 },
 {
  "category": "building",
  "desc": "A larger storage building which allows double stacking",
  "group": "frame",
  "health": 100,
  "icon": "icons/frame__building_1x1_g.png",
  "id": "f_building1x1g",
  "name": "Storage Block (16)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1,
    "reinforced_plate": 5
   },
   "kind": "construction",
   "seconds": 15.0
  },
  "size": "Small",
  "slots": {
   "storage": 16
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_storage4"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 400,
  "icon": "icons/frame__building_1x1_e.png",
  "id": "f_building1x1e",
  "name": "Storage Block (24)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 5,
    "icchip": 1
   },
   "kind": "construction",
   "seconds": 16.0
  },
  "size": "Small",
  "slots": {
   "storage": 24
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_storage2"
  ]
 },
 {
  "category": "building",
  "desc": "A simple storage building. Automatically transfer items here through the logistics network by setting the Store register of other units to this building.",
  "group": "frame",
  "health": 100,
  "icon": "icons/frame__building_1x1_f.png",
  "id": "f_building1x1f",
  "name": "Storage Block (8)",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal": 10,
    "metalbar": 10
   },
   "kind": "construction",
   "seconds": 11.0
  },
  "size": "Small",
  "slots": {
   "storage": 8
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_robot_tech_basic",
   "t_robots_ai"
  ]
 },
 {
  "builtin": [
   "c_alien_deconstructor",
   "c_alien_powercore",
   "c_alien_storage_effect"
  ],
  "category": "building",
  "desc": "Alien pods for storage",
  "group": "frame",
  "health": 700,
  "icon": "icons/alien__alienbuilding_storage.png",
  "id": "f_alien_storage",
  "name": "Storage Pods",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_artifact": 1,
    "shaped_obsidian": 20
   },
   "kind": "construction",
   "seconds": 40.0
  },
  "size": "Alien",
  "slots": {
   "anomaly": 4,
   "storage": 14
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_faction_npc",
   "t_alien_production2"
  ]
 },
 {
  "builtin": [
   "c_alien_powercore",
   "c_socketbuilding_effect"
  ],
  "category": "building",
  "desc": "Evolved structure to be able to socket components",
  "group": "frame",
  "health": 1000,
  "icon": "icons/alien__alienbuilding_symbiotech.png",
  "id": "f_alien_socketbuilding",
  "name": "Symbiotech",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 30,
    "energized_artifact": 1,
    "shaped_obsidian": 20
   },
   "kind": "construction",
   "seconds": 40.0
  },
  "size": "Alien",
  "slots": {
   "anomaly": 1,
   "gas": 1,
   "storage": 5,
   "virus": 1
  },
  "sockets": {
   "Internal": 4,
   "Large": 1
  },
  "techs": [
   "t_alien_command2",
   "t_alien_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_fission_reactor"
  ],
  "category": "bot",
  "desc": "A human armored fighting vehicle with a turret mount",
  "group": "frame",
  "health": 700,
  "icon": "icons/human__human_tank_frame_02.png",
  "id": "f_human_tankframe",
  "name": "Tank Frame",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "ceramictiles": 20,
    "polymer": 5,
    "smallreactor": 1
   },
   "kind": "production",
   "producers": {
    "c_human_vehiclefactory": 36.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 2
  },
  "sockets": {
   "Internal": 1,
   "Medium": 1
  },
  "techs": [
   "t_human_defense2",
   "t_human_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_alien_field",
   "c_alien_powercore",
   "c_time_egg_transference"
  ],
  "category": "building",
  "desc": "Special alien item transference structure.",
  "group": "frame",
  "health": 700,
  "icon": "icons/alien__alienbuilding_egg.png",
  "id": "f_alien_time_egg",
  "name": "Time Egg",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 20,
    "crystalized_obsidian": 25,
    "energized_artifact": 1
   },
   "kind": "construction",
   "seconds": 60.0
  },
  "size": "Alien",
  "slots": {
   "anomaly": 1,
   "storage": 6
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_alien_faction_npc",
   "t_alien_production3"
  ]
 },
 {
  "category": "bot",
  "desc": "Small flying transport unit. Must be assigned to a drone port to take orders.",
  "group": "frame",
  "health": 5,
  "icon": "icons/frame__drone_transfer_b.png",
  "id": "f_drone_transfer_a2",
  "name": "Transfer Drone",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "engine": 1,
    "micropro": 1,
    "optic_cable": 5
   },
   "kind": "production",
   "producers": {
    "c_drone_comp": 24.0,
    "c_drone_launcher": 16.0,
    "c_drone_port": 24.0,
    "c_robotics_factory": 20.0
   }
  },
  "size": "Drone",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_adv_drones"
  ]
 },
 {
  "builtin": [
   "c_higrade_capacitor"
  ],
  "category": "bot",
  "desc": "A cargo bot that gives up components in favor of inventory space",
  "group": "frame",
  "health": 100,
  "icon": "icons/frame__transport_bot.png",
  "id": "f_transport_bot",
  "name": "Transport Bot",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 2,
    "hdframe": 5,
    "optic_cable": 5
   },
   "kind": "production",
   "producers": {
    "c_robotics_factory": 9.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 12
  },
  "sockets": {
   "Internal": 3
  },
  "techs": [
   "t_robotics2"
  ]
 },
 {
  "builtin": [
   "c_trilobyte_attack",
   "c_trilobyte_consume"
  ],
  "category": "bot",
  "desc": "",
  "group": "frame",
  "health": 14,
  "icon": "icons/bugs__trilobite.png",
  "id": "f_trilobyte1",
  "name": "Trilobyte",
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "bug_carapace": 20,
    "silica": 10,
    "virus_research_data": 1
   },
   "kind": "production",
   "producers": {
    "c_virus_decomposer": 9.0
   }
  },
  "size": "Virus",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 2
  }
 },
 {
  "builtin": [
   "c_trilobyte_attack_t3",
   "c_trilobyte_consume",
   "c_trilobyte_shield"
  ],
  "category": "hidden",
  "desc": "",
  "group": "frame",
  "health": 80,
  "icon": "icons/bugs__trilopew.png",
  "id": "f_trilobyte1b",
  "name": "Trilopew",
  "race": "virus",
  "recipe": null,
  "size": "Virus",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 2
  }
 },
 {
  "builtin": [
   "c_integrated_capacitor"
  ],
  "category": "bot",
  "desc": "A bot with two small components to allow complimentary functionality",
  "group": "frame",
  "health": 250,
  "icon": "icons/frame__bot_2s_a.png",
  "id": "f_bot_2s",
  "name": "Twinbot",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 5,
    "energized_plate": 10,
    "wire": 10
   },
   "kind": "production",
   "producers": {
    "c_robotics_factory": 12.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 4
  },
  "sockets": {
   "Internal": 2,
   "Small": 2
  },
  "techs": [
   "t_robotics0"
  ]
 },
 {
  "builtin": [
   "c_human_vehiclefactory",
   "c_integrated_micro_reactor"
  ],
  "category": "building",
  "desc": "A factory dedicated specifically to the production of vehicle units",
  "group": "frame",
  "health": 800,
  "icon": "icons/human__Human_Building_2x2_VehicleFactory_B.png",
  "id": "f_human_vehiclefactory",
  "name": "Vehicle Factory",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "ceramictiles": 30,
    "concreteslab": 20,
    "gearbox": 10
   },
   "kind": "construction",
   "seconds": 36.0
  },
  "size": "Human",
  "slots": {
   "storage": 8
  },
  "sockets": {
   "Internal": 2
  },
  "techs": [
   "t_human_defense2",
   "t_human_faction_npc"
  ]
 },
 {
  "category": "building",
  "desc": "Virus energy barrier",
  "group": "frame",
  "health": 1000,
  "icon": "icons/frame__Building_Wall_b.png",
  "id": "f_wall_vir",
  "name": "Virus Wall",
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_plate": 2,
    "infected_circuit_board": 2
   },
   "kind": "construction",
   "seconds": 8.0
  },
  "size": "Wall",
  "techs": [
   "t_robots_virus_vaccine"
  ]
 },
 {
  "category": "building",
  "desc": "",
  "group": "frame",
  "health": 150,
  "icon": "icons/frame__Building_Wall_a.png",
  "id": "f_wall",
  "name": "Wall",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal": 3,
    "metalbar": 3
   },
   "kind": "construction",
   "seconds": 8.0
  },
  "size": "Wall",
  "techs": [
   "t_robot_tech_basic",
   "t_robots_ai"
  ]
 },
 {
  "builtin": [
   "c_internal_transporter",
   "c_small_fusion_reactor"
  ],
  "category": "building",
  "desc": "Fusion powered structures store mass volumes of resources and expand the network range",
  "group": "frame",
  "health": 600,
  "icon": "icons/human__Human_Building_2x4_Warehouse.png",
  "id": "f_human_warehouse",
  "name": "Warehouse",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "concreteslab": 20,
    "steelblock": 20
   },
   "kind": "construction",
   "seconds": 30.0
  },
  "size": "Human",
  "slots": {
   "storage": 64
  },
  "sockets": {
   "Internal": 1
  },
  "techs": [
   "t_human_faction_npc",
   "t_human_industry1"
  ]
 },
 {
  "builtin": [
   "c_wasp_attack1"
  ],
  "category": "bot",
  "desc": "",
  "group": "frame",
  "health": 100,
  "icon": "icons/bugs__toxicWasp.png",
  "id": "f_wasp1",
  "name": "Wasp",
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "bug_carapace": 20,
    "silica": 10,
    "virus_research_data": 1
   },
   "kind": "production",
   "producers": {
    "c_virus_decomposer": 9.0
   }
  },
  "size": "Virus",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 2
  }
 },
 {
  "category": "other",
  "desc": "The ground foundation that gives a speed boost",
  "group": "frame",
  "health": 1,
  "icon": "icons/human__Human_Foundations_02.png",
  "id": "f_human_foundation2",
  "name": "White Markings",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "concreteslab": 3
   },
   "kind": "construction",
   "seconds": 1.0
  },
  "size": "Foundation",
  "techs": [
   "t_human_comm1",
   "t_human_faction_npc"
  ]
 },
 {
  "builtin": [
   "c_integrated_capacitor"
  ],
  "category": "bot",
  "desc": "Initial low-tech bots. Mount a single small component and have a single inventory.",
  "group": "frame",
  "health": 150,
  "icon": "icons/frame__bot_1s_a.png",
  "id": "f_bot_1s_a",
  "name": "Worker",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1,
    "metalbar": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 7.0,
    "c_carrier_factory": 7.0,
    "c_robotics_factory": 4.0
   }
  },
  "size": "Unit",
  "slots": {
   "storage": 1
  },
  "sockets": {
   "Internal": 2,
   "Small": 1
  },
  "techs": [
   "t_robot_tech_basic",
   "t_robots_ai"
  ]
 },
 {
  "category": "other",
  "desc": "The ground foundation that gives a speed boost",
  "group": "frame",
  "health": 1,
  "icon": "icons/human__Human_Foundations_03.png",
  "id": "f_human_foundation3",
  "name": "Yellow Markings",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "concreteslab": 3
   },
   "kind": "construction",
   "seconds": 1.0
  },
  "size": "Foundation",
  "techs": [
   "t_human_comm1",
   "t_human_faction_npc"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "An advanced AI core with control capabilities that interface with advanced technologies such as the Mothership navigation systems.\n\n<bl>Core Function</>: The ability to adapt and evolve to overcome adversity and improve efficiency",
  "group": "item",
  "icon": "icons/items__ai_core_PLAYER.png",
  "id": "bot_ai_core",
  "name": "AI Core",
  "race": "alien",
  "recipe": null,
  "stack": 1
 },
 {
  "category": "advanced_material",
  "desc": "A mysterious contraption of unknown origin",
  "group": "item",
  "icon": "icons/items__alien_artifact.png",
  "id": "alien_artifact",
  "name": "Alien Artifact",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 1,
    "obsidian_brick": 3
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 24.0,
    "c_heart_factory": 16.0,
    "c_reforming_pool": 6.0,
    "c_reforming_pool_comp": 12.0
   }
  },
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_tech_basic",
   "t_obsidian_maniputalion"
  ]
 },
 {
  "category": "research",
  "desc": "Partial data on alien technology. Further analysis required.",
  "group": "item",
  "icon": "icons/items__alien_datacube.png",
  "id": "alien_datacube",
  "name": "Alien Datacube",
  "race": "",
  "recipe": {
   "amount": 1,
   "inputs": {
    "anomaly_cluster": 1,
    "obsidian_brick": 5
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 60.0
   }
  },
  "stack": 20,
  "techs": [
   "t_energy_form"
  ]
 },
 {
  "category": "research",
  "desc": "Holds key Alien data and has interface ports for Alien structures",
  "group": "item",
  "icon": "icons/items__datakey_alien.png",
  "id": "datakey_alien",
  "name": "Alien Datakey",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "alien_research": 1,
    "datakey_blight": 1
   },
   "kind": "production",
   "producers": {
    "c_adv_alien_factory": 6.0
   }
  },
  "stack": 20,
  "techs": [
   "t_anomaly_technology"
  ]
 },
 {
  "category": "research",
  "desc": "Data analysis of alien technology",
  "group": "item",
  "icon": "icons/items__alien_research.png",
  "id": "alien_research",
  "name": "Alien Research",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "alien_datacube": 1,
    "datacube_matrix": 1
   },
   "kind": "production",
   "producers": {
    "c_data_analyzer": 80.0
   }
  },
  "stack": 20,
  "techs": [
   "t_anomaly_heart"
  ]
 },
 {
  "category": "simple_material",
  "desc": "Lightweight rods of pure Aluminum",
  "group": "item",
  "icon": "icons/items__aluminumcops.png",
  "id": "aluminiumrod",
  "name": "Aluminum Rod",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "laterite": 3,
    "metalore": 1
   },
   "kind": "production",
   "producers": {
    "c_human_commandcenter": 12.0,
    "c_human_factory": 12.0,
    "c_human_refinery": 8.0,
    "c_refinery": 24.0
   }
  },
  "stack": 20,
  "techs": [
   "t_extractor",
   "t_human_faction_npc",
   "t_human_tech_basic"
  ]
 },
 {
  "category": "simple_material",
  "desc": "Flat sheets of pure Aluminum",
  "group": "item",
  "icon": "icons/items__aluminumsheets.png",
  "id": "aluminiumsheet",
  "name": "Aluminum Sheet",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumrod": 1,
    "silica": 1
   },
   "kind": "production",
   "producers": {
    "c_human_commandcenter": 24.0,
    "c_human_factory": 30.0,
    "c_human_refinery": 20.0,
    "c_refinery": 40.0
   }
  },
  "stack": 20,
  "techs": [
   "t_extractor",
   "t_human_faction_npc",
   "t_human_tech_basic"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "A conscious ball of energy",
  "group": "item",
  "icon": "icons/items__anomaly_heart.png",
  "id": "anomaly_heart",
  "name": "Anomaly Heart",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "anomaly_cluster": 1,
    "blight_plasma": 20
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 60.0,
    "c_bloom_producer": 20.0,
    "c_heart_factory": 20.0,
    "c_space_elevator_factory": 30.0
   }
  },
  "stack": 5,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_tech_basic",
   "t_anomaly_heart"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "A particle of pure anomaly data. Can be caught in any anomaly container when non-magnified Blight Crystals are being mined nearby.",
  "group": "item",
  "icon": "icons/items__anomaly_particle.png",
  "id": "anomaly_particle",
  "name": "Anomaly Particle",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "unstable_matter": 1
   },
   "kind": "production",
   "producers": {
    "c_particle_forge": 30.0
   }
  },
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_tech_basic",
   "t_power_cores"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "A small beacon that can be built to mark locations on your minimap",
  "group": "item",
  "icon": "icons/items__beacon_material.png",
  "id": "beacon_frame",
  "name": "Beacon Kit",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "circuit_board": 1,
    "reinforced_plate": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 7.2
   }
  },
  "stack": 5,
  "techs": [
   "t_signals2"
  ]
 },
 {
  "category": "research",
  "desc": "Datakeys store key information and have interface ports for secure access points",
  "group": "item",
  "icon": "icons/items__datakey_empty.png",
  "id": "datakey",
  "name": "Blank Datakey",
  "race": "",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumrod": 10,
    "blightbar": 5
   },
   "kind": "production",
   "producers": {
    "c_assembler": 12.0,
    "c_human_datacomplex": 6.0
   }
  },
  "stack": 20,
  "techs": [
   "t_humanproduction"
  ]
 },
 {
  "category": "simple_material",
  "desc": "A bar of blight",
  "group": "item",
  "icon": "icons/items__blightbar.png",
  "id": "blightbar",
  "name": "Blight Bar",
  "race": "",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 5,
    "metalbar": 2
   },
   "kind": "production",
   "producers": {
    "c_human_refinery": 20.0,
    "c_refinery": 20.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_intel",
   "t_robots_blight_discovery"
  ]
 },
 {
  "category": "resource",
  "desc": "A crystal energized with power",
  "group": "item",
  "icon": "icons/items__blightcrystal.png",
  "id": "blight_crystal",
  "mining": {
   "c_adv_miner": 5.0,
   "c_alien_miner": 10.0,
   "c_human_miner": 6.0,
   "c_miner": 10.0
  },
  "name": "Blight Crystal Chunk",
  "race": "",
  "recipe": null,
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_tech_basic",
   "t_robotics_virus_discovery",
   "t_robots_blight_discovery"
  ]
 },
 {
  "category": "research",
  "desc": "Data collected by remote-unit observation and recording",
  "group": "item",
  "icon": "icons/items__blight_datacube.png",
  "id": "blight_datacube",
  "name": "Blight Datacube",
  "race": "",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_plasma": 5,
    "robot_datacube": 1
   },
   "kind": "production",
   "producers": {
    "c_human_aicenter": 48.0,
    "c_refinery": 60.0
   }
  },
  "stack": 20,
  "techs": [
   "t_blight_plasma"
  ]
 },
 {
  "category": "research",
  "desc": "Holds key Blight data and has a port interfacing with administrative consoles",
  "group": "item",
  "icon": "icons/items__datakey_blight.png",
  "id": "datakey_blight",
  "name": "Blight Datakey",
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "datakey_human": 1
   },
   "kind": "production",
   "producers": {
    "c_human_datacomplex": 6.0,
    "c_human_factory": 6.0,
    "c_human_science_analyzer_robots": 6.0
   }
  },
  "stack": 20,
  "techs": [
   "t_blight_conversion"
  ]
 },
 {
  "category": "resource",
  "desc": "Extracted blight gas essence. Needs a container component to be held.",
  "group": "item",
  "icon": "icons/items__blight_extraction.png",
  "id": "blight_extraction",
  "name": "Blight Gas",
  "race": "blight",
  "recipe": null,
  "stack": 100,
  "techs": [
   "t_robots_blight_discovery"
  ]
 },
 {
  "category": "simple_material",
  "desc": "Processed blight gas into a goop form",
  "group": "item",
  "icon": "icons/items__blight_plasma.png",
  "id": "blight_plasma",
  "name": "Blight Plasma",
  "race": "blight",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 5,
    "blight_extraction": 20
   },
   "kind": "production",
   "producers": {
    "c_human_datacomplex": 24.0,
    "c_refinery": 30.0
   }
  },
  "stack": 20,
  "techs": [
   "t_blight_research"
  ]
 },
 {
  "category": "research",
  "desc": "Scans of the hostile environment endemic to planet",
  "group": "item",
  "icon": "icons/items__blight_research.png",
  "id": "blight_research",
  "name": "Blight Research",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_datacube": 1,
    "datacube_matrix": 1
   },
   "kind": "production",
   "producers": {
    "c_data_analyzer": 80.0
   }
  },
  "stack": 20,
  "techs": [
   "t_blight_magnifier"
  ]
 },
 {
  "category": "resource",
  "desc": "Silica reinforced shell of bugs",
  "group": "item",
  "icon": "icons/items__bug_chitin.png",
  "id": "bug_carapace",
  "name": "Bug Chitin",
  "race": "",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 2,
    "silica": 2
   },
   "kind": "production",
   "producers": {
    "c_human_aicenter": 24.0,
    "c_mission_human_aicenter": 30.0,
    "c_refinery": 40.0
   }
  },
  "stack": 20,
  "techs": [
   "t_robotics_virus_discovery"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "Assemblage of microprocessors for advanced applications",
  "group": "item",
  "icon": "icons/items__cpu.png",
  "id": "cpu",
  "name": "CPU",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 5,
    "micropro": 1,
    "phase_leaf": 1
   },
   "kind": "production",
   "producers": {
    "c_alien_factory": 16.0,
    "c_alien_factory_comp": 16.0,
    "c_alien_factory_robots": 20.0
   }
  },
  "stack": 20,
  "techs": [
   "t_phase"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "Metal cables useful in building electronics",
  "group": "item",
  "icon": "icons/items__cable.png",
  "id": "cable",
  "name": "Cable",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal": 2,
    "silicon": 1,
    "wire": 2
   },
   "kind": "production",
   "producers": {
    "c_advanced_refinery": 4.0,
    "c_human_factory": 12.0,
    "c_refinery": 20.0
   }
  },
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_tech_basic",
   "t_human_electronics",
   "t_structures2"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "Silicon Carbide tiles for protection of space vehicles",
  "group": "item",
  "icon": "icons/items__ceramictile.png",
  "id": "ceramictiles",
  "name": "Ceramic Tiles",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "concreteslab": 2,
    "silicon": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_refinery": 50.0,
    "c_human_refinery": 30.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_faction_npc",
   "t_human_industry2"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "A board full of circuits",
  "group": "item",
  "icon": "icons/items__circuit_board.png",
  "id": "circuit_board",
  "name": "Circuit Board",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal": 5,
    "metalplate": 3
   },
   "kind": "production",
   "producers": {
    "c_assembler": 12.0,
    "c_human_factory": 8.0
   }
  },
  "stack": 20,
  "techs": [
   "t_robot_tech_basic"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "Plastic, resilient material for human units and buildings",
  "group": "item",
  "icon": "icons/items__polymer.png",
  "id": "polymer",
  "name": "Composite Mesh",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "ceramictiles": 3,
    "steelblock": 2
   },
   "kind": "production",
   "producers": {
    "c_advanced_refinery": 60.0,
    "c_human_factory": 40.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_faction_npc",
   "t_human_industry2"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "Concrete slab for making human foundations and buildings",
  "group": "item",
  "icon": "icons/items__concreteslab.png",
  "id": "concreteslab",
  "name": "Concrete Slab",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "laterite": 2,
    "silicon": 2
   },
   "kind": "production",
   "producers": {
    "c_advanced_refinery": 50.0,
    "c_human_factory_robots": 40.0,
    "c_human_refinery": 20.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_faction_npc",
   "t_human_tech_basic",
   "t_human_technology"
  ]
 },
 {
  "category": "resource",
  "desc": "An unprocessed grouping of raw crystals",
  "group": "item",
  "icon": "icons/items__rawcrystal.png",
  "id": "crystal",
  "mining": {
   "c_adv_miner": 2.4,
   "c_alien_miner": 5.0,
   "c_human_miner": 4.0,
   "c_miner": 5.0
  },
  "name": "Crystal Chunk",
  "race": "",
  "recipe": null,
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_tech_basic",
   "t_human_faction_npc",
   "t_human_tech_basic",
   "t_robot_tech_basic"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "A pile of ground crystal dust",
  "group": "item",
  "icon": "icons/items__crystalpowder.png",
  "id": "crystal_powder",
  "name": "Crystal Powder",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal": 3,
    "silica": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_refinery": 5.0,
    "c_human_factory": 8.0,
    "c_refinery": 24.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_faction_npc",
   "t_human_tech_basic",
   "t_research1"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "Restructured obsidian for better resonance with anomaly energies",
  "group": "item",
  "icon": "icons/items__crystalized_obsidian.png",
  "id": "crystalized_obsidian",
  "name": "Crystalized Obsidian",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_plasma": 5,
    "plasma_crystal": 5,
    "shaped_obsidian": 1,
    "unstable_matter": 1
   },
   "kind": "production",
   "producers": {
    "c_reforming_pool": 20.0,
    "c_reforming_pool_comp": 40.0
   }
  },
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_production2"
  ]
 },
 {
  "category": "research",
  "desc": "A construct that allows access to the dense layers of datacubes",
  "group": "item",
  "icon": "icons/items__simulationdata.png",
  "id": "datacube_matrix",
  "name": "Datacube Matrix",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 2,
    "optic_cable": 2
   },
   "kind": "production",
   "producers": {
    "c_robotics_factory": 64.0
   }
  },
  "stack": 20,
  "techs": [
   "t_robotics2"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "",
  "group": "item",
  "icon": "icons/items__anomaly_cluster.png",
  "id": "anomaly_cluster",
  "name": "Dense Anomaly Cluster",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "anomaly_particle": 5
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 60.0,
    "c_human_aicenter": 30.0,
    "c_human_science_analyzer_robots": 60.0,
    "c_mission_human_aicenter": 40.0
   }
  },
  "stack": 10,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_tech_basic",
   "t_energy_form",
   "t_power_cores"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "<hl>E</>mergent\n<hl>L</>ogistics\n<hl>A</>rtificial\n<hl>I</>ntelligence\n<hl>N</>etwork.\n\n<bl>Core Function</>: Responsible for guidance and assistance throughout our mission expanding our knowledge base into undiscovered technologies",
  "group": "item",
  "icon": "icons/items__ai_core_ELAIN.png",
  "id": "elain_ai_core",
  "name": "ELAIN AI Core",
  "race": "human",
  "recipe": null,
  "stack": 1
 },
 {
  "category": "research",
  "desc": "A databank that can hold research data",
  "group": "item",
  "icon": "icons/items__empty_databank.png",
  "id": "empty_databank",
  "name": "Empty Data Bank",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumsheet": 5,
    "steelblock": 2
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 40.0,
    "c_human_science_analyzer_robots": 64.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_comm1",
   "t_human_faction_npc"
  ]
 },
 {
  "category": "research",
  "desc": "A strange obsidian formation that pulses with energy",
  "group": "item",
  "icon": "icons/items__empty_research_artifact.png",
  "id": "empty_artifact_research",
  "name": "Empty Research Artifact",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_plasma": 10,
    "shaped_obsidian": 2,
    "unstable_matter": 1
   },
   "kind": "production",
   "producers": {
    "c_alien_droneport": 40.0,
    "c_alien_factory_robots": 60.0
   }
  },
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_producer"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "An activated alien artifact",
  "group": "item",
  "icon": "icons/items__alien_artifact_energized.png",
  "id": "energized_artifact",
  "name": "Energized Artifact",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "alien_artifact": 1,
    "anomaly_heart": 1
   },
   "kind": "production",
   "producers": {
    "c_alien_factory_robots": 24.0,
    "c_heart_factory": 12.0,
    "c_reforming_pool": 6.0,
    "c_reforming_pool_comp": 18.0,
    "c_space_elevator_factory": 2.0
   }
  },
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_tech_basic",
   "t_energy_manipulation"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "Machine-pressed frame built for heavy-duty applications",
  "group": "item",
  "icon": "icons/items__energized_plate.png",
  "id": "energized_plate",
  "name": "Energized Plate",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal": 2,
    "reinforced_plate": 2
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 40.0,
    "c_robotics_factory": 20.0
   }
  },
  "stack": 20,
  "techs": [
   "t_robotics10"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "Develop Human Flight Capability",
  "group": "item",
  "icon": "icons/items__human__engine.png",
  "id": "engine",
  "name": "Engine",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumsheet": 10,
    "smallreactor": 1
   },
   "kind": "production",
   "producers": {
    "c_human_factory_robots": 40.0,
    "c_human_vehiclefactory": 20.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_tech_basic",
   "t_humanproduction"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "Consumed to provide energy to Fusion Reactors",
  "group": "item",
  "icon": "icons/items__reactor_rods_enriched.png",
  "id": "enriched_fuel_rod",
  "name": "Enriched Reactor Fuel Rods",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "fuel_rod": 10,
    "steelblock": 1
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 50.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_defense3",
   "t_human_faction_npc"
  ]
 },
 {
  "category": "simple_material",
  "desc": "Machine-pressed and formed metal foundation",
  "group": "item",
  "icon": "icons/items__foundation_plate.png",
  "id": "foundationplate",
  "name": "Foundation Plate",
  "race": "robot",
  "recipe": {
   "amount": 5,
   "inputs": {
    "metalbar": 1
   },
   "kind": "production",
   "producers": {
    "c_fabricator": 1.0
   }
  },
  "stack": 40,
  "techs": [
   "t_robot_tech_basic",
   "t_robots_ai"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "Electrodes, but fused",
  "group": "item",
  "icon": "icons/items__fused_electrodes.png",
  "id": "fused_electrodes",
  "name": "Fused Electrodes",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "refined_crystal": 2,
    "silicon": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_refinery": 60.0
   }
  },
  "stack": 20,
  "techs": [
   "t_structures5"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "Useful for repairing Human technology",
  "group": "item",
  "icon": "icons/items__human__gearbox.png",
  "id": "gearbox",
  "name": "Gear Box",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumrod": 1,
    "metalbar": 2
   },
   "kind": "production",
   "producers": {
    "c_advanced_assembler": 40.0,
    "c_human_barracks": 10.0,
    "c_human_commandcenter": 20.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_defense1",
   "t_human_faction_npc"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "The advanced controller unit of HIGGS",
  "group": "item",
  "icon": "icons/items__ai_core_HIGGS.png",
  "id": "higgs_ai_ac",
  "name": "HIGGS AI Core",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "elain_ai_core": 1,
    "higgs_source_code": 1
   },
   "kind": "production",
   "producers": {
    "c_human_aicenter": 20.0,
    "c_human_science_analyzer_robots": 60.0,
    "c_mission_human_aicenter": 30.0
   }
  },
  "stack": 1
 },
 {
  "category": "hitech_material",
  "desc": "Advanced HIGGS controller, but all smashed up",
  "group": "item",
  "icon": "icons/items__ai_HIGGS_broken.png",
  "id": "higgs_broken_core",
  "name": "HIGGS Broken Core",
  "race": "human",
  "recipe": null,
  "stack": 1
 },
 {
  "category": "hitech_material",
  "desc": "The advanced controller unit of HIGGS, but it is not syncing properly",
  "group": "item",
  "icon": "icons/items__ai_out-of-phase-HIGGS.png",
  "id": "higgs_oop_ai_core",
  "name": "HIGGS Out-of-Phase AI Core",
  "race": "human",
  "recipe": null,
  "stack": 1
 },
 {
  "category": "hitech_material",
  "desc": "Evolved HIGGS data",
  "group": "item",
  "icon": "icons/items__code_HIGGS.png",
  "id": "higgs_source_code",
  "name": "HIGGS Source Code",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_extraction": 20,
    "virus_source_code": 1
   },
   "kind": "production",
   "producers": {
    "c_human_datacomplex": 24.0
   }
  },
  "stack": 1
 },
 {
  "category": "hitech_material",
  "desc": "Machine-pressed frame built for heavy-duty applications",
  "group": "item",
  "icon": "icons/items__high_density_frame.png",
  "id": "hdframe",
  "name": "High-Density Frame",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "energized_plate": 3,
    "wire": 3
   },
   "kind": "production",
   "producers": {
    "c_robotics_factory": 30.0
   }
  },
  "stack": 20,
  "techs": [
   "t_research1"
  ]
 },
 {
  "category": "research",
  "desc": "A databank that holds human research data",
  "group": "item",
  "icon": "icons/items__human_databank.png",
  "id": "human_databank",
  "name": "Human Data Bank",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "empty_databank": 1,
    "human_datacube": 1
   },
   "kind": "production",
   "producers": {
    "c_human_aicenter": 32.0,
    "c_human_science_analyzer_robots": 48.0,
    "c_mission_human_aicenter": 40.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_comm2",
   "t_human_faction_npc"
  ]
 },
 {
  "category": "research",
  "desc": "Data collected by remote-unit observation and recording",
  "group": "item",
  "icon": "icons/items__human_datacube.png",
  "id": "human_datacube",
  "name": "Human Datacube",
  "race": "",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 1,
    "laterite": 5
   },
   "kind": "production",
   "producers": {
    "c_human_aicenter": 60.0,
    "c_human_factory": 80.0,
    "c_human_factory_robots": 80.0
   }
  },
  "stack": 20,
  "techs": [
   "t_extractor",
   "t_robots_human_discovery"
  ]
 },
 {
  "category": "research",
  "desc": "Holds key Human data and Human research analysis",
  "group": "item",
  "icon": "icons/items__datakey_human.png",
  "id": "datakey_human",
  "name": "Human Datakey",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "datakey": 1,
    "human_research": 1
   },
   "kind": "production",
   "producers": {
    "c_human_datacomplex": 6.0,
    "c_human_science_analyzer_robots": 6.0
   }
  },
  "stack": 20,
  "techs": [
   "t_hacking_tool"
  ]
 },
 {
  "category": "research",
  "desc": "Data analysis of human technology",
  "group": "item",
  "icon": "icons/items__human_research.png",
  "id": "human_research",
  "name": "Human Research",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "datacube_matrix": 1,
    "human_datacube": 1
   },
   "kind": "production",
   "producers": {
    "c_data_analyzer": 80.0
   }
  },
  "stack": 20,
  "techs": [
   "t_ldframe"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "Simple semiconducting device used in electronics",
  "group": "item",
  "icon": "icons/items__icchip.png",
  "id": "icchip",
  "name": "IC Chip",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "cable": 3,
    "circuit_board": 5,
    "silicon": 3
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 40.0,
    "c_robotics_factory": 60.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_electronics",
   "t_human_faction_npc",
   "t_structures4"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "Virus infected circuit board. Can be used to override security systems.",
  "group": "item",
  "icon": "icons/items__infected_circuit_board.png",
  "id": "infected_circuit_board",
  "name": "Infected Circuit Board",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "bug_carapace": 1,
    "circuit_board": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 24.0,
    "c_human_aicenter": 16.0,
    "c_mission_human_aicenter": 20.0
   }
  },
  "stack": 20,
  "techs": [
   "t_robotics_virus_discovery"
  ]
 },
 {
  "category": "resource",
  "desc": "Black, volcanic ore infected with the virus",
  "group": "item",
  "icon": "icons/items__obsidian_infected.png",
  "id": "obsidian_infected",
  "name": "Infected Obsidian Chunk",
  "race": "virus",
  "recipe": null,
  "stack": 20,
  "techs": [
   "t_robots_virus_bugs"
  ]
 },
 {
  "category": "resource",
  "desc": "Unprocessed rocks rich in Aluminum",
  "group": "item",
  "icon": "icons/items__laterite.png",
  "id": "laterite",
  "mining": {
   "c_alien_miner": 6.0,
   "c_extractor": 6.0,
   "c_human_miner": 6.0
  },
  "name": "Laterite Ore",
  "race": "",
  "recipe": null,
  "stack": 20,
  "techs": [
   "t_human_faction_npc",
   "t_human_intel",
   "t_human_tech_basic"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "Machine-pressed frame built for low weight applications",
  "group": "item",
  "icon": "icons/items__low_density_frame.png",
  "id": "ldframe",
  "name": "Low-Density Frame",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumrod": 3,
    "aluminiumsheet": 3
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 24.0,
    "c_human_factory_robots": 40.0
   }
  },
  "stack": 20,
  "techs": [
   "t_ldframe"
  ]
 },
 {
  "category": "simple_material",
  "desc": "Bars of metal created from smelted ore",
  "group": "item",
  "icon": "icons/items__metalbar.png",
  "id": "metalbar",
  "name": "Metal Bar",
  "race": "",
  "recipe": {
   "amount": 1,
   "inputs": {
    "metalore": 1
   },
   "kind": "production",
   "producers": {
    "c_fabricator": 4.0,
    "c_human_refinery": 8.0,
    "c_reforming_pool": 8.0
   }
  },
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_tech_basic",
   "t_human_faction_npc",
   "t_human_tech_basic",
   "t_robot_tech_basic",
   "t_robots_discovery"
  ]
 },
 {
  "category": "resource",
  "desc": "Rock permeated with shiny fragments of strong building material",
  "group": "item",
  "icon": "icons/items__metalore.png",
  "id": "metalore",
  "mining": {
   "c_adv_miner": 3.0,
   "c_alien_miner": 6.0,
   "c_human_miner": 4.0,
   "c_miner": 6.0
  },
  "name": "Metal Ore",
  "race": "",
  "recipe": null,
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_tech_basic",
   "t_human_faction_npc",
   "t_human_tech_basic",
   "t_robot_tech_basic"
  ]
 },
 {
  "category": "simple_material",
  "desc": "Flat, heavy sheets created from smelted ore",
  "group": "item",
  "icon": "icons/items__metalplate.png",
  "id": "metalplate",
  "name": "Metal Plate",
  "race": "",
  "recipe": {
   "amount": 1,
   "inputs": {
    "metalbar": 2
   },
   "kind": "production",
   "producers": {
    "c_fabricator": 6.0,
    "c_human_refinery": 12.0,
    "c_reforming_pool": 12.0
   }
  },
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_tech_basic",
   "t_human_faction_npc",
   "t_human_tech_basic",
   "t_robot_tech_basic",
   "t_robots_discovery"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "Man-made data processing unit",
  "group": "item",
  "icon": "icons/items__microprocessor.png",
  "id": "micropro",
  "name": "Microprocessor",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_crystal": 10,
    "blight_plasma": 5,
    "icchip": 1
   },
   "kind": "production",
   "producers": {
    "c_human_factory": 10.0,
    "c_human_factory_robots": 20.0,
    "c_robotics_factory": 40.0
   }
  },
  "stack": 20,
  "techs": [
   "t_extractor"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "Useful for repairing Human technology",
  "group": "item",
  "icon": "icons/items__human__microscope.png",
  "id": "microscope",
  "name": "Microscope",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "ldframe": 1,
    "transformer": 1,
    "wire": 1
   },
   "kind": "production",
   "producers": {
    "c_human_aicenter": 20.0,
    "c_human_factory": 60.0,
    "c_human_factory_robots": 40.0
   }
  },
  "stack": 20,
  "techs": [
   "t_ldframe"
  ]
 },
 {
  "category": "research",
  "desc": "A cocktail of research data",
  "group": "item",
  "icon": "icons/items__rainbow_research.png",
  "id": "rainbow_research",
  "name": "Multi-Cube",
  "race": "",
  "recipe": {
   "amount": 1,
   "inputs": {
    "alien_research": 1,
    "blight_research": 1,
    "human_research": 1,
    "robot_research": 1,
    "virus_research": 1
   },
   "kind": "production",
   "producers": {
    "c_data_analyzer": 80.0
   }
  },
  "stack": 20,
  "techs": [
   "t_robotics3"
  ]
 },
 {
  "category": "research",
  "desc": "Ultra frames that integrate the full range of technologies",
  "group": "item",
  "icon": "icons/items__rainbow_frame.png",
  "id": "rainbowframe",
  "name": "Multi-Frame",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystalized_obsidian": 3,
    "obsidian_infected": 3,
    "uframe": 1
   },
   "kind": "production",
   "producers": {
    "c_particle_forge": 50.0
   }
  },
  "stack": 20,
  "techs": [
   "t_robotics4"
  ]
 },
 {
  "category": "research",
  "desc": "A skeleton key",
  "group": "item",
  "icon": "icons/items__datakey_rainbow.png",
  "id": "datakey_rainbow",
  "name": "Multi-Key",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "datakey_alien": 1,
    "datakey_blight": 1,
    "datakey_human": 1,
    "datakey_robot": 1,
    "datakey_virus": 1
   },
   "kind": "production",
   "producers": {
    "c_adv_alien_factory": 6.0
   }
  },
  "stack": 20,
  "techs": [
   "t_simulator_robots"
  ]
 },
 {
  "category": "simple_material",
  "desc": "Volcanic rock that has been formed into bricks",
  "group": "item",
  "icon": "icons/items__obsidianbrick.png",
  "id": "obsidian_brick",
  "name": "Obsidian Brick",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "obsidian": 2,
    "silica": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_refinery": 12.0,
    "c_alien_droneport": 2.0,
    "c_heart_factory": 6.0,
    "c_human_refinery": 6.0,
    "c_reforming_pool": 2.0,
    "c_reforming_pool_comp": 6.0
   }
  },
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_tech_basic",
   "t_robots_alien_discovery"
  ]
 },
 {
  "category": "resource",
  "desc": "Black, volcanic ore",
  "group": "item",
  "icon": "icons/items__obsidian.png",
  "id": "obsidian",
  "mining": {
   "c_alien_miner": 10.0,
   "c_extractor": 10.0,
   "c_human_miner": 6.0,
   "c_virus_claws": 10.0
  },
  "name": "Obsidian Chunk",
  "race": "",
  "recipe": null,
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_tech_basic",
   "t_blight_visibility",
   "t_robots_alien_discovery"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "Cable that sends signals using light",
  "group": "item",
  "icon": "icons/items__optic_cable.png",
  "id": "optic_cable",
  "name": "Optic Cable",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "cable": 2,
    "refined_crystal": 2
   },
   "kind": "production",
   "producers": {
    "c_advanced_refinery": 7.0,
    "c_refinery": 40.0
   }
  },
  "stack": 20,
  "techs": [
   "t_robotics2"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "A leave that shifts and shimmers in place",
  "group": "item",
  "icon": "icons/items__leaves_phase.png",
  "id": "phase_leaf",
  "name": "Phase Leaf",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_plasma": 5,
    "obsidian_brick": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_refinery": 40.0,
    "c_alien_droneport": 20.0
   }
  },
  "stack": 10,
  "techs": [
   "t_phase"
  ]
 },
 {
  "category": "resource",
  "desc": "Crystal energized with plasma",
  "group": "item",
  "icon": "icons/items__energized_crystal.png",
  "id": "plasma_crystal",
  "name": "Plasma Crystal",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_plasma": 5,
    "crystal": 5
   },
   "kind": "production",
   "producers": {
    "c_alien_droneport": 20.0,
    "c_bloom_producer": 20.0
   }
  },
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_feeder"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "A flower petal infused with power",
  "group": "item",
  "icon": "icons/items__leaves_power.png",
  "id": "power_petal",
  "name": "Power Petal",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blight_extraction": 10,
    "obsidian_brick": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_refinery": 30.0,
    "c_alien_droneport": 20.0
   }
  },
  "stack": 10,
  "techs": [
   "t_energy_folding"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "Consumed to provide energy to Micro Reactors",
  "group": "item",
  "icon": "icons/items__reactor_fuel_rods.png",
  "id": "fuel_rod",
  "name": "Reactor Fuel Rods",
  "race": "human",
  "recipe": {
   "amount": 5,
   "inputs": {
    "crystal": 5,
    "laterite": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_refinery": 20.0,
    "c_human_commandcenter": 10.0,
    "c_human_refinery": 5.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_faction_npc",
   "t_human_industry1"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "A single polished crystal",
  "group": "item",
  "icon": "icons/items__refinedcrystal.png",
  "id": "refined_crystal",
  "name": "Refined Crystal",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal_powder": 3,
    "energized_plate": 1
   },
   "kind": "production",
   "producers": {
    "c_advanced_refinery": 8.0,
    "c_refinery": 40.0
   }
  },
  "stack": 20,
  "techs": [
   "t_structures2"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "Plates re-engineered with added strength and durability",
  "group": "item",
  "icon": "icons/items__reinforced_plate.png",
  "id": "reinforced_plate",
  "name": "Reinforced Plate",
  "race": "",
  "recipe": {
   "amount": 1,
   "inputs": {
    "metalbar": 2,
    "metalplate": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 8.0,
    "c_human_factory": 8.0,
    "c_reforming_pool": 16.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_faction_npc",
   "t_human_intel",
   "t_human_tech_basic",
   "t_structures1"
  ]
 },
 {
  "category": "research",
  "desc": "A strange obsidian formation that pulses with energy",
  "group": "item",
  "icon": "icons/items__research_artifact.png",
  "id": "alien_artifact_research",
  "name": "Research Artifact",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "empty_artifact_research": 2,
    "energized_artifact": 1
   },
   "kind": "production",
   "producers": {
    "c_reforming_pool": 40.0,
    "c_reforming_pool_comp": 80.0
   }
  },
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_production2"
  ]
 },
 {
  "category": "research",
  "desc": "Holds key Robot and Simulation data",
  "group": "item",
  "icon": "icons/items__datakey_robot.png",
  "id": "datakey_robot",
  "name": "Robot Datakey",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "datakey": 1,
    "robot_research": 1
   },
   "kind": "production",
   "producers": {
    "c_data_analyzer": 6.0,
    "c_human_datacomplex": 6.0
   }
  },
  "stack": 20,
  "techs": [
   "t_robotics4"
  ]
 },
 {
  "category": "research",
  "desc": "A cube of incredibly dense data, the result of running millions of simulations",
  "group": "item",
  "icon": "icons/items__robot_research_cube.png",
  "id": "robot_datacube",
  "name": "Robotics Datacube",
  "race": "",
  "recipe": {
   "amount": 1,
   "inputs": {
    "crystal_powder": 2,
    "hdframe": 1
   },
   "kind": "production",
   "producers": {
    "c_robotics_factory": 60.0
   }
  },
  "stack": 20
 },
 {
  "category": "research",
  "desc": "Allows for advanced robotic technology",
  "group": "item",
  "icon": "icons/items__robot_research.png",
  "id": "robot_research",
  "name": "Robotics Research",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "datacube_matrix": 1,
    "robot_datacube": 1
   },
   "kind": "production",
   "producers": {
    "c_data_analyzer": 80.0
   }
  },
  "stack": 20,
  "techs": [
   "t_research2"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "Obsidian shapes formed from manipulating obsidian sub-structures",
  "group": "item",
  "icon": "icons/items__shaped_obsidian.png",
  "id": "shaped_obsidian",
  "name": "Shaped Obsidian",
  "race": "alien",
  "recipe": {
   "amount": 1,
   "inputs": {
    "obsidian_brick": 4
   },
   "kind": "production",
   "producers": {
    "c_advanced_refinery": 24.0,
    "c_alien_droneport": 6.0,
    "c_alien_factory_robots": 40.0,
    "c_heart_factory": 12.0,
    "c_reforming_pool": 4.0,
    "c_reforming_pool_comp": 12.0
   }
  },
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_tech_basic",
   "t_obsidian_maniputalion"
  ]
 },
 {
  "category": "resource",
  "desc": "Silica sand, usually found at high altitudes",
  "group": "item",
  "icon": "icons/items__silica.png",
  "id": "silica",
  "mining": {
   "c_adv_miner": 3.0,
   "c_alien_miner": 6.0,
   "c_human_miner": 4.0,
   "c_miner": 6.0
  },
  "name": "Silica Sand",
  "race": "",
  "recipe": null,
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_tech_basic",
   "t_human_faction_npc",
   "t_human_tech_basic",
   "t_robot_tech_basic"
  ]
 },
 {
  "category": "simple_material",
  "desc": "Silica that has been refined into pure silicon rods",
  "group": "item",
  "icon": "icons/items__silicon.png",
  "id": "silicon",
  "name": "Silicon",
  "race": "",
  "recipe": {
   "amount": 1,
   "inputs": {
    "silica": 2
   },
   "kind": "production",
   "producers": {
    "c_fabricator": 16.0,
    "c_human_refinery": 12.0
   }
  },
  "stack": 20,
  "techs": [
   "t_alien_faction_npc",
   "t_alien_tech_basic",
   "t_human_faction_npc",
   "t_human_tech_basic",
   "t_robotics10"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "Mini Power Reactor for Small Units",
  "group": "item",
  "icon": "icons/items__human__smallreactor.png",
  "id": "smallreactor",
  "name": "Small Modular Reactor",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "blightbar": 1,
    "transformer": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 40.0,
    "c_human_factory_robots": 30.0,
    "c_human_vehiclefactory": 10.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_faction_npc",
   "t_human_intel",
   "t_human_tech_basic"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "Steel blocks for building human ground units",
  "group": "item",
  "icon": "icons/items__steelblock.png",
  "id": "steelblock",
  "name": "Steel Block",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "aluminiumrod": 1,
    "metalbar": 2
   },
   "kind": "production",
   "producers": {
    "c_advanced_refinery": 60.0,
    "c_human_refinery": 40.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_faction_npc",
   "t_human_industry1"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "Useful for repairing Human technology",
  "group": "item",
  "icon": "icons/items__human__transformer.png",
  "id": "transformer",
  "name": "Transformer",
  "race": "human",
  "recipe": {
   "amount": 1,
   "inputs": {
    "reinforced_plate": 1
   },
   "kind": "production",
   "producers": {
    "c_assembler": 30.0,
    "c_human_factory_robots": 20.0,
    "c_human_vehiclefactory": 6.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_faction_npc",
   "t_human_tech_basic"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "Micro layered high and low density frames",
  "group": "item",
  "icon": "icons/items__ultra_frame.png",
  "id": "uframe",
  "name": "Ultra Frame",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "hdframe": 5,
    "ldframe": 5
   },
   "kind": "production",
   "producers": {
    "c_advanced_refinery": 48.0
   }
  },
  "stack": 20,
  "techs": [
   "t_structures5"
  ]
 },
 {
  "category": "advanced_material",
  "desc": "Unstable Matter",
  "group": "item",
  "icon": "icons/items__unstable_matter.png",
  "id": "unstable_matter",
  "name": "Unstable Matter",
  "race": "",
  "recipe": null,
  "stack": 20
 },
 {
  "category": "research",
  "desc": "A section of virus code, needed to learn the nature of the virus",
  "group": "item",
  "icon": "icons/items__virus_research_data.png",
  "id": "virus_research_data",
  "name": "Virus Datacube",
  "race": "",
  "recipe": {
   "amount": 1,
   "inputs": {
    "infected_circuit_board": 1,
    "robot_datacube": 1
   },
   "kind": "production",
   "producers": {
    "c_virus_decomposer": 60.0
   }
  },
  "stack": 20,
  "techs": [
   "t_robots_recycling"
  ]
 },
 {
  "category": "research",
  "desc": "Holds key Virus data and has a port for hacking into administrative consoles",
  "group": "item",
  "icon": "icons/items__datakey_virus.png",
  "id": "datakey_virus",
  "name": "Virus Datakey",
  "race": "virus",
  "recipe": {
   "amount": 1,
   "inputs": {
    "datakey_human": 1,
    "virus_source_code": 1
   },
   "kind": "production",
   "producers": {
    "c_human_datacomplex": 6.0,
    "c_human_science_analyzer_robots": 6.0
   }
  },
  "stack": 20,
  "techs": [
   "t_robots_antivirus"
  ]
 },
 {
  "category": "research",
  "desc": "Computer-modeled analysis of the viral pathogen",
  "group": "item",
  "icon": "icons/items__virus_research.png",
  "id": "virus_research",
  "name": "Virus Research",
  "race": "robot",
  "recipe": {
   "amount": 1,
   "inputs": {
    "datacube_matrix": 1,
    "virus_research_data": 1
   },
   "kind": "production",
   "producers": {
    "c_data_analyzer": 80.0
   }
  },
  "stack": 20,
  "techs": [
   "t_robots_virus_vaccine"
  ]
 },
 {
  "category": "hitech_material",
  "desc": "A seemingly malicious piece of source code that tries to alter the structures of infected systems. Recovered from a Glitch bot using a Cure Virus and Containment Component.",
  "group": "item",
  "icon": "icons/items__code_virus.png",
  "id": "virus_source_code",
  "name": "Virus Source Code",
  "race": "virus",
  "recipe": null,
  "stack": 1,
  "techs": [
   "t_robots_virus_vaccine"
  ]
 },
 {
  "category": "simple_material",
  "desc": "Metal cables useful in building electronics",
  "group": "item",
  "icon": "icons/items__wire.png",
  "id": "wire",
  "name": "Wire",
  "race": "",
  "recipe": {
   "amount": 1,
   "inputs": {
    "metalplate": 1,
    "silica": 1
   },
   "kind": "production",
   "producers": {
    "c_fabricator": 16.0,
    "c_human_refinery": 12.0
   }
  },
  "stack": 20,
  "techs": [
   "t_human_electronics",
   "t_human_faction_npc",
   "t_robotics0"
  ]
 }
];
window.DESYNCED_TECH = {
 "branches": [
  {
   "icon": "icons/skin__Icons__Special__Technologies__Virus.png",
   "name": "Virus",
   "subs": [
    {
     "icon": "icons/skin__Icons__Special__Technologies__Virus.png",
     "name": "Virus"
    }
   ]
  },
  {
   "icon": "icons/skin__Icons__Special__Technologies__Human.png",
   "name": "Human",
   "subs": [
    {
     "icon": "icons/skin__Icons__Special__Technologies__Human.png",
     "name": "Human"
    },
    {
     "icon": "icons/skin__Icons__Special__Technologies__Human.png",
     "name": "Humanity"
    }
   ]
  },
  {
   "icon": "icons/skin__Icons__Special__Technologies__Robots.png",
   "name": "Robots",
   "subs": [
    {
     "icon": "icons/skin__Icons__Special__Technologies__Basic.png",
     "name": "Basic"
    },
    {
     "icon": "icons/skin__Icons__Special__Technologies__Robots.png",
     "name": "Advanced"
    },
    {
     "icon": "icons/skin__Icons__Special__Technologies__Robots.png",
     "name": "Hybrid"
    }
   ]
  },
  {
   "icon": "icons/skin__Icons__Special__Technologies__Aliens.png",
   "name": "Alien",
   "subs": [
    {
     "icon": "icons/skin__Icons__Special__Technologies__Aliens.png",
     "name": "Alien"
    },
    {
     "icon": "icons/skin__Icons__Special__Technologies__Aliens.png",
     "name": "Energetics"
    }
   ]
  },
  {
   "icon": "icons/skin__Icons__Special__Technologies__Blight.png",
   "name": "Blight",
   "subs": [
    {
     "icon": "icons/skin__Icons__Special__Technologies__Blight.png",
     "name": "Blight"
    }
   ]
  },
  {
   "icon": null,
   "name": "Story & Start",
   "subs": [
    {
     "icon": null,
     "name": "Story"
    },
    {
     "icon": null,
     "name": "Start"
    }
   ]
  }
 ],
 "techs": [
  {
   "category": "Human",
   "cost": {
    "engine": 20
   },
   "desc": "Allows construction of drones and related facilities",
   "icon": "icons/textures__tech__flight.png",
   "id": "t_adv_drones",
   "name": "Advanced Drones",
   "order": 3,
   "requires": [
    "t_human_intel"
   ],
   "seconds": 3200.0,
   "unlocks": [
    "c_drone_launcher",
    "f_drone_transfer_a2",
    "f_drone_miner_a"
   ]
  },
  {
   "category": "Energetics",
   "cost": {
    "empty_artifact_research": 80
   },
   "desc": "Alien quantum wave and vibration transference",
   "icon": "icons/textures__tech__alien__energetics__energetics_comm_2.png",
   "id": "t_alien_command2",
   "name": "The Nexus Web",
   "order": null,
   "requires": [
    "t_alien_feeder"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "f_alien_sensortower",
    "f_alien_teleporter",
    "f_alien_socketbuilding",
    "f_alien_observer"
   ]
  },
  {
   "category": "Energetics",
   "cost": {
    "alien_artifact_research": 60,
    "crystalized_obsidian": 30
   },
   "desc": "Alien Overmind of expanded consciousness and communication",
   "icon": "icons/textures__tech__alien__energetics__energetics_comm_3.png",
   "id": "t_alien_command3",
   "name": "Vortex of Voices",
   "order": null,
   "requires": [
    "t_alien_command2"
   ],
   "seconds": 7200.0,
   "unlocks": [
    "f_alien_heart_shard",
    "f_alien_console"
   ]
  },
  {
   "category": "Energetics",
   "cost": {
    "empty_artifact_research": 40,
    "plasma_crystal": 40
   },
   "desc": "Alien power focus and amplification",
   "icon": "icons/textures__tech__alien__energetics__energetics_2.png",
   "id": "t_alien_energetics2",
   "name": "Ion Forge",
   "order": null,
   "requires": [
    "t_alien_extractor"
   ],
   "seconds": 4000.0,
   "unlocks": [
    "f_alien_soldier",
    "f_alien_turret",
    "f_alien_tankframe",
    "c_alien_ion_lance"
   ]
  },
  {
   "category": "Energetics",
   "cost": {
    "alien_artifact_research": 40,
    "crystalized_obsidian": 20
   },
   "desc": "Alien power focus and amplification",
   "icon": "icons/textures__tech__alien__energetics__energetics_3.png",
   "id": "t_alien_energetics3",
   "name": "Aurora Storm",
   "order": null,
   "requires": [
    "t_alien_energetics2"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "f_alien_hvy_soldier",
    "f_alien_monolith"
   ]
  },
  {
   "category": "Energetics",
   "cost": {
    "alien_artifact": 20,
    "plasma_crystal": 40
   },
   "desc": "Alien power and units formation",
   "icon": "icons/textures__tech__alien__energetics__energetics_1.png",
   "id": "t_alien_extractor",
   "name": "Paragenic Crucible",
   "order": 3,
   "requires": [
    "t_anomaly_technology"
   ],
   "seconds": 3200.0,
   "unlocks": [
    "f_alien_producer",
    "f_alien_scout",
    "f_alien_pincer"
   ]
  },
  {
   "category": "Start",
   "cost": {},
   "desc": "",
   "icon": "icons/skin__Icons__Special__Technologies__Aliens.png",
   "id": "t_alien_faction_npc",
   "name": "Alien Technology",
   "order": null,
   "requires": [],
   "seconds": 0,
   "unlocks": [
    "metalore",
    "crystal",
    "metalbar",
    "metalplate",
    "silica",
    "silicon",
    "cable",
    "obsidian",
    "blight_crystal",
    "anomaly_particle",
    "anomaly_cluster",
    "anomaly_heart",
    "obsidian_brick",
    "shaped_obsidian",
    "alien_artifact",
    "energized_artifact",
    "f_alien_researcher",
    "f_alien_extractor",
    "f_alien_miner",
    "f_alien_transport",
    "empty_artifact_research",
    "f_alien_powergenerator",
    "f_alien_feeder",
    "f_alien_worker",
    "f_alien_pylon",
    "plasma_crystal",
    "f_alien_producer",
    "f_alien_scout",
    "f_alien_pincer",
    "f_alien_storage",
    "f_alien_reformingpool",
    "alien_artifact_research",
    "crystalized_obsidian",
    "c_anomaly_lattice",
    "f_alien_sensortower",
    "f_alien_teleporter",
    "f_alien_socketbuilding",
    "f_alien_observer",
    "f_alien_soldier",
    "f_alien_turret",
    "f_alien_tankframe",
    "c_alien_ion_lance",
    "f_alien_time_egg",
    "f_alien_probe",
    "f_alien_heart_shard",
    "f_alien_console",
    "f_alien_hvy_soldier",
    "f_alien_monolith"
   ]
  },
  {
   "category": "Energetics",
   "cost": {
    "alien_artifact": 30
   },
   "desc": "Alien core communication mindscape",
   "icon": "icons/textures__tech__alien__energetics__energetics_comm_1.png",
   "id": "t_alien_feeder",
   "name": "The Nexasphere",
   "order": 2,
   "requires": [
    "t_anomaly_technology"
   ],
   "seconds": 4000.0,
   "unlocks": [
    "f_alien_researcher",
    "f_alien_feeder",
    "f_alien_worker",
    "f_alien_pylon",
    "plasma_crystal"
   ]
  },
  {
   "category": "Energetics",
   "cost": {
    "alien_artifact": 20,
    "blight_plasma": 20
   },
   "desc": "Alien Extractions and Formation Methods",
   "icon": "icons/textures__tech__alien__energetics__energetics_industry_1.png",
   "id": "t_alien_producer",
   "name": "Plasma Wellspring",
   "order": 1,
   "requires": [
    "t_anomaly_technology"
   ],
   "seconds": 3200.0,
   "unlocks": [
    "f_alien_extractor",
    "f_alien_miner",
    "f_alien_transport",
    "empty_artifact_research",
    "f_alien_powergenerator"
   ]
  },
  {
   "category": "Energetics",
   "cost": {
    "anomaly_cluster": 20,
    "empty_artifact_research": 40
   },
   "desc": "Alien material manipulation",
   "icon": "icons/textures__tech__alien__energetics__energetics_industry_2.png",
   "id": "t_alien_production2",
   "name": "Transmorphic Channeling",
   "order": null,
   "requires": [
    "t_alien_producer"
   ],
   "seconds": 4800.0,
   "unlocks": [
    "f_alien_storage",
    "f_alien_reformingpool",
    "alien_artifact_research",
    "crystalized_obsidian",
    "c_anomaly_lattice"
   ]
  },
  {
   "category": "Energetics",
   "cost": {
    "alien_artifact_research": 40,
    "crystalized_obsidian": 40
   },
   "desc": "Alien warping of materials, time, and space",
   "icon": "icons/textures__tech__alien__energetics__energetics_industry_3.png",
   "id": "t_alien_production3",
   "name": "Metamorphism",
   "order": null,
   "requires": [
    "t_alien_production2"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "f_alien_time_egg",
    "f_alien_probe"
   ]
  },
  {
   "category": "Start",
   "cost": {},
   "desc": "",
   "icon": "icons/skin__Icons__Special__Technologies__Aliens.png",
   "id": "t_alien_tech_basic",
   "name": "Alien Technology",
   "order": null,
   "requires": [],
   "seconds": 0,
   "unlocks": [
    "metalore",
    "crystal",
    "metalbar",
    "metalplate",
    "silica",
    "silicon",
    "cable",
    "obsidian",
    "blight_crystal",
    "anomaly_particle",
    "anomaly_cluster",
    "anomaly_heart",
    "obsidian_brick",
    "shaped_obsidian",
    "alien_artifact",
    "energized_artifact",
    "f_alien_worker",
    "f_alien_researcher"
   ]
  },
  {
   "category": "Alien",
   "cost": {
    "alien_datacube": 100,
    "obsidian_brick": 100
   },
   "desc": "The merging of blight plasma matrixes and anomaly clusters, creating something seemingly with a will of its own",
   "icon": "icons/textures__tech__alien__alien_energy_03_1.png",
   "id": "t_anomaly_heart",
   "name": "Anomaly Heart",
   "order": null,
   "requires": [
    "t_energy_form"
   ],
   "seconds": 10000.0,
   "unlocks": [
    "anomaly_heart",
    "alien_research",
    "f_hybrid_worker",
    "f_hybrid_alien_soldier",
    "c_reforming_pool_comp"
   ]
  },
  {
   "category": "Alien",
   "cost": {
    "alien_research": 120
   },
   "desc": "Unlocking the path to the full potential of Alien technology",
   "icon": "icons/components__resimulator_alien.png",
   "id": "t_anomaly_technology",
   "name": "Anomaly Technology",
   "order": null,
   "requires": [
    "t_energy_manipulation"
   ],
   "seconds": 8000.0,
   "unlocks": [
    "c_alien_ac",
    "datakey_alien",
    "c_time_egg_transference_comp",
    "c_alien_research_comp",
    "c_sensor_spike_comp"
   ]
  },
  {
   "category": "Start",
   "cost": {},
   "desc": "Robotic assembly line enabling further logistic options",
   "icon": "icons/textures__tech__uplink.png",
   "id": "t_assembly",
   "name": "Research Uplink",
   "order": null,
   "requires": [],
   "seconds": 0,
   "unlocks": []
  },
  {
   "category": "Blight",
   "cost": {
    "blight_crystal": 100,
    "blight_research": 80
   },
   "desc": "Blight mechanics for magnification of System Resources",
   "icon": "icons/textures__tech__blight__blight_control_03_1.png",
   "id": "t_blight_conversion",
   "name": "Magnification",
   "order": null,
   "requires": [
    "t_blight_magnifier"
   ],
   "seconds": 8000.0,
   "unlocks": [
    "c_blight_magnifier",
    "datakey_blight",
    "c_blight_ac"
   ]
  },
  {
   "category": "Blight",
   "cost": {
    "blight_datacube": 80
   },
   "desc": "Blight mechanics for conversion of System Resources",
   "icon": "icons/textures__tech__blight__blight_control_02_1.png",
   "id": "t_blight_magnifier",
   "name": "Conversion",
   "order": null,
   "requires": [
    "t_blight_plasma"
   ],
   "seconds": 4000.0,
   "unlocks": [
    "c_blight_converter",
    "blight_research",
    "c_plasma_turret"
   ]
  },
  {
   "category": "Blight",
   "cost": {
    "blight_extraction": 40,
    "blight_plasma": 60
   },
   "desc": "Concentrated plasma allowing for constructing plasma weapons",
   "icon": "icons/textures__tech__blight__blight_control_01_1.png",
   "id": "t_blight_plasma",
   "name": "Plasma Concentration",
   "order": 2,
   "requires": [
    "t_blight_research"
   ],
   "seconds": 2000.0,
   "unlocks": [
    "c_portable_turret_red",
    "blight_datacube",
    "f_wall_bli"
   ]
  },
  {
   "category": "Blight",
   "cost": {
    "blight_datacube": 40,
    "blight_extraction": 40
   },
   "desc": "Enables advanced power generation utilizing the blight",
   "icon": "icons/textures__tech__blight__blight_field_02_1.png",
   "id": "t_blight_power",
   "name": "Blight Power",
   "order": null,
   "requires": [
    "t_blight_shield"
   ],
   "seconds": 400.0,
   "unlocks": [
    "c_blight_power",
    "c_blightcrystal_power"
   ]
  },
  {
   "category": "Blight",
   "cost": {
    "blight_datacube": 40,
    "obsidian": 40
   },
   "desc": "Blight mechanics for creating System Stability. Allows units to enter or build within the blight without any adverse effects.",
   "icon": "icons/textures__tech__blight__blight_field_03_1.png",
   "id": "t_blight_protection",
   "name": "Blight Stability",
   "order": null,
   "requires": [
    "t_blight_visibility"
   ],
   "seconds": 8000.0,
   "unlocks": []
  },
  {
   "category": "Story",
   "cost": {
    "blight_extraction": 150
   },
   "desc": "Blight gas analysis can begin to unlock the mysterious nature of the blight",
   "icon": "icons/textures__tech__blight.png",
   "id": "t_blight_research",
   "name": "Blight Research",
   "order": null,
   "requires": [
    "t_robots_blight_discovery"
   ],
   "seconds": 3000.0,
   "unlocks": [
    "blight_plasma",
    "c_blight_container_s"
   ]
  },
  {
   "category": "Blight",
   "cost": {
    "blight_plasma": 30
   },
   "desc": "Allows units to enter the blight",
   "icon": "icons/textures__tech__blight__blight_field_01_1.png",
   "id": "t_blight_shield",
   "name": "Blight Shield",
   "order": 1,
   "requires": [
    "t_blight_research"
   ],
   "seconds": 4200.0,
   "unlocks": [
    "c_blight_shield",
    "c_blight_container_m"
   ]
  },
  {
   "category": "Blight",
   "cost": {
    "blight_extraction": 100,
    "blight_research": 40
   },
   "desc": "Blight mechanics for imprinting Blight on the landscape",
   "icon": "icons/textures__tech__blight__blight_terra_02_1.png",
   "id": "t_blight_terraformer",
   "name": "Blight Terraformer",
   "order": null,
   "requires": [
    "t_blight_power"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "c_blight_terraformer"
   ]
  },
  {
   "category": "Blight",
   "cost": {
    "blight_extraction": 40,
    "blight_plasma": 40
   },
   "desc": "Allows Visibility into the Blight",
   "icon": "icons/textures__tech__blight__blight_terra_01_1.png",
   "id": "t_blight_visibility",
   "name": "Blight Visibility",
   "order": 3,
   "requires": [
    "t_blight_research"
   ],
   "seconds": 5600.0,
   "unlocks": [
    "obsidian"
   ]
  },
  {
   "category": "Advanced",
   "cost": {
    "icchip": 20,
    "refined_crystal": 40,
    "robot_datacube": 80
   },
   "desc": "Improved sensor equipment with extended radar ability and the ability to scan buildings.",
   "icon": "icons/textures__tech__robots__robot_logistics_06_1.png",
   "id": "t_defense2",
   "name": "Scanner Tech",
   "order": null,
   "requires": [
    "t_storage4"
   ],
   "seconds": 3000.0,
   "unlocks": [
    "c_small_scanner",
    "c_small_radar",
    "c_repairer_aoe",
    "c_modulevisibility_s",
    "c_modulespeed_m"
   ]
  },
  {
   "category": "Alien",
   "cost": {
    "anomaly_cluster": 10,
    "power_petal": 10
   },
   "desc": "Allows molding of obsidian using alien technologies",
   "icon": "icons/textures__tech__alien__alien_control_01_1.png",
   "id": "t_energy_folding",
   "name": "Energy Folding",
   "order": 3,
   "requires": [
    "t_robots_alien_research"
   ],
   "seconds": 2400.0,
   "unlocks": [
    "power_petal",
    "f_damage_plant",
    "c_alien_key"
   ]
  },
  {
   "category": "Alien",
   "cost": {
    "anomaly_particle": 40
   },
   "desc": "Bringing anomaly particles into clusters that generate coherent response patterns",
   "icon": "icons/textures__tech__alien__alien_energy_01_1.png",
   "id": "t_energy_form",
   "name": "Energy Form",
   "order": 2,
   "requires": [
    "t_robots_alien_research"
   ],
   "seconds": 4800.0,
   "unlocks": [
    "alien_datacube",
    "anomaly_cluster",
    "c_alien_stealth",
    "c_alien_factory_robots"
   ]
  },
  {
   "category": "Alien",
   "cost": {
    "alien_research": 90
   },
   "desc": "Obsidian structures can directly receive and respond to anomaly heart signaling and commands",
   "icon": "icons/textures__tech__alien__alien_energy_02_1.png",
   "id": "t_energy_manipulation",
   "name": "Energy Manipulation",
   "order": null,
   "requires": [
    "t_anomaly_heart"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "energized_artifact",
    "c_hybrid_beam_cannon",
    "c_adv_alien_factory",
    "c_plasma_bloom_comp",
    "c_alien_powergenerator_comp"
   ]
  },
  {
   "category": "Alien",
   "cost": {
    "alien_research": 80
   },
   "desc": "Manipulation of obsidian into exoskeleton formations",
   "icon": "icons/textures__tech__alien__alien_obsidian_03_1.png",
   "id": "t_exoskeletons",
   "name": "Exoskeletons",
   "order": null,
   "requires": [
    "t_obsidian_maniputalion"
   ],
   "seconds": 8000.0,
   "unlocks": [
    "f_alien_smallframe",
    "c_particle_ripper",
    "c_sentinel_lance_comp"
   ]
  },
  {
   "category": "Human",
   "cost": {
    "transformer": 20
   },
   "desc": "Unlocks laser mineral extraction",
   "icon": "icons/textures__tech__extractor.png",
   "id": "t_extractor",
   "name": "Extraction",
   "order": 2,
   "requires": [
    "t_human_intel"
   ],
   "seconds": 3200.0,
   "unlocks": [
    "micropro",
    "c_extractor",
    "aluminiumsheet",
    "aluminiumrod",
    "human_datacube",
    "f_human_foundation1"
   ]
  },
  {
   "category": "Hybrid",
   "cost": {
    "rainbow_research": 100
   },
   "desc": "An advanced particle power generator",
   "icon": "icons/textures__tech__fusion_generator.png",
   "id": "t_fusion_generator",
   "name": "Fusion Power",
   "order": null,
   "requires": [
    "t_storage3"
   ],
   "seconds": 8000.0,
   "unlocks": [
    "f_building_fg"
   ]
  },
  {
   "category": "Blight",
   "cost": {
    "blight_research": 40,
    "laterite": 80,
    "obsidian": 80
   },
   "desc": "Reversing the effects of Blight on the landscape",
   "icon": "icons/textures__tech__blight__blight_terra_03_1.png",
   "id": "t_grass_terraformer",
   "name": "Basic Terraformer",
   "order": null,
   "requires": [
    "t_blight_protection"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "c_terraformer"
   ]
  },
  {
   "category": "Human",
   "cost": {
    "human_research": 80,
    "smallreactor": 80
   },
   "desc": "Allows Hacking of digital entities",
   "icon": "icons/textures__tech__hacking_tool.png",
   "id": "t_hacking_tool",
   "name": "Hacking",
   "order": null,
   "requires": [
    "t_power_units"
   ],
   "seconds": 24000.0,
   "unlocks": [
    "c_hacking_tool",
    "datakey_human"
   ]
  },
  {
   "category": "Humanity",
   "cost": {
    "concreteslab": 50
   },
   "desc": "Communication technologies for enhanced information flow and storing critical data.",
   "icon": "icons/textures__tech__human__human_comm_1.png",
   "id": "t_human_comm1",
   "name": "Human Communications",
   "order": 1,
   "requires": [
    "t_human_technology"
   ],
   "seconds": 3000.0,
   "unlocks": [
    "empty_databank",
    "f_human_sciencelab",
    "f_human_foundation2",
    "f_human_foundation3",
    "f_human_foundation4"
   ]
  },
  {
   "category": "Humanity",
   "cost": {
    "empty_databank": 40
   },
   "desc": "Comprehensive data management with finely tuned scanning tech and superior AI supported analysis capabilities. Allows units to enter or build within the blight without any adverse effects.",
   "icon": "icons/textures__tech__human__human_comm_2.png",
   "id": "t_human_comm2",
   "name": "Human Data",
   "order": null,
   "requires": [
    "t_human_comm1"
   ],
   "seconds": 4800.0,
   "unlocks": [
    "human_databank",
    "f_human_communication",
    "f_human_datacomplex",
    "f_human_AI_explorer",
    "f_human_foundation6",
    "f_human_foundation7"
   ]
  },
  {
   "category": "Humanity",
   "cost": {
    "human_databank": 40,
    "polymer": 80
   },
   "desc": "Advancements in materials, engineering, and production allow deployment of atmospheric and space-faring vehicles.",
   "icon": "icons/textures__tech__human__human_comm_3.png",
   "id": "t_human_comm3",
   "name": "Human Aerospace",
   "order": null,
   "requires": [
    "t_human_comm2"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "f_human_spaceport",
    "f_human_flyer",
    "f_human_foundation5",
    "f_space_satellite"
   ]
  },
  {
   "category": "Humanity",
   "cost": {
    "concreteslab": 50
   },
   "desc": "Specialized training in mechanized operations for combat in hostile environments.",
   "icon": "icons/textures__tech__human__human_defense_1.png",
   "id": "t_human_defense1",
   "name": "Human Infantry",
   "order": 3,
   "requires": [
    "t_human_technology"
   ],
   "seconds": 3000.0,
   "unlocks": [
    "gearbox",
    "f_human_barracks",
    "f_human_infantrymech",
    "f_human_bunker",
    "f_human_foundation"
   ]
  },
  {
   "category": "Humanity",
   "cost": {
    "empty_databank": 20
   },
   "desc": "Innovation in armored vehicle design, expanding combat options.",
   "icon": "icons/textures__tech__human__human_defense_2.png",
   "id": "t_human_defense2",
   "name": "Human Armor",
   "order": null,
   "requires": [
    "t_human_defense1"
   ],
   "seconds": 2400.0,
   "unlocks": [
    "f_human_vehiclefactory",
    "f_human_tankframe",
    "c_human_tank_turret",
    "f_human_rover",
    "f_human_carrier",
    "f_heavy_bunker"
   ]
  },
  {
   "category": "Humanity",
   "cost": {
    "human_databank": 40,
    "polymer": 80
   },
   "desc": "Breakthroughs in fusion technology integration support expanding grand-scale infrastructure.",
   "icon": "icons/textures__tech__human__human_defense_3.png",
   "id": "t_human_defense3",
   "name": "Human Power",
   "order": null,
   "requires": [
    "t_human_defense2"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "f_human_powerplant",
    "f_human_large_tankframe",
    "c_human_missilelauncher",
    "enriched_fuel_rod"
   ]
  },
  {
   "category": "Humanity",
   "cost": {
    "circuit_board": 40
   },
   "desc": "Leveraging electronic circuits enabling more component based technology",
   "icon": "icons/textures__tech__robots__robot_robotics_07_1.png",
   "id": "t_human_electronics",
   "name": "Electronic Circuits",
   "order": null,
   "requires": [
    "t_human_industry3"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "icchip",
    "wire",
    "cable"
   ]
  },
  {
   "category": "Start",
   "cost": {},
   "desc": "",
   "icon": "icons/skin__Icons__Special__Technologies__Human.png",
   "id": "t_human_faction_npc",
   "name": "Human Technology",
   "order": null,
   "requires": [],
   "seconds": 0,
   "unlocks": [
    "laterite",
    "aluminiumrod",
    "aluminiumsheet",
    "metalore",
    "crystal",
    "metalbar",
    "metalplate",
    "reinforced_plate",
    "wire",
    "silica",
    "silicon",
    "concreteslab",
    "transformer",
    "smallreactor",
    "crystal_powder",
    "c_micro_reactor",
    "f_human_refinery",
    "f_human_carrier",
    "f_human_sciencelab",
    "gearbox",
    "steelblock",
    "fuel_rod",
    "f_human_warehouse",
    "f_human_adv_miner",
    "f_human_lighttank",
    "c_light_cannon",
    "f_human_foundation",
    "empty_databank",
    "f_human_foundation_basic",
    "f_human_foundation2",
    "f_human_foundation3",
    "f_human_foundation4",
    "f_human_barracks",
    "f_human_infantrymech",
    "f_human_bunker",
    "f_human_foundation_adv",
    "ceramictiles",
    "polymer",
    "f_human_factory",
    "f_human_transport",
    "human_databank",
    "f_human_communication",
    "f_human_datacomplex",
    "f_human_AI_explorer",
    "f_human_foundation6",
    "f_human_foundation7",
    "f_human_vehiclefactory",
    "f_human_tankframe",
    "c_human_tank_turret",
    "f_human_rover",
    "f_heavy_bunker",
    "f_human_commandcenter",
    "f_human_lander",
    "f_human_spaceport",
    "f_human_flyer",
    "f_human_foundation5",
    "f_human_powerplant",
    "f_human_large_tankframe",
    "c_human_missilelauncher",
    "enriched_fuel_rod",
    "icchip"
   ]
  },
  {
   "category": "Humanity",
   "cost": {
    "concreteslab": 50
   },
   "desc": "Storage systems with maximized resource capacity, supporting large-scale expansion.",
   "icon": "icons/textures__tech__human__human_industry_1.png",
   "id": "t_human_industry1",
   "name": "Mass Storage",
   "order": 2,
   "requires": [
    "t_human_technology"
   ],
   "seconds": 3000.0,
   "unlocks": [
    "steelblock",
    "fuel_rod",
    "f_human_warehouse",
    "f_human_adv_miner",
    "f_human_refinery",
    "f_human_lighttank",
    "c_light_cannon",
    "f_human_foundation_basic"
   ]
  },
  {
   "category": "Humanity",
   "cost": {
    "steelblock": 60
   },
   "desc": "Expansion of production capabilities for advanced material and component production.",
   "icon": "icons/textures__tech__human__human_industry_2.png",
   "id": "t_human_industry2",
   "name": "Human Production",
   "order": null,
   "requires": [
    "t_human_industry1"
   ],
   "seconds": 3600.0,
   "unlocks": [
    "ceramictiles",
    "polymer",
    "f_human_factory",
    "f_human_transport",
    "c_micro_reactor",
    "f_human_foundation_adv"
   ]
  },
  {
   "category": "Humanity",
   "cost": {
    "human_databank": 30,
    "polymer": 90
   },
   "desc": "Heavy duty industrial processes allowing large scale production capability.",
   "icon": "icons/textures__tech__human__human_industry_3.png",
   "id": "t_human_industry3",
   "name": "Human Industrial",
   "order": null,
   "requires": [
    "t_human_industry2"
   ],
   "seconds": 3600.0,
   "unlocks": [
    "f_human_commandcenter",
    "f_human_lander"
   ]
  },
  {
   "category": "Story",
   "cost": {
    "transformer": 40
   },
   "desc": "Research data used for Human Technology",
   "icon": "icons/textures__tech__human_discovery.png",
   "id": "t_human_intel",
   "name": "Human Intel",
   "order": null,
   "requires": [
    "t_robots_human_discovery"
   ],
   "seconds": 8000.0,
   "unlocks": [
    "laterite",
    "smallreactor",
    "blightbar",
    "reinforced_plate"
   ]
  },
  {
   "category": "Start",
   "cost": {},
   "desc": "",
   "icon": "icons/skin__Icons__Special__Technologies__Human.png",
   "id": "t_human_tech_basic",
   "name": "Human Technology",
   "order": null,
   "requires": [],
   "seconds": 0,
   "unlocks": [
    "laterite",
    "aluminiumrod",
    "aluminiumsheet",
    "metalore",
    "crystal",
    "metalbar",
    "metalplate",
    "reinforced_plate",
    "silica",
    "silicon",
    "concreteslab",
    "transformer",
    "smallreactor",
    "engine",
    "crystal_powder",
    "c_micro_reactor",
    "f_human_carrier",
    "f_human_sciencelab",
    "f_human_bunker",
    "f_human_rover"
   ]
  },
  {
   "category": "Human",
   "cost": {
    "human_research": 120
   },
   "desc": "Unlocking the path to the full potential of Human technology",
   "icon": "icons/components__resimulator_human.png",
   "id": "t_human_technology",
   "name": "Human Technology",
   "order": null,
   "requires": [
    "t_power_cores"
   ],
   "seconds": 20000.0,
   "unlocks": [
    "concreteslab",
    "c_human_ac"
   ]
  },
  {
   "category": "Human",
   "cost": {
    "smallreactor": 20
   },
   "desc": "Hybrid Human/Robot Technology for Human Production capability",
   "icon": "icons/textures__tech__deconstruction.png",
   "id": "t_humanproduction",
   "name": "Production",
   "order": 1,
   "requires": [
    "t_human_intel"
   ],
   "seconds": 3200.0,
   "unlocks": [
    "c_human_factory_robots",
    "c_repairport",
    "engine",
    "datakey",
    "c_twin_autocannons"
   ]
  },
  {
   "category": "Human",
   "cost": {
    "human_datacube": 40,
    "transformer": 40
   },
   "desc": "Create frames that are strong but low-weight",
   "icon": "icons/textures__tech__low_density_frames.png",
   "id": "t_ldframe",
   "name": "Matrix Frames",
   "order": null,
   "requires": [
    "t_extractor"
   ],
   "seconds": 8000.0,
   "unlocks": [
    "ldframe",
    "c_radar",
    "microscope",
    "human_research"
   ]
  },
  {
   "category": "Alien",
   "cost": {
    "alien_datacube": 50,
    "unstable_matter": 50
   },
   "desc": "Obsidian structures can be imprinted with a kind of neural response network",
   "icon": "icons/textures__tech__alien__alien_obsidian_02_1.png",
   "id": "t_obsidian_maniputalion",
   "name": "Obsidian Manipulation",
   "order": null,
   "requires": [
    "t_energy_folding"
   ],
   "seconds": 10000.0,
   "unlocks": [
    "alien_artifact",
    "c_turret_powerflower",
    "shaped_obsidian"
   ]
  },
  {
   "category": "Hybrid",
   "cost": {
    "rainbow_research": 20,
    "unstable_matter": 20
   },
   "desc": "An advanced particle fabricator",
   "icon": "icons/textures__tech__particle_forge.png",
   "id": "t_particle_forge",
   "name": "Anomaly Transformation",
   "order": null,
   "requires": [
    "t_power5"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "f_building_pf",
    "c_moduleefficiency",
    "c_plasma_cannon"
   ]
  },
  {
   "category": "Alien",
   "cost": {
    "anomaly_cluster": 20,
    "phase_leaf": 20
   },
   "desc": "Bridging short distances by creating small folds in space",
   "icon": "icons/textures__tech__alien__alien_obsidian_01_1.png",
   "id": "t_phase",
   "name": "Phasing",
   "order": 1,
   "requires": [
    "t_robots_alien_research"
   ],
   "seconds": 2400.0,
   "unlocks": [
    "cpu",
    "phase_leaf",
    "f_phase_plant",
    "c_portable_teleporter"
   ]
  },
  {
   "category": "Basic",
   "cost": {
    "crystal": 30
   },
   "desc": "Unlocks power production and storage components that contribute to your logistics network",
   "icon": "icons/textures__tech__robots__robot_power_01_1.png",
   "id": "t_power0",
   "name": "Basic Power",
   "order": 3,
   "requires": [
    "t_assembly"
   ],
   "seconds": 30.0,
   "unlocks": [
    "c_crystal_power",
    "c_light",
    "c_light_rgb",
    "c_portable_relay",
    "c_small_relay"
   ]
  },
  {
   "category": "Basic",
   "cost": {
    "crystal": 50,
    "energized_plate": 10
   },
   "desc": "Increased ability to supply grid through wind powered production and power storage components",
   "icon": "icons/textures__tech__robots__robot_power_03_1.png",
   "id": "t_power1",
   "name": "Expanded Power",
   "order": null,
   "requires": [
    "t_power10"
   ],
   "seconds": 200.0,
   "unlocks": [
    "c_pulselasers",
    "c_adv_portable_turret",
    "c_wind_turbine",
    "c_medium_capacitor",
    "c_power_relay"
   ]
  },
  {
   "category": "Basic",
   "cost": {
    "crystal": 20,
    "reinforced_plate": 10
   },
   "desc": "Conversion of basic power into additional forms for added power options.",
   "icon": "icons/textures__tech__robots__robot_power_02_1.png",
   "id": "t_power10",
   "name": "Power Transduction",
   "order": null,
   "requires": [
    "t_power0"
   ],
   "seconds": 300.0,
   "unlocks": [
    "c_solar_cell",
    "c_small_battery",
    "c_capacitor",
    "c_melee_pulse",
    "c_shield_generator"
   ]
  },
  {
   "category": "Advanced",
   "cost": {
    "crystal_powder": 40,
    "hdframe": 20
   },
   "desc": "Unlocks options to send power over greater distances",
   "icon": "icons/textures__tech__robots__robot_power_04_1.png",
   "id": "t_power11",
   "name": "Power Upgrade",
   "order": 3,
   "requires": [
    "t_research1"
   ],
   "seconds": 2000.0,
   "unlocks": [
    "c_wind_turbine_l",
    "c_power_transmitter",
    "f_beacon_l",
    "c_pulse_disrupter"
   ]
  },
  {
   "category": "Advanced",
   "cost": {
    "circuit_board": 30,
    "hdframe": 60,
    "refined_crystal": 30
   },
   "desc": "Using power fields to generate defenses",
   "icon": "icons/textures__tech__robots__robot_power_05_1.png",
   "id": "t_power12",
   "name": "Power Field",
   "order": null,
   "requires": [
    "t_power11"
   ],
   "seconds": 3000.0,
   "unlocks": [
    "c_shield_generator2",
    "c_turret",
    "c_photon_cannon",
    "c_moduleefficiency_l",
    "c_modulespeed"
   ]
  },
  {
   "category": "Advanced",
   "cost": {
    "icchip": 20,
    "refined_crystal": 40,
    "robot_datacube": 80
   },
   "desc": "Unlocks intermediate power options",
   "icon": "icons/textures__tech__robots__robot_power_06_1.png",
   "id": "t_power2",
   "name": "Power Storage",
   "order": null,
   "requires": [
    "t_power12"
   ],
   "seconds": 3000.0,
   "unlocks": [
    "c_battery",
    "c_solar_panel",
    "c_photon_beam",
    "c_moduleefficiency_m",
    "c_modulespeed_s"
   ]
  },
  {
   "category": "Hybrid",
   "cost": {
    "anomaly_heart": 40,
    "rainbow_research": 80
   },
   "desc": "Advanced weaponry and long range logistics upgrade",
   "icon": "icons/components__Component_Range5Transporter_01_L.png",
   "id": "t_power21",
   "name": "Advanced Hybridization",
   "order": null,
   "requires": [
    "t_particle_forge"
   ],
   "seconds": 12000.0,
   "unlocks": [
    "c_phase_transporter5",
    "c_monolith_lightning_comp"
   ]
  },
  {
   "category": "Hybrid",
   "cost": {
    "blight_research": 30,
    "robot_research": 30
   },
   "desc": "Unlocks advanced power options",
   "icon": "icons/components__portable_shieldgenerator_red.png",
   "id": "t_power5",
   "name": "Hybrid Tech",
   "order": 3,
   "requires": [
    "t_research2"
   ],
   "seconds": 9000.0,
   "unlocks": [
    "c_shield_generator3",
    "c_moduleefficiency_s",
    "c_power_core"
   ]
  },
  {
   "category": "Human",
   "cost": {
    "human_research": 90,
    "microscope": 30
   },
   "desc": "Analytics of micro and macro level networks",
   "icon": "icons/components__component_ScienceAnalyzer_01_l.png",
   "id": "t_power_cores",
   "name": "Human Science",
   "order": null,
   "requires": [
    "t_ldframe"
   ],
   "seconds": 12000.0,
   "unlocks": [
    "c_human_science_analyzer_robots",
    "c_anomaly_container_i",
    "anomaly_particle",
    "anomaly_cluster",
    "c_railgun"
   ]
  },
  {
   "category": "Human",
   "cost": {
    "human_datacube": 40,
    "smallreactor": 40
   },
   "desc": "Enables advanced power generation and storage applications",
   "icon": "icons/textures__tech__power_cells.png",
   "id": "t_power_units",
   "name": "Power Units",
   "order": null,
   "requires": [
    "t_humanproduction"
   ],
   "seconds": 8000.0,
   "unlocks": [
    "c_power_unit",
    "c_missile_turret",
    "c_large_battery",
    "c_large_power_relay"
   ]
  },
  {
   "category": "Basic",
   "cost": {
    "energized_plate": 20,
    "robot_datacube": 5,
    "wire": 30
   },
   "desc": "The understanding of simulation data opening a gateway to advanced technologies and materials",
   "icon": "icons/textures__tech__robots__robot_robotics_04_1_gt.png",
   "id": "t_research1",
   "name": "Gateway Technology",
   "order": null,
   "requires": [
    "t_robotics0"
   ],
   "seconds": 400.0,
   "unlocks": [
    "c_refinery",
    "crystal_powder",
    "hdframe",
    "f_building_sim",
    "c_resimulator_large",
    "f_gate",
    "c_resimulator_core"
   ]
  },
  {
   "category": "Advanced",
   "cost": {
    "datacube_matrix": 20,
    "icchip": 40,
    "robot_datacube": 100
   },
   "desc": "Allows more advanced computation research",
   "icon": "icons/textures__tech__robots__robot_robotics_08_1_sc.png",
   "id": "t_research2",
   "name": "Supercomputing",
   "order": null,
   "requires": [
    "t_robotics2"
   ],
   "seconds": 4000.0,
   "unlocks": [
    "c_data_analyzer",
    "robot_research",
    "f_bot_1l_a",
    "c_modulespeed_l",
    "c_modulehealth_l",
    "f_human_foundation9"
   ]
  },
  {
   "category": "Alien",
   "cost": {
    "alien_research": 80
   },
   "desc": "Breaks down items into its base simulation elements",
   "icon": "icons/textures__tech__alien__alien_control_03_1.png",
   "id": "t_resim_tech",
   "name": "Reformation",
   "order": null,
   "requires": [
    "t_teleportation"
   ],
   "seconds": 8000.0,
   "unlocks": [
    "c_alien_sc",
    "c_alien_factory_comp"
   ]
  },
  {
   "category": "Start",
   "cost": {},
   "desc": "Establishing our own technology in this new environment. We need to adapt to resources available on this planet.",
   "icon": "icons/skin__Icons__Special__Technologies__Robots.png",
   "id": "t_robot_tech_basic",
   "name": "New Starter Tech",
   "order": null,
   "requires": [],
   "seconds": 0,
   "unlocks": [
    "metalore",
    "crystal",
    "metalbar",
    "metalplate",
    "silica",
    "foundationplate",
    "c_miner",
    "circuit_board",
    "f_building1x1d",
    "f_building1x1f",
    "f_bot_1s_a",
    "f_foundation",
    "c_deconstructor",
    "c_fabricator",
    "c_assembler",
    "c_uplink",
    "c_portable_turret",
    "f_wall",
    "f_carrier_bot",
    "c_scout_radar",
    "f_building2x1g"
   ]
  },
  {
   "category": "Basic",
   "cost": {
    "energized_plate": 20,
    "silicon": 20
   },
   "desc": "Expansion and improvement of production ability adding more advanced units and buildings",
   "icon": "icons/textures__tech__robots__robot_robotics_03_1.png",
   "id": "t_robotics0",
   "name": "Robotics Production",
   "order": null,
   "requires": [
    "t_robotics10"
   ],
   "seconds": 200.0,
   "unlocks": [
    "f_bot_2s",
    "f_bot_1m_a",
    "f_building2x2f",
    "wire"
   ]
  },
  {
   "category": "Basic",
   "cost": {
    "crystal": 10,
    "reinforced_plate": 20
   },
   "desc": "Introduction of Robotics Assembler allowing production of units with greater capabilities",
   "icon": "icons/textures__tech__robots__robot_robotics_02_1.png",
   "id": "t_robotics10",
   "name": "Basic Robotics",
   "order": null,
   "requires": [
    "t_structures1"
   ],
   "seconds": 100.0,
   "unlocks": [
    "c_robotics_factory",
    "f_bot_1s_b",
    "f_building1x1a",
    "f_building2x1a",
    "energized_plate",
    "silicon"
   ]
  },
  {
   "category": "Advanced",
   "cost": {
    "icchip": 20,
    "refined_crystal": 20,
    "robot_datacube": 80
   },
   "desc": "Unlocks advanced robotics matrix technology",
   "icon": "icons/textures__tech__robots__robot_robotics_07_1.png",
   "id": "t_robotics2",
   "name": "Matrix Technology",
   "order": null,
   "requires": [
    "t_structures4"
   ],
   "seconds": 3000.0,
   "unlocks": [
    "optic_cable",
    "datacube_matrix",
    "f_bot_1m_b",
    "f_bot_1m1s",
    "f_transport_bot",
    "c_modulehealth_m"
   ]
  },
  {
   "category": "Hybrid",
   "cost": {
    "fused_electrodes": 60,
    "robot_research": 60
   },
   "desc": "Unlocks quantum level robotics technologies, units and buildings",
   "icon": "icons/textures__tech__robots__robot_robotics_03_1.png",
   "id": "t_robotics3",
   "name": "Ultra-Tech Framework",
   "order": null,
   "requires": [
    "t_structures5"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "f_bot_1m_c",
    "f_bot_1s_as",
    "f_bot_1s_adw",
    "f_building3x2a",
    "f_building2x2c",
    "c_laser_turret",
    "rainbow_research"
   ]
  },
  {
   "category": "Hybrid",
   "cost": {
    "robot_research": 100,
    "uframe": 100
   },
   "desc": "Unlocks the next generation level of robotics technologies and units",
   "icon": "icons/textures__tech__robots__tech_icon_13.png",
   "id": "t_robotics4",
   "name": "Quantum Robotics",
   "order": null,
   "requires": [
    "t_robotics3"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "f_bot_2m_as",
    "c_adv_miner",
    "f_hybrid_1s_as",
    "f_hybrid_1s_adw",
    "datakey_robot",
    "rainbowframe"
   ]
  },
  {
   "category": "Story",
   "cost": {},
   "desc": "This virus seems to be a result of strange activity in the world. Its disruptive nature can provide opportunities for us if we can configure it for our own use.",
   "icon": "icons/skin__Icons__Special__Technologies__Virus.png",
   "id": "t_robotics_virus_discovery",
   "name": "Virus Discovery",
   "order": null,
   "requires": [],
   "seconds": 0,
   "unlocks": [
    "c_virus_protection",
    "infected_circuit_board",
    "blight_crystal",
    "bug_carapace"
   ]
  },
  {
   "category": "Story",
   "cost": {
    "circuit_board": 40
   },
   "desc": "An AI designed to advance technology",
   "icon": "icons/items__ai_core_PLAYER.png",
   "id": "t_robots_ai",
   "name": "Artificial Intelligence",
   "order": null,
   "requires": [
    "t_robots_discovery"
   ],
   "seconds": 8000.0,
   "unlocks": [
    "foundationplate",
    "c_miner",
    "f_building1x1d",
    "f_building1x1f",
    "f_bot_1s_a",
    "f_foundation",
    "c_deconstructor",
    "c_fabricator",
    "c_assembler",
    "c_uplink",
    "c_portable_turret",
    "f_wall",
    "f_carrier_bot",
    "c_scout_radar",
    "f_building2x1g"
   ]
  },
  {
   "category": "Story",
   "cost": {},
   "desc": "A strange alien race with highly advanced technology we can utilize",
   "icon": "icons/skin__Icons__Special__Technologies__Aliens.png",
   "id": "t_robots_alien_discovery",
   "name": "Alien Discovery",
   "order": null,
   "requires": [],
   "seconds": 0,
   "unlocks": [
    "obsidian",
    "obsidian_brick"
   ]
  },
  {
   "category": "Story",
   "cost": {
    "obsidian_brick": 60
   },
   "desc": "Gain the ability to research alien technology",
   "icon": "icons/textures__tech__alien_tech.png",
   "id": "t_robots_alien_research",
   "name": "Alien Technology",
   "order": null,
   "requires": [
    "t_robots_alien_discovery"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "c_anomaly_container_i",
    "c_autobase"
   ]
  },
  {
   "category": "Virus",
   "cost": {
    "virus_research": 90
   },
   "desc": "Gain positive effects from the virus and bitlock effect",
   "icon": "icons/textures__tech__virus__virus_core_02_1.png",
   "id": "t_robots_antivirus",
   "name": "Anti-Virus",
   "order": null,
   "requires": [
    "t_robots_virus_vaccine"
   ],
   "seconds": 12000.0,
   "unlocks": [
    "c_virus_ac",
    "datakey_virus",
    "c_virus_duplicator"
   ]
  },
  {
   "category": "Story",
   "cost": {},
   "desc": "This blight appears to play a vital role in this planet's ecosystem, we need to understand it.",
   "icon": "icons/skin__Icons__Special__Technologies__Blight.png",
   "id": "t_robots_blight_discovery",
   "name": "Blight Discovery",
   "order": null,
   "requires": [],
   "seconds": 0,
   "unlocks": [
    "c_blight_extractor",
    "c_blight_container_i",
    "blight_extraction",
    "blight_crystal",
    "blightbar"
   ]
  },
  {
   "category": "Story",
   "cost": {},
   "desc": "Technology derived from an advanced AI",
   "icon": "icons/skin__Icons__Special__Technologies__Robots.png",
   "id": "t_robots_discovery",
   "name": "Robot Discovery",
   "order": null,
   "requires": [],
   "seconds": 0,
   "unlocks": [
    "metalbar",
    "metalplate"
   ]
  },
  {
   "category": "Story",
   "cost": {},
   "desc": "The technology from this race of humans seems scattered throughout this world, but finding and adapting it could expand our capabilities greatly.",
   "icon": "icons/skin__Icons__Special__Technologies__Human.png",
   "id": "t_robots_human_discovery",
   "name": "Human Discovery",
   "order": null,
   "requires": [],
   "seconds": 0,
   "unlocks": [
    "human_datacube"
   ]
  },
  {
   "category": "Virus",
   "cost": {
    "infected_circuit_board": 20
   },
   "desc": "Virus component for Bug production",
   "icon": "icons/textures__tech__virus__virus_bugs_01_1.png",
   "id": "t_robots_recycling",
   "name": "Hive",
   "order": 3,
   "requires": [
    "t_robots_virus"
   ],
   "seconds": 3200.0,
   "unlocks": [
    "c_virus_decomposer",
    "virus_research_data"
   ]
  },
  {
   "category": "Story",
   "cost": {
    "infected_circuit_board": 10
   },
   "desc": "?@!XXIkjksas!",
   "icon": "icons/textures__tech__virus.png",
   "id": "t_robots_virus",
   "name": "Virus Research",
   "order": null,
   "requires": [
    "t_robotics_virus_discovery"
   ],
   "seconds": 2000.0,
   "unlocks": []
  },
  {
   "category": "Virus",
   "cost": {
    "virus_research": 80
   },
   "desc": "Replication of Bug Attacks",
   "icon": "icons/textures__tech__virus__virus_offense_03_1.png",
   "id": "t_robots_virus_bug_attacks",
   "name": "Bug Attacks",
   "order": null,
   "requires": [
    "t_robots_virus_jamming"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "c_warp_bridge",
    "c_warp_anchor",
    "f_bug_hive_large",
    "f_gastarid1",
    "f_scaramar1",
    "f_scaramar2"
   ]
  },
  {
   "category": "Virus",
   "cost": {
    "virus_research_data": 20
   },
   "desc": "Viral wave frequencies that destabilize and scramble matter, with blight and obsidian formations especially vulnerable.",
   "icon": "icons/textures__tech__virus__virus_bugs_02_1.png",
   "id": "t_robots_virus_bugs",
   "name": "Virus Waveform",
   "order": null,
   "requires": [
    "t_robots_recycling"
   ],
   "seconds": 4000.0,
   "unlocks": [
    "c_virus_recycler",
    "c_virus_destabilizer",
    "obsidian_infected",
    "c_virus_converter"
   ]
  },
  {
   "category": "Virus",
   "cost": {
    "infected_circuit_board": 20
   },
   "desc": "Tools for using the virus in a disruptive way",
   "icon": "icons/textures__tech__virus__virus_offense_01_1.png",
   "id": "t_robots_virus_cryto",
   "name": "Virus Crypto",
   "order": 1,
   "requires": [
    "t_robots_virus"
   ],
   "seconds": 3200.0,
   "unlocks": [
    "c_virus_bitlock",
    "c_portable_turret_green"
   ]
  },
  {
   "category": "Virus",
   "cost": {
    "infected_circuit_board": 50
   },
   "desc": "A protective barrier that prevents the virus from infecting units and buildings in the surrounding area",
   "icon": "icons/textures__tech__virus__virus_core_01_1.png",
   "id": "t_robots_virus_cure",
   "name": "Virus Cure",
   "order": 2,
   "requires": [
    "t_robots_virus"
   ],
   "seconds": 2500.0,
   "unlocks": [
    "c_virus_cure"
   ]
  },
  {
   "category": "Virus",
   "cost": {
    "virus_research_data": 20
   },
   "desc": "Virus tools transmit Virus as a directed attack",
   "icon": "icons/textures__tech__virus__virus_offense_02_1.png",
   "id": "t_robots_virus_jamming",
   "name": "Virus Infection",
   "order": null,
   "requires": [
    "t_robots_virus_cryto"
   ],
   "seconds": 4000.0,
   "unlocks": [
    "c_virus_jamming"
   ]
  },
  {
   "category": "Virus",
   "cost": {
    "virus_research": 80
   },
   "desc": "Bug overwriting of data technology",
   "icon": "icons/textures__tech__virus__virus_bugs_03_1.png",
   "id": "t_robots_virus_possession",
   "name": "Bug Possession",
   "order": null,
   "requires": [
    "t_robots_virus_bugs"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "c_virus_possessor"
   ]
  },
  {
   "category": "Virus",
   "cost": {
    "virus_research_data": 50
   },
   "desc": "Protection against the virus's direct negative effects. Your units and buildings can still carry and spread the virus but no longer suffer negative effects. Shields still destabilize from attacks.",
   "icon": "icons/textures__tech__virus__virus_core_03_1.png",
   "id": "t_robots_virus_vaccine",
   "name": "Virus Protection",
   "order": null,
   "requires": [
    "t_robots_virus_cure"
   ],
   "seconds": 4000.0,
   "unlocks": [
    "virus_research",
    "c_virus_container_i",
    "virus_source_code",
    "f_wall_vir"
   ]
  },
  {
   "category": "Human",
   "cost": {
    "engine": 80,
    "human_research": 80,
    "ldframe": 40
   },
   "desc": "Allows construction of satellites that can be launched into space",
   "icon": "icons/frame__satellite.png",
   "id": "t_satellites",
   "name": "Satellites",
   "order": null,
   "requires": [
    "t_shuttles"
   ],
   "seconds": 12000.0,
   "unlocks": [
    "f_amac",
    "f_satellite"
   ]
  },
  {
   "category": "Human",
   "cost": {
    "engine": 40,
    "human_datacube": 40,
    "ldframe": 40
   },
   "desc": "Allows construction of long distance flyers and related facilities",
   "icon": "icons/frame__flyer_medium.png",
   "id": "t_shuttles",
   "name": "Flyers",
   "order": null,
   "requires": [
    "t_adv_drones"
   ],
   "seconds": 8000.0,
   "unlocks": [
    "c_landing_pad",
    "f_flyer_m",
    "f_flyer_bot"
   ]
  },
  {
   "category": "Basic",
   "cost": {
    "circuit_board": 5
   },
   "desc": "Allows for production of components for detection and signal transfer",
   "icon": "icons/textures__tech__robots__robot_logistics_01_1.png",
   "id": "t_signals1",
   "name": "Basic Signals",
   "order": 1,
   "requires": [
    "t_assembly"
   ],
   "seconds": 30.0,
   "unlocks": [
    "c_signal_reader",
    "c_portable_radar",
    "c_signpost"
   ]
  },
  {
   "category": "Basic",
   "cost": {
    "circuit_board": 10,
    "reinforced_plate": 10
   },
   "desc": "Introduces Behaviors that allow increased and finer control of units and buildings for automation purposes",
   "icon": "icons/textures__tech__robots__robot_logistics_02_1.png",
   "id": "t_signals2",
   "name": "Behaviors",
   "order": null,
   "requires": [
    "t_signals1"
   ],
   "seconds": 200.0,
   "unlocks": [
    "c_behavior",
    "c_shared_storage",
    "beacon_frame",
    "f_beacon"
   ]
  },
  {
   "category": "Basic",
   "cost": {
    "circuit_board": 25,
    "energized_plate": 5
   },
   "desc": "Remote connection to units and items allows for damage repair and quick transportation of inventory",
   "icon": "icons/textures__tech__robots__robot_logistics_03_1.png",
   "id": "t_signals3",
   "name": "Nanobots",
   "order": null,
   "requires": [
    "t_signals2"
   ],
   "seconds": 150.0,
   "unlocks": [
    "c_repairer",
    "c_repairkit",
    "c_portablecrane"
   ]
  },
  {
   "category": "Simulator",
   "cost": {
    "rainbow_research": 50,
    "rainbowframe": 50
   },
   "desc": "Understanding of the Simulator, enough to unlock stability.",
   "icon": "icons/alien__alienbuilding_simulator.png",
   "id": "t_simulator_robots",
   "name": "The Simulator",
   "order": 2,
   "requires": [
    "t_robotics4"
   ],
   "seconds": 100000.0,
   "unlocks": [
    "c_the_simulator",
    "datakey_rainbow"
   ]
  },
  {
   "category": "Advanced",
   "cost": {
    "crystal_powder": 80,
    "wire": 40
   },
   "desc": "Logistics upgrades for storing of items",
   "icon": "icons/textures__tech__robots__robot_logistics_04_1.png",
   "id": "t_storage1",
   "name": "Advanced Logistics",
   "order": 1,
   "requires": [
    "t_research1"
   ],
   "seconds": 1000.0,
   "unlocks": [
    "c_radio_receiver",
    "c_radio_transmitter",
    "c_internal_storage",
    "c_small_storage",
    "c_deployer",
    "c_repairer_small_aoe"
   ]
  },
  {
   "category": "Hybrid",
   "cost": {
    "human_research": 30,
    "robot_research": 30
   },
   "desc": "Logistics upgrade",
   "icon": "icons/textures__tech__item_transporter.png",
   "id": "t_storage2",
   "name": "Hybrid Automation",
   "order": 1,
   "requires": [
    "t_research2"
   ],
   "seconds": 9000.0,
   "unlocks": [
    "c_crane",
    "f_building1x1e",
    "c_modulevisibility_m",
    "c_drone_comp",
    "f_drone_defense_a",
    "f_drone_adv_miner"
   ]
  },
  {
   "category": "Hybrid",
   "cost": {
    "human_research": 20,
    "robot_research": 40,
    "virus_research": 20
   },
   "desc": "Storage upgrades",
   "icon": "icons/components__powercell.png",
   "id": "t_storage3",
   "name": "Hybrid Power",
   "order": null,
   "requires": [
    "t_storage2"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "f_building2x1d",
    "c_large_storage",
    "c_modulevisibility_l",
    "c_power_cell",
    "c_viral_pulse",
    "c_large_power_transmitter"
   ]
  },
  {
   "category": "Advanced",
   "cost": {
    "cable": 30,
    "circuit_board": 10,
    "refined_crystal": 10
   },
   "desc": "Medium sized storage and small automated drones",
   "icon": "icons/textures__tech__robots__robot_logistics_05_1.png",
   "id": "t_storage4",
   "name": "Drone Storage",
   "order": null,
   "requires": [
    "t_storage1"
   ],
   "seconds": 2000.0,
   "unlocks": [
    "c_drone_port",
    "f_drone_transfer_a",
    "c_medium_storage",
    "f_building1x1g",
    "c_modulevisibility"
   ]
  },
  {
   "category": "Basic",
   "cost": {
    "metalplate": 30
   },
   "desc": "Expands the range of small buildings with a variety of socket configurations",
   "icon": "icons/textures__tech__robots__robot_robotics_01_1.png",
   "id": "t_structures1",
   "name": "Basic Structures",
   "order": 2,
   "requires": [
    "t_assembly"
   ],
   "seconds": 30.0,
   "unlocks": [
    "reinforced_plate",
    "f_building1x1c",
    "f_building2x1f",
    "f_building1x1h"
   ]
  },
  {
   "category": "Advanced",
   "cost": {
    "hdframe": 60,
    "wire": 60
   },
   "desc": "Advanced material refinement expanding building options.",
   "icon": "icons/textures__tech__robots__robot_robotics_05_1.png",
   "id": "t_structures2",
   "name": "Advanced Materials",
   "order": 2,
   "requires": [
    "t_research1"
   ],
   "seconds": 1600.0,
   "unlocks": [
    "f_building1x1b",
    "f_building2x1c",
    "f_building2x1e",
    "refined_crystal",
    "f_foundation_basic",
    "cable"
   ]
  },
  {
   "category": "Advanced",
   "cost": {
    "circuit_board": 20,
    "refined_crystal": 20,
    "robot_datacube": 60
   },
   "desc": "Understanding of core structural matrices allowing for advanced chip, matrix, and frame production.",
   "icon": "icons/textures__tech__robots__robot_robotics_06_1.png",
   "id": "t_structures4",
   "name": "Advanced Structures",
   "order": null,
   "requires": [
    "t_structures2"
   ],
   "seconds": 2000.0,
   "unlocks": [
    "f_building2x2a",
    "f_building2x1b",
    "f_building3x2b",
    "f_building2x2b",
    "f_foundation_adv",
    "icchip",
    "c_modulehealth",
    "c_modulehealth_s",
    "c_advanced_assembler"
   ]
  },
  {
   "category": "Hybrid",
   "cost": {
    "optic_cable": 30,
    "robot_research": 30
   },
   "desc": "Highest level of refinement and foundational building materials for the most sophisticated structures",
   "icon": "icons/frame__building_2x2_e.png",
   "id": "t_structures5",
   "name": "Epic Structures",
   "order": 2,
   "requires": [
    "t_research2"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "f_building2x2d",
    "f_building2x2e",
    "fused_electrodes",
    "c_advanced_refinery",
    "f_human_foundation8",
    "uframe"
   ]
  },
  {
   "category": "Alien",
   "cost": {
    "alien_datacube": 40,
    "cpu": 10
   },
   "desc": "Ability to send data to any point in the simulation",
   "icon": "icons/textures__tech__alien__alien_control_02_1.png",
   "id": "t_teleportation",
   "name": "Teleportation",
   "order": null,
   "requires": [
    "t_phase"
   ],
   "seconds": 6000.0,
   "unlocks": [
    "c_unit_teleport",
    "c_turret_phaseflower"
   ]
  }
 ]
};
window.DESYNCED_RESIM = {
 "charges": [
  {
   "amount": 1,
   "charge": "robot",
   "item": "robot_datacube",
   "requires": null,
   "seconds": 1.0
  },
  {
   "amount": 5,
   "charge": "robot",
   "item": "robot_research",
   "requires": null,
   "seconds": 1.0
  },
  {
   "amount": 1,
   "charge": "human",
   "item": "human_datacube",
   "requires": "c_human_ac",
   "seconds": 1.0
  },
  {
   "amount": 5,
   "charge": "human",
   "item": "human_research",
   "requires": "c_human_ac",
   "seconds": 1.0
  },
  {
   "amount": 5,
   "charge": "virus",
   "item": "virus_research",
   "requires": "c_virus_ac",
   "seconds": 1.0
  },
  {
   "amount": 1,
   "charge": "virus",
   "item": "virus_research_data",
   "requires": "c_virus_ac",
   "seconds": 1.0
  },
  {
   "amount": 1,
   "charge": "blight",
   "item": "blight_datacube",
   "requires": "c_blight_ac",
   "seconds": 1.0
  },
  {
   "amount": 5,
   "charge": "blight",
   "item": "blight_research",
   "requires": "c_blight_ac",
   "seconds": 1.0
  },
  {
   "amount": 1,
   "charge": "alien",
   "item": "alien_datacube",
   "requires": "c_alien_ac",
   "seconds": 1.0
  },
  {
   "amount": 5,
   "charge": "alien",
   "item": "alien_research",
   "requires": "c_alien_ac",
   "seconds": 1.0
  }
 ],
 "upgrades": [
  {
   "amount": 5,
   "charge": "robot",
   "from": "c_miner",
   "requires": null,
   "seconds": 10.0,
   "to": "c_adv_miner"
  },
  {
   "amount": 15,
   "charge": "robot",
   "from": "f_bot_1m_a",
   "requires": null,
   "seconds": 40.0,
   "to": "f_bot_1l_a"
  },
  {
   "amount": 20,
   "charge": "robot",
   "from": "f_bot_1s_a",
   "requires": null,
   "seconds": 40.0,
   "to": "f_bot_1s_adw"
  },
  {
   "amount": 15,
   "charge": "robot",
   "from": "f_bot_1s_b",
   "requires": null,
   "seconds": 40.0,
   "to": "f_bot_1s_as"
  },
  {
   "amount": 10,
   "charge": "human",
   "from": "c_power_transmitter",
   "requires": "c_human_ac",
   "seconds": 10.0,
   "to": "c_large_power_transmitter"
  },
  {
   "amount": 5,
   "charge": "human",
   "from": "c_turret",
   "requires": "c_human_ac",
   "seconds": 10.0,
   "to": "c_extractor"
  },
  {
   "amount": 10,
   "charge": "human",
   "from": "f_bot_1m1s",
   "requires": "c_human_ac",
   "seconds": 20.0,
   "to": "f_human_tank"
  },
  {
   "amount": 5,
   "charge": "human",
   "from": "f_drone_miner_a",
   "requires": "c_human_ac",
   "seconds": 40.0,
   "to": "f_drone_adv_miner"
  },
  {
   "amount": 10,
   "charge": "human",
   "from": "f_flyer_bot",
   "requires": "c_human_ac",
   "seconds": 20.0,
   "to": "f_human_flyer"
  },
  {
   "amount": 5,
   "charge": "virus",
   "from": "c_deconstructor",
   "requires": "c_virus_ac",
   "seconds": 2.0,
   "to": "c_virus_recycler"
  },
  {
   "amount": 1,
   "charge": "virus",
   "from": "f_drone_transfer_a",
   "requires": "c_virus_ac",
   "seconds": 6.0,
   "to": "f_wasp1"
  },
  {
   "amount": 5,
   "charge": "virus",
   "from": "f_gastarias1",
   "requires": "c_virus_ac",
   "seconds": 20.0,
   "to": "f_gastarias2"
  },
  {
   "amount": 20,
   "charge": "virus",
   "from": "f_gastarid1",
   "requires": "c_virus_ac",
   "seconds": 20.0,
   "to": "f_lucanops1"
  },
  {
   "amount": 1,
   "charge": "virus",
   "from": "f_trilobyte1",
   "requires": "c_virus_ac",
   "seconds": 6.0,
   "to": "f_trilobyte1b"
  },
  {
   "amount": 20,
   "charge": "blight",
   "from": "c_blight_converter",
   "requires": "c_blight_ac",
   "seconds": 20.0,
   "to": "c_blight_magnifier"
  },
  {
   "amount": 5,
   "charge": "blight",
   "from": "c_crystal_power",
   "requires": "c_blight_ac",
   "seconds": 10.0,
   "to": "c_blightcrystal_power"
  },
  {
   "amount": 1,
   "charge": "blight",
   "from": "c_shield_generator",
   "requires": "c_blight_ac",
   "seconds": 10.0,
   "to": "c_blight_shield"
  },
  {
   "amount": 5,
   "charge": "blight",
   "from": "c_shield_generator2",
   "requires": "c_blight_ac",
   "seconds": 20.0,
   "to": "c_shield_generator3"
  },
  {
   "amount": 5,
   "charge": "alien",
   "from": "c_photon_beam",
   "requires": "c_alien_ac",
   "seconds": 10.0,
   "to": "c_alien_ion_lance"
  },
  {
   "amount": 10,
   "charge": "alien",
   "from": "c_plasma_turret",
   "requires": "c_alien_ac",
   "seconds": 10.0,
   "to": "c_sentinel_lance_comp"
  },
  {
   "amount": 20,
   "charge": "alien",
   "from": "f_human_tankframe",
   "requires": "c_alien_ac",
   "seconds": 10.0,
   "to": "f_alien_tankframe"
  },
  {
   "amount": 10,
   "charge": "alien",
   "from": "f_hybrid_alien_soldier",
   "requires": "c_alien_ac",
   "seconds": 10.0,
   "to": "f_alien_soldier"
  }
 ]
};
