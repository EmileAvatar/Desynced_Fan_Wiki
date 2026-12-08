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
  "stats": [
   [
    "Range",
    "5"
   ],
   [
    "Repair/sec",
    "3"
   ],
   [
    "Charge Time",
    "1s"
   ],
   [
    "Power Usage",
    "75"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "2000"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "1750"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "2000"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "2500"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "20"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "12"
   ],
   [
    "Charge Time",
    "4s"
   ],
   [
    "Power Storage",
    "100000"
   ],
   [
    "Drain Rate",
    "2500"
   ],
   [
    "Consumed",
    "Plasma Crystal"
   ]
  ]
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
  "stats": [
   [
    "Power Usage",
    "500"
   ]
  ],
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
  "stats": [
   [
    "Charge Time",
    "6s"
   ],
   [
    "Power Usage",
    "250"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "50"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "3"
   ],
   [
    "Repair/sec",
    "8"
   ],
   [
    "Charge Time",
    "1s"
   ],
   [
    "Power Usage",
    "25"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "1"
   ],
   [
    "Repair/sec",
    "2"
   ],
   [
    "Charge Time",
    "1s"
   ],
   [
    "Power Usage",
    "25"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "6"
   ],
   [
    "DPS",
    "60"
   ],
   [
    "Damage Type",
    "Physical"
   ],
   [
    "Charge Time",
    "0.2s"
   ],
   [
    "Damage",
    "12"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "100"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "1"
   ],
   [
    "DPS",
    "35"
   ],
   [
    "Damage Type",
    "Physical"
   ],
   [
    "Charge Time",
    "1.4s"
   ],
   [
    "Damage",
    "49"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "Yes"
   ]
  ]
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
  "stats": [
   [
    "Charge Time",
    "4s"
   ],
   [
    "Power Storage",
    "20000"
   ],
   [
    "Drain Rate",
    "500"
   ],
   [
    "Consumed",
    "Blight Crystal Chunk"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "50"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "2"
   ],
   [
    "Power Usage",
    "500"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "6"
   ],
   [
    "Charge Time",
    "4s"
   ],
   [
    "Power Storage",
    "50000"
   ],
   [
    "Drain Rate",
    "1250"
   ],
   [
    "Consumed",
    "Blight Plasma"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "500"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "7"
   ],
   [
    "DPS",
    "35"
   ],
   [
    "Damage Type",
    "Plasma"
   ],
   [
    "Charge Time",
    "1.2s"
   ],
   [
    "Damage",
    "42"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Effect",
    "Damage over Time"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "50"
   ],
   [
    "DoT Damage",
    "20"
   ],
   [
    "DoT Duration",
    "3s"
   ]
  ],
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
  "stats": [
   [
    "Power Storage",
    "4000"
   ],
   [
    "Drain Rate",
    "100"
   ],
   [
    "Charge Rate",
    "800"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "5"
   ],
   [
    "DPS",
    "0"
   ],
   [
    "Damage Type",
    "Energy"
   ],
   [
    "Blast Radius",
    "2"
   ],
   [
    "Charge Time",
    "5s"
   ],
   [
    "Damage",
    "2"
   ],
   [
    "Attack Pattern",
    "Blast"
   ],
   [
    "Effect",
    "BitLock"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "25"
   ],
   [
    "BitLock Duration",
    "5s"
   ]
  ],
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
  "stats": [
   [
    "Charge Time",
    "4s"
   ],
   [
    "Power Storage",
    "6000"
   ],
   [
    "Drain Rate",
    "150"
   ],
   [
    "Consumed",
    "Crystal Chunk"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "1000"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "5"
   ],
   [
    "Charge Time",
    "2s"
   ],
   [
    "Power Usage",
    "500"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "7"
   ],
   [
    "DPS",
    "60"
   ],
   [
    "Damage Type",
    "Energy"
   ],
   [
    "Charge Time",
    "1.2s"
   ],
   [
    "Damage",
    "72"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "50"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "5"
   ],
   [
    "Charge Time",
    "4s"
   ],
   [
    "Power Usage",
    "25"
   ]
  ]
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
  "stats": [
   [
    "Range",
    "8"
   ],
   [
    "DPS",
    "30"
   ],
   [
    "Damage Type",
    "Energy"
   ],
   [
    "Charge Time",
    "1s"
   ],
   [
    "Damage",
    "30"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Effect",
    "Power Drain"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "25"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "25"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "25"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "50"
   ]
  ]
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
  "stats": [
   [
    "Power Usage",
    "25"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "25"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "8"
   ],
   [
    "DPS",
    "120"
   ],
   [
    "Damage Type",
    "Plasma"
   ],
   [
    "Charge Time",
    "1.2s"
   ],
   [
    "Damage",
    "144"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Effect",
    "Damage over Time"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "325"
   ],
   [
    "DoT Damage",
    "10"
   ],
   [
    "DoT Duration",
    "3s"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "25"
   ],
   [
    "Charge Time",
    "4s"
   ],
   [
    "Power Production",
    "50000"
   ],
   [
    "Power Storage",
    "1000000"
   ],
   [
    "Drain Rate",
    "500000"
   ],
   [
    "Consumed",
    "Anomaly Particle"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "20"
   ],
   [
    "Charge Time",
    "4s"
   ],
   [
    "Power Production",
    "50"
   ],
   [
    "Power Storage",
    "600000"
   ],
   [
    "Drain Rate",
    "50000"
   ],
   [
    "Consumed",
    "Enriched Reactor Fuel Rods"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "1"
   ],
   [
    "DPS",
    "12"
   ],
   [
    "Damage Type",
    "Energy"
   ],
   [
    "Charge Time",
    "0.6s"
   ],
   [
    "Damage",
    "7"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Effect",
    "BitLock"
   ],
   [
    "Move and Fire",
    "No"
   ],
   [
    "BitLock Duration",
    "5s"
   ]
  ]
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
  "stats": [
   [
    "Range",
    "2"
   ],
   [
    "Charge Time",
    "30s"
   ],
   [
    "Power Usage",
    "5"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "20"
   ],
   [
    "Min. Range",
    "4"
   ],
   [
    "DPS",
    "45"
   ],
   [
    "Damage Type",
    "Physical"
   ],
   [
    "Blast Radius",
    "2"
   ],
   [
    "Charge Time",
    "3.6s"
   ],
   [
    "Damage",
    "162"
   ],
   [
    "Attack Pattern",
    "Blast"
   ],
   [
    "Move and Fire",
    "No"
   ],
   [
    "Power Usage",
    "250"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Power Storage",
    "10000"
   ],
   [
    "Drain Rate",
    "250"
   ],
   [
    "Charge Rate",
    "2000"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "750"
   ]
  ]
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
  "stats": [
   [
    "Power Usage",
    "2000"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "15"
   ],
   [
    "DPS",
    "100"
   ],
   [
    "Damage Type",
    "Plasma"
   ],
   [
    "Charge Time",
    "3s"
   ],
   [
    "Damage",
    "300"
   ],
   [
    "Attack Pattern",
    "Beam"
   ],
   [
    "Effect",
    "Damage over Time"
   ],
   [
    "Move and Fire",
    "No"
   ],
   [
    "Power Usage",
    "500"
   ],
   [
    "DoT Damage",
    "10"
   ],
   [
    "DoT Duration",
    "3s"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "1000"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Power Storage",
    "4000"
   ],
   [
    "Drain Rate",
    "100"
   ],
   [
    "Charge Rate",
    "800"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "8"
   ],
   [
    "Power Production",
    "200"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Charge Time",
    "4s"
   ],
   [
    "Power Storage",
    "150000"
   ],
   [
    "Drain Rate",
    "10000"
   ],
   [
    "Consumed",
    "Reactor Fuel Rods"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "12"
   ],
   [
    "Power Production",
    "1000"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "6"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "7"
   ],
   [
    "DPS",
    "75"
   ],
   [
    "Damage Type",
    "Plasma"
   ],
   [
    "Charge Time",
    "0.4s"
   ],
   [
    "Damage",
    "30"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Effect",
    "Damage over Time"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "150"
   ],
   [
    "DoT Damage",
    "10"
   ],
   [
    "DoT Duration",
    "3s"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "10"
   ],
   [
    "Power Usage",
    "1000"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Charge Time",
    "6s"
   ],
   [
    "Power Usage",
    "50"
   ]
  ]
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
  "stats": [
   [
    "Charge Time",
    "6s"
   ],
   [
    "Power Usage",
    "50"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "25"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "12"
   ],
   [
    "DPS",
    "90"
   ],
   [
    "Damage Type",
    "Plasma"
   ],
   [
    "Charge Time",
    "0.8s"
   ],
   [
    "Damage",
    "72"
   ],
   [
    "Attack Pattern",
    "Beam"
   ],
   [
    "Effect",
    "Damage over Time"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "350"
   ],
   [
    "DoT Damage",
    "10"
   ],
   [
    "DoT Duration",
    "3s"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "3"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "1"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "2"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "3"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "2000"
   ]
  ]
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
  "stats": [
   [
    "Power Usage",
    "25"
   ]
  ],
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
  "stats": [
   [
    "Power Storage",
    "1000000"
   ],
   [
    "Drain Rate",
    "5000"
   ],
   [
    "Charge Rate",
    "5000"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "10"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "20"
   ]
  ],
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
  "stats": [
   [
    "Bandwidth",
    "500"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "100"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "15"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "7"
   ],
   [
    "DPS",
    "107"
   ],
   [
    "Damage Type",
    "Energy"
   ],
   [
    "Charge Time",
    "1.2s"
   ],
   [
    "Damage",
    "128"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "100"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "100"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "100"
   ]
  ]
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
  "stats": [
   [
    "Range",
    "5"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "5"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "5"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "50"
   ],
   [
    "Charge Time",
    "2s"
   ],
   [
    "Power Usage",
    "5"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "4"
   ],
   [
    "DPS",
    "25"
   ],
   [
    "Damage Type",
    "Physical"
   ],
   [
    "Charge Time",
    "1.4s"
   ],
   [
    "Damage",
    "35"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "No"
   ]
  ]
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
  "stats": [
   [
    "Power Storage",
    "100000"
   ],
   [
    "Drain Rate",
    "500"
   ],
   [
    "Charge Rate",
    "500"
   ]
  ],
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
  "stats": [
   [
    "Power Storage",
    "50000"
   ],
   [
    "Drain Rate",
    "1250"
   ],
   [
    "Charge Rate",
    "10000"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "10"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "1"
   ],
   [
    "DPS",
    "40"
   ],
   [
    "Damage Type",
    "Energy"
   ],
   [
    "Targeting",
    "Ground Only"
   ],
   [
    "Charge Time",
    "1.6s"
   ],
   [
    "Damage",
    "64"
   ],
   [
    "Attack Pattern",
    "Pulse"
   ],
   [
    "Effect",
    "Shield Recharge"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "50"
   ],
   [
    "Shield Recharge",
    "20"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "25"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "100"
   ]
  ]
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
  "stats": [
   [
    "Power Usage",
    "15"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Power Production",
    "100"
   ]
  ]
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
  "stats": [
   [
    "Range",
    "16"
   ],
   [
    "Min. Range",
    "4"
   ],
   [
    "DPS",
    "100"
   ],
   [
    "Damage Type",
    "Physical"
   ],
   [
    "Blast Radius",
    "2"
   ],
   [
    "Charge Time",
    "6s"
   ],
   [
    "Damage",
    "600"
   ],
   [
    "Attack Pattern",
    "Blast"
   ],
   [
    "Move and Fire",
    "No"
   ],
   [
    "Power Usage",
    "250"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "20"
   ],
   [
    "DPS",
    "180"
   ],
   [
    "Damage Type",
    "Plasma"
   ],
   [
    "Charge Time",
    "1.4s"
   ],
   [
    "Damage",
    "252"
   ],
   [
    "Attack Pattern",
    "Beam"
   ],
   [
    "Effect",
    "Damage over Time"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "750"
   ],
   [
    "DoT Damage",
    "10"
   ],
   [
    "DoT Duration",
    "3s"
   ]
  ]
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
  "stats": [
   [
    "Range",
    "15"
   ],
   [
    "DPS",
    "121"
   ],
   [
    "Damage Type",
    "Plasma"
   ],
   [
    "Charge Time",
    "1.4s"
   ],
   [
    "Damage",
    "170"
   ],
   [
    "Attack Pattern",
    "Beam"
   ],
   [
    "Effect",
    "Damage over Time"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "500"
   ],
   [
    "DoT Damage",
    "10"
   ],
   [
    "DoT Duration",
    "3s"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "4"
   ],
   [
    "DPS",
    "25"
   ],
   [
    "Damage Type",
    "Physical"
   ],
   [
    "Charge Time",
    "1.4s"
   ],
   [
    "Damage",
    "35"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "No"
   ]
  ]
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
  "stats": [
   [
    "Power Usage",
    "500"
   ],
   [
    "Uplink Speed",
    "333%"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "7"
   ],
   [
    "DPS",
    "75"
   ],
   [
    "Damage Type",
    "Plasma"
   ],
   [
    "Charge Time",
    "0.4s"
   ],
   [
    "Damage",
    "30"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Effect",
    "Damage over Time"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "150"
   ],
   [
    "DoT Damage",
    "10"
   ],
   [
    "DoT Duration",
    "3s"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "3"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "4"
   ]
  ]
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
  "stats": [
   [
    "Range",
    "5"
   ],
   [
    "DPS",
    "15"
   ],
   [
    "Damage Type",
    "Plasma"
   ],
   [
    "Charge Time",
    "3.2s"
   ],
   [
    "Damage",
    "48"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Effect",
    "Phase"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "125"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "8"
   ],
   [
    "DPS",
    "60"
   ],
   [
    "Damage Type",
    "Energy"
   ],
   [
    "Charge Time",
    "2s"
   ],
   [
    "Damage",
    "120"
   ],
   [
    "Attack Pattern",
    "Beam"
   ],
   [
    "Move and Fire",
    "No"
   ],
   [
    "Power Usage",
    "100"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "10"
   ],
   [
    "Min. Range",
    "2"
   ],
   [
    "DPS",
    "45"
   ],
   [
    "Damage Type",
    "Energy"
   ],
   [
    "Blast Radius",
    "2"
   ],
   [
    "Charge Time",
    "4s"
   ],
   [
    "Damage",
    "180"
   ],
   [
    "Attack Pattern",
    "Blast"
   ],
   [
    "Move and Fire",
    "No"
   ],
   [
    "Power Usage",
    "125"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "6"
   ],
   [
    "DPS",
    "60"
   ],
   [
    "Damage Type",
    "Plasma"
   ],
   [
    "Blast Radius",
    "1"
   ],
   [
    "Charge Time",
    "1.4s"
   ],
   [
    "Damage",
    "84"
   ],
   [
    "Attack Pattern",
    "Blast"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "325"
   ],
   [
    "DoT Damage",
    "10"
   ],
   [
    "DoT Duration",
    "3s"
   ]
  ]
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
  "stats": [
   [
    "Power Usage",
    "150"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "15"
   ],
   [
    "Min. Range",
    "3"
   ],
   [
    "DPS",
    "50"
   ],
   [
    "Damage Type",
    "Plasma"
   ],
   [
    "Blast Radius",
    "2"
   ],
   [
    "Charge Time",
    "5s"
   ],
   [
    "Damage",
    "250"
   ],
   [
    "Attack Pattern",
    "Blast"
   ],
   [
    "Effect",
    "Damage over Time"
   ],
   [
    "Move and Fire",
    "No"
   ],
   [
    "Power Usage",
    "175"
   ],
   [
    "DoT Damage",
    "10"
   ],
   [
    "DoT Duration",
    "3s"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "7"
   ],
   [
    "DPS",
    "50"
   ],
   [
    "Damage Type",
    "Plasma"
   ],
   [
    "Charge Time",
    "1.4s"
   ],
   [
    "Damage",
    "70"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Effect",
    "Damage over Time"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "100"
   ],
   [
    "DoT Damage",
    "10"
   ],
   [
    "DoT Duration",
    "3s"
   ]
  ]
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
  "stats": [
   [
    "Range",
    "6"
   ],
   [
    "DPS",
    "55"
   ],
   [
    "Damage Type",
    "Plasma"
   ],
   [
    "Charge Time",
    "0.6s"
   ],
   [
    "Damage",
    "33"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Effect",
    "Damage over Time"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "75"
   ],
   [
    "DoT Damage",
    "30"
   ],
   [
    "DoT Duration",
    "3s"
   ]
  ],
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
  "stats": [
   [
    "Charge Time",
    "4s"
   ],
   [
    "Power Storage",
    "150000"
   ],
   [
    "Drain Rate",
    "10000"
   ],
   [
    "Consumed",
    "Reactor Fuel Rods"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "3"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "30"
   ],
   [
    "Charge Time",
    "0.4s"
   ],
   [
    "Power Usage",
    "5"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "1"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "10"
   ],
   [
    "Power Production",
    "500"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "15"
   ],
   [
    "Power Production",
    "2000"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "15"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Bandwidth",
    "500"
   ]
  ]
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
  "stats": [
   [
    "Bandwidth",
    "100"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "5"
   ],
   [
    "Power Production",
    "1000"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "25"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "25"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "150"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "25"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "500"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "5000"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "500"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "10000"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "3000"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "5000"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "6000"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "500"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "15000"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "25"
   ]
  ]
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
  "stats": [
   [
    "Range",
    "1"
   ],
   [
    "DPS",
    "60"
   ],
   [
    "Damage Type",
    "Energy"
   ],
   [
    "Targeting",
    "Ground Only"
   ],
   [
    "Charge Time",
    "1.6s"
   ],
   [
    "Damage",
    "96"
   ],
   [
    "Attack Pattern",
    "Pulse"
   ],
   [
    "Effect",
    "Disruptor"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "100"
   ],
   [
    "Shield Damage",
    "35"
   ],
   [
    "Shield Recharge",
    "30"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "6"
   ],
   [
    "DPS",
    "40"
   ],
   [
    "Damage Type",
    "Energy"
   ],
   [
    "Charge Time",
    "0.2s"
   ],
   [
    "Damage",
    "8"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "50"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "10"
   ],
   [
    "DPS",
    "100"
   ],
   [
    "Damage Type",
    "Plasma"
   ],
   [
    "Charge Time",
    "0.2s"
   ],
   [
    "Damage",
    "20"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "Yes"
   ]
  ]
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
  "stats": [
   [
    "Range",
    "10"
   ],
   [
    "Power Usage",
    "1000"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "60"
   ],
   [
    "Charge Time",
    "0.6s"
   ],
   [
    "Power Usage",
    "10"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "80"
   ],
   [
    "Charge Time",
    "2s"
   ],
   [
    "Power Usage",
    "250"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "30"
   ],
   [
    "Charge Time",
    "2s"
   ],
   [
    "Power Usage",
    "50"
   ]
  ]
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
  "stats": [
   [
    "Range",
    "10"
   ],
   [
    "DPS",
    "70"
   ],
   [
    "Damage Type",
    "Physical"
   ],
   [
    "Charge Time",
    "2.4s"
   ],
   [
    "Damage",
    "168"
   ],
   [
    "Attack Pattern",
    "Beam"
   ],
   [
    "Move and Fire",
    "No"
   ],
   [
    "Power Usage",
    "250"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "2000"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "8"
   ],
   [
    "DPS",
    "50"
   ],
   [
    "Damage Type",
    "Physical"
   ],
   [
    "Charge Time",
    "0.6s"
   ],
   [
    "Damage",
    "30"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "50"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "250"
   ]
  ],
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
  "stats": [
   [
    "Charge Time",
    "5s"
   ],
   [
    "Power Usage",
    "500"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "200"
   ]
  ],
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
  "stats": [
   [
    "Repair/sec",
    "2.5"
   ],
   [
    "Charge Time",
    "4s"
   ],
   [
    "Power Usage",
    "10"
   ]
  ],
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
  "stats": [
   [
    "Repair/sec",
    "0.5"
   ],
   [
    "Charge Time",
    "2s"
   ],
   [
    "Power Usage",
    "10"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "5"
   ],
   [
    "Repair/sec",
    "1"
   ],
   [
    "Charge Time",
    "1s"
   ],
   [
    "Power Usage",
    "10"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "100"
   ],
   [
    "Uplink Speed",
    "500%"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "25"
   ]
  ]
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
  "stats": [
   [
    "Power Usage",
    "350"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "150"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "1"
   ],
   [
    "DPS",
    "11"
   ],
   [
    "Damage Type",
    "Physical"
   ],
   [
    "Charge Time",
    "1.4s"
   ],
   [
    "Damage",
    "16"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "Yes"
   ]
  ]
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
  "stats": [
   [
    "Range",
    "30"
   ],
   [
    "Charge Time",
    "2s"
   ],
   [
    "Power Usage",
    "5"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "50"
   ],
   [
    "Charge Time",
    "1s"
   ],
   [
    "Power Usage",
    "10"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "35"
   ],
   [
    "Charge Time",
    "1s"
   ],
   [
    "Power Usage",
    "5"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "12"
   ],
   [
    "DPS",
    "70"
   ],
   [
    "Damage Type",
    "Plasma"
   ],
   [
    "Charge Time",
    "0.8s"
   ],
   [
    "Damage",
    "56"
   ],
   [
    "Attack Pattern",
    "Beam"
   ],
   [
    "Effect",
    "Damage over Time"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "400"
   ],
   [
    "DoT Damage",
    "30"
   ],
   [
    "DoT Duration",
    "5s"
   ]
  ]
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
  "stats": [
   [
    "Range",
    "10"
   ],
   [
    "DPS",
    "52"
   ],
   [
    "Damage Type",
    "Plasma"
   ],
   [
    "Charge Time",
    "0.8s"
   ],
   [
    "Damage",
    "42"
   ],
   [
    "Attack Pattern",
    "Beam"
   ],
   [
    "Effect",
    "Damage over Time"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "DoT Damage",
    "30"
   ],
   [
    "DoT Duration",
    "5s"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "1"
   ],
   [
    "Repair/sec",
    "2"
   ],
   [
    "Charge Time",
    "1s"
   ],
   [
    "Power Usage",
    "25"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "7"
   ],
   [
    "DPS",
    "15"
   ],
   [
    "Damage Type",
    "Energy"
   ],
   [
    "Charge Time",
    "1.2s"
   ],
   [
    "Damage",
    "18"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "25"
   ]
  ],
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
  "stats": [
   [
    "Power Storage",
    "30000"
   ],
   [
    "Drain Rate",
    "150"
   ],
   [
    "Charge Rate",
    "150"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "20"
   ],
   [
    "Power Production",
    "1000"
   ]
  ]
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
  "stats": [
   [
    "Power Usage",
    "10"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "8"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "40"
   ],
   [
    "Charge Time",
    "2s"
   ],
   [
    "Power Usage",
    "5"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "7"
   ],
   [
    "DPS",
    "8"
   ],
   [
    "Damage Type",
    "Energy"
   ],
   [
    "Charge Time",
    "1s"
   ],
   [
    "Damage",
    "8"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "25"
   ]
  ],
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
  "stats": [
   [
    "Power Production (daylight)",
    "50"
   ]
  ],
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
  "stats": [
   [
    "Power Production",
    "100"
   ],
   [
    "Power Production (daylight)",
    "200"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Charge Time",
    "6s"
   ],
   [
    "Power Usage",
    "50"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "7"
   ],
   [
    "Min. Range",
    "1"
   ],
   [
    "DPS",
    "15"
   ],
   [
    "Damage Type",
    "Physical"
   ],
   [
    "Blast Radius",
    "1"
   ],
   [
    "Charge Time",
    "6s"
   ],
   [
    "Damage",
    "90"
   ],
   [
    "Attack Pattern",
    "Blast"
   ],
   [
    "Move and Fire",
    "No"
   ],
   [
    "Power Usage",
    "50"
   ]
  ]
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
  "stack": 1,
  "stats": [
   [
    "Charge Time",
    "25s"
   ],
   [
    "Power Usage",
    "500"
   ]
  ]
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
  "stats": [
   [
    "Range",
    "6"
   ],
   [
    "DPS",
    "100"
   ],
   [
    "Damage Type",
    "Physical"
   ],
   [
    "Charge Time",
    "1.8s"
   ],
   [
    "Damage",
    "180"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "150"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "150"
   ]
  ]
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
  "stats": [
   [
    "Range",
    "10"
   ],
   [
    "Power Usage",
    "250"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "250"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "1"
   ],
   [
    "DPS",
    "7"
   ],
   [
    "Damage Type",
    "Physical"
   ],
   [
    "Charge Time",
    "0.6s"
   ],
   [
    "Damage",
    "4"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "No"
   ]
  ]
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
  "stats": [
   [
    "Range",
    "7"
   ],
   [
    "DPS",
    "60"
   ],
   [
    "Damage Type",
    "Energy"
   ],
   [
    "Charge Time",
    "1.2s"
   ],
   [
    "Damage",
    "72"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "50"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "6"
   ],
   [
    "DPS",
    "50"
   ],
   [
    "Damage Type",
    "Physical"
   ],
   [
    "Charge Time",
    "0.2s"
   ],
   [
    "Damage",
    "10"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "50"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "5"
   ],
   [
    "Charge Time",
    "4s"
   ],
   [
    "Power Usage",
    "100"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "150"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Power Usage",
    "2500"
   ],
   [
    "Uplink Speed",
    "500%"
   ]
  ]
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
  "stats": [
   [
    "Power Usage",
    "100"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "1"
   ],
   [
    "DPS",
    "70"
   ],
   [
    "Damage Type",
    "Energy"
   ],
   [
    "Targeting",
    "Ground Only"
   ],
   [
    "Charge Time",
    "1.6s"
   ],
   [
    "Damage",
    "112"
   ],
   [
    "Attack Pattern",
    "Pulse"
   ],
   [
    "Effect",
    "Slow"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "75"
   ],
   [
    "Slow amount",
    "50%"
   ],
   [
    "Slow Duration",
    "5s"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "7"
   ],
   [
    "DPS",
    "20"
   ],
   [
    "Damage Type",
    "Energy"
   ],
   [
    "Charge Time",
    "1.6s"
   ],
   [
    "Damage",
    "32"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Effect",
    "Slow"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "50"
   ],
   [
    "Slow amount",
    "50%"
   ],
   [
    "Slow Duration",
    "5s"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "3"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "25"
   ]
  ],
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
  "stats": [
   [
    "Power Usage",
    "1000"
   ],
   [
    "Consumed",
    "Virus Datakey"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "6"
   ],
   [
    "DPS",
    "0"
   ],
   [
    "Charge Time",
    "1.2s"
   ],
   [
    "Damage",
    "0"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Effect",
    "Possession"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "500"
   ]
  ],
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
  "stats": [
   [
    "Range",
    "5"
   ],
   [
    "DPS",
    "0"
   ],
   [
    "Damage Type",
    "Energy"
   ],
   [
    "Blast Radius",
    "2"
   ],
   [
    "Charge Time",
    "5s"
   ],
   [
    "Damage",
    "2"
   ],
   [
    "Attack Pattern",
    "Blast"
   ],
   [
    "Effect",
    "Infection"
   ],
   [
    "Move and Fire",
    "Yes"
   ],
   [
    "Power Usage",
    "125"
   ],
   [
    "BitLock Duration",
    "5s"
   ]
  ],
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
  "stats": [
   [
    "Charge Time",
    "30s"
   ],
   [
    "Power Usage",
    "1000"
   ]
  ],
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
  "stack": 1,
  "stats": [
   [
    "Range",
    "1"
   ],
   [
    "DPS",
    "25"
   ],
   [
    "Damage Type",
    "Physical"
   ],
   [
    "Charge Time",
    "2s"
   ],
   [
    "Damage",
    "50"
   ],
   [
    "Attack Pattern",
    "Single Target"
   ],
   [
    "Move and Fire",
    "No"
   ]
  ]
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
  "socket_list": [
   "Internal",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 4
  },
  "stats": [
   [
    "Durability",
    "500"
   ],
   [
    "Visibility Range",
    "10"
   ],
   [
    "Movement Speed",
    "4"
   ],
   [
    "Power Usage",
    "100"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "1000"
   ],
   [
    "Visibility Range",
    "35"
   ],
   [
    "Power Usage",
    "250"
   ]
  ],
  "techs": [
   "t_satellites"
  ],
  "tile_size": [
   3,
   2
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
  "stats": [
   [
    "Durability",
    "100"
   ],
   [
    "Movement Speed Increase",
    "200%"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "5"
   ],
   [
    "Visibility Range",
    "5"
   ],
   [
    "Drone Range",
    "6"
   ],
   [
    "Movement Speed",
    "3"
   ],
   [
    "Power Usage",
    "5"
   ],
   [
    "Slot Type",
    "drone"
   ]
  ],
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
  },
  "stats": [
   [
    "Durability",
    "100"
   ],
   [
    "Visibility Range",
    "4"
   ]
  ]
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "1000"
   ],
   [
    "Visibility Range",
    "80"
   ],
   [
    "Power Usage",
    "200"
   ]
  ],
  "techs": [
   "t_alien_command2",
   "t_alien_faction_npc"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "700"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "4"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "450"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "6"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "400"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "3"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "100"
   ],
   [
    "Visibility Range",
    "8"
   ],
   [
    "Movement Speed",
    "5"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "800"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Power Usage",
    "50"
   ]
  ],
  "techs": [
   "t_human_defense1",
   "t_human_faction_npc"
  ],
  "tile_size": [
   2,
   2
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
  "stats": [
   [
    "Durability",
    "100"
   ],
   [
    "Movement Speed Increase",
    "115%"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "1"
   ],
   [
    "Visibility Range",
    "3"
   ],
   [
    "Power Usage",
    "5"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 3
  },
  "stats": [
   [
    "Durability",
    "750"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Power Usage",
    "3750"
   ]
  ],
  "techs": [
   "t_human_comm2",
   "t_human_faction_npc"
  ],
  "tile_size": [
   5,
   5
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "800"
   ],
   [
    "Visibility Range",
    "10"
   ],
   [
    "Movement Speed",
    "4"
   ]
  ],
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
  "stats": [
   [
    "Durability",
    "1000"
   ]
  ],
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
  "stats": [
   [
    "Durability",
    "1"
   ],
   [
    "Movement Speed Increase",
    "175%"
   ]
  ],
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
  "socket_list": [
   "Large",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Large": 1
  },
  "stats": [
   [
    "Durability",
    "100"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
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
  "socket_list": [
   "Medium",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Medium": 1
  },
  "stats": [
   [
    "Durability",
    "100"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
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
  "socket_list": [
   "Small",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Small": 1
  },
  "stats": [
   [
    "Durability",
    "100"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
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
  "socket_list": [
   "Small",
   "Small",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Small": 2
  },
  "stats": [
   [
    "Durability",
    "100"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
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
  "socket_list": [
   "Medium",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Medium": 1
  },
  "stats": [
   [
    "Durability",
    "250"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Component Efficiency",
    "200%"
   ]
  ],
  "techs": [
   "t_storage3"
  ],
  "tile_size": [
   1,
   2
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
  "socket_list": [
   "Medium",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 3,
   "Medium": 1
  },
  "stats": [
   [
    "Durability",
    "250"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
  "techs": [
   "t_robot_tech_basic",
   "t_robots_ai"
  ],
  "tile_size": [
   1,
   2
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
  "socket_list": [
   "Medium",
   "Large",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Large": 1,
   "Medium": 1
  },
  "stats": [
   [
    "Durability",
    "400"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
  "techs": [
   "t_structures4"
  ],
  "tile_size": [
   1,
   2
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
  "socket_list": [
   "Medium",
   "Small",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Medium": 1,
   "Small": 1
  },
  "stats": [
   [
    "Durability",
    "300"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
  "techs": [
   "t_structures1"
  ],
  "tile_size": [
   1,
   2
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
  "socket_list": [
   "Medium",
   "Medium",
   "Internal",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 4,
   "Medium": 2
  },
  "stats": [
   [
    "Durability",
    "400"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
  "techs": [
   "t_robotics10"
  ],
  "tile_size": [
   1,
   2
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
  "socket_list": [
   "Medium",
   "Medium",
   "Internal",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 4,
   "Medium": 2
  },
  "stats": [
   [
    "Durability",
    "600"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Component Efficiency",
    "120%"
   ]
  ],
  "techs": [
   "t_structures2"
  ],
  "tile_size": [
   1,
   2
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
  "socket_list": [
   "Medium",
   "Small",
   "Small",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Medium": 1,
   "Small": 2
  },
  "stats": [
   [
    "Durability",
    "600"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Component Efficiency",
    "150%"
   ]
  ],
  "techs": [
   "t_structures2"
  ],
  "tile_size": [
   1,
   2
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
  "socket_list": [
   "Medium",
   "Small",
   "Small",
   "Small",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 3,
   "Medium": 1,
   "Small": 3
  },
  "stats": [
   [
    "Durability",
    "1000"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Component Efficiency",
    "150%"
   ]
  ],
  "techs": [
   "t_structures5"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Medium",
   "Medium",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Medium": 2
  },
  "stats": [
   [
    "Durability",
    "700"
   ],
   [
    "Visibility Range",
    "20"
   ]
  ],
  "techs": [
   "t_robotics0"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Medium",
   "Medium",
   "Large",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 3,
   "Large": 1,
   "Medium": 2
  },
  "stats": [
   [
    "Durability",
    "800"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Component Efficiency",
    "130%"
   ]
  ],
  "techs": [
   "t_structures4"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Large",
   "Medium",
   "Medium",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 3,
   "Large": 1,
   "Medium": 2
  },
  "stats": [
   [
    "Durability",
    "1000"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Component Efficiency",
    "150%"
   ]
  ],
  "techs": [
   "t_robotics3"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Large",
   "Medium",
   "Medium",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 3,
   "Large": 1,
   "Medium": 2
  },
  "stats": [
   [
    "Durability",
    "1000"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Component Efficiency",
    "150%"
   ]
  ],
  "techs": [
   "t_structures5"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Medium",
   "Medium",
   "Medium",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 3,
   "Medium": 3
  },
  "stats": [
   [
    "Durability",
    "700"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Component Efficiency",
    "150%"
   ]
  ],
  "techs": [
   "t_structures4"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Medium",
   "Medium",
   "Small",
   "Small",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 3,
   "Medium": 2,
   "Small": 2
  },
  "stats": [
   [
    "Durability",
    "800"
   ],
   [
    "Visibility Range",
    "35"
   ]
  ],
  "techs": [
   "t_structures4"
  ],
  "tile_size": [
   2,
   3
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
  "socket_list": [
   "Medium",
   "Medium",
   "Medium",
   "Large",
   "Internal",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 4,
   "Large": 1,
   "Medium": 3
  },
  "stats": [
   [
    "Durability",
    "1200"
   ],
   [
    "Visibility Range",
    "35"
   ],
   [
    "Component Efficiency",
    "200%"
   ]
  ],
  "techs": [
   "t_robotics3"
  ],
  "tile_size": [
   3,
   2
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "1000"
   ],
   [
    "Visibility Range",
    "40"
   ]
  ],
  "techs": [
   "t_human_defense1",
   "t_human_faction_npc",
   "t_human_tech_basic"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "100"
   ],
   [
    "Visibility Range",
    "5"
   ],
   [
    "Movement Speed",
    "5"
   ],
   [
    "Power Usage",
    "25"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Medium",
   "Medium",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Medium": 2
  },
  "stats": [
   [
    "Durability",
    "400"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Movement Speed",
    "4"
   ],
   [
    "Power Usage",
    "10"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "800"
   ],
   [
    "Visibility Range",
    "20"
   ]
  ],
  "techs": [
   "t_human_faction_npc",
   "t_human_industry3"
  ],
  "tile_size": [
   5,
   4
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "700"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Power Usage",
    "125"
   ]
  ],
  "techs": [
   "t_alien_command3",
   "t_alien_faction_npc"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Medium",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Medium": 1
  },
  "stats": [
   [
    "Durability",
    "350"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "2"
   ],
   [
    "Power Usage",
    "20"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Small",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Small": 1
  },
  "stats": [
   [
    "Durability",
    "200"
   ],
   [
    "Visibility Range",
    "10"
   ],
   [
    "Movement Speed",
    "4"
   ],
   [
    "Power Usage",
    "15"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Medium",
   "Internal"
  ],
  "sockets": {
   "Internal": 1,
   "Medium": 1
  },
  "stats": [
   [
    "Durability",
    "500"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Component Efficiency",
    "150%"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "75"
   ],
   [
    "Visibility Range",
    "5"
   ],
   [
    "Drone Range",
    "6"
   ],
   [
    "Movement Speed",
    "6"
   ],
   [
    "Power Usage",
    "5"
   ],
   [
    "Slot Type",
    "drone"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "1500"
   ],
   [
    "Visibility Range",
    "10"
   ],
   [
    "Movement Speed",
    "2"
   ],
   [
    "Component Efficiency",
    "400%"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "stats": [
   [
    "Durability",
    "5"
   ],
   [
    "Visibility Range",
    "3"
   ],
   [
    "Drone Range",
    "10"
   ],
   [
    "Movement Speed",
    "4"
   ],
   [
    "Power Usage",
    "5"
   ],
   [
    "Slot Type",
    "drone"
   ]
  ],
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
  "socket_list": [
   "Small",
   "Internal",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 4,
   "Small": 1
  },
  "stats": [
   [
    "Durability",
    "200"
   ],
   [
    "Visibility Range",
    "8"
   ],
   [
    "Movement Speed",
    "2"
   ],
   [
    "Component Efficiency",
    "300%"
   ],
   [
    "Power Usage",
    "20"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "700"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Power Usage",
    "50"
   ]
  ],
  "techs": [
   "t_human_faction_npc",
   "t_human_industry2"
  ],
  "tile_size": [
   3,
   3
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "80"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Movement Speed",
    "7"
   ],
   [
    "Power Usage",
    "25"
   ],
   [
    "Slot Type",
    "flyer"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "700"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
  "techs": [
   "t_alien_extractor",
   "t_alien_faction_npc"
  ],
  "tile_size": [
   3,
   3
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
  "stats": [
   [
    "Durability",
    "1"
   ],
   [
    "Movement Speed Increase",
    "115%"
   ]
  ],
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
  "stats": [
   [
    "Durability",
    "1"
   ],
   [
    "Movement Speed Increase",
    "175%"
   ]
  ],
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
  "stats": [
   [
    "Durability",
    "1"
   ],
   [
    "Movement Speed Increase",
    "125%"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 4
  },
  "stats": [
   [
    "Durability",
    "500"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "5"
   ],
   [
    "Power Usage",
    "100"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "1000"
   ],
   [
    "Visibility Range",
    "30"
   ]
  ],
  "techs": [
   "t_fusion_generator"
  ],
  "tile_size": [
   5,
   5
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
  "stats": [
   [
    "Durability",
    "150"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "56"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "4"
   ],
   [
    "Slot Type",
    "bughole"
   ]
  ]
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
  "stats": [
   [
    "Durability",
    "1"
   ],
   [
    "Movement Speed Increase",
    "175%"
   ]
  ],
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
  "socket_list": [
   "Medium",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 3,
   "Medium": 1
  },
  "stats": [
   [
    "Durability",
    "350"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "4"
   ],
   [
    "Power Usage",
    "15"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "2000"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Power Production",
    "5000"
   ]
  ],
  "techs": [
   "t_alien_command3",
   "t_alien_faction_npc"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Medium",
   "Internal"
  ],
  "sockets": {
   "Internal": 1,
   "Medium": 1
  },
  "stats": [
   [
    "Durability",
    "1500"
   ],
   [
    "Visibility Range",
    "40"
   ]
  ],
  "techs": [
   "t_human_defense2",
   "t_human_faction_npc"
  ],
  "tile_size": [
   3,
   3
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "2500"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Movement Speed",
    "5"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "stats": [
   [
    "Durability",
    "1"
   ],
   [
    "Movement Speed Increase",
    "200%"
   ]
  ],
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
  "socket_list": [
   "Medium",
   "Small",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 3,
   "Medium": 1,
   "Small": 1
  },
  "stats": [
   [
    "Durability",
    "550"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "3"
   ],
   [
    "Power Usage",
    "15"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "stats": [
   [
    "Durability",
    "100"
   ],
   [
    "Movement Speed Increase",
    "150%"
   ]
  ],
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
  },
  "stats": [
   [
    "Durability",
    "50"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "3"
   ],
   [
    "Power Usage",
    "25"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ]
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
  "socket_list": [
   "Medium",
   "Internal"
  ],
  "sockets": {
   "Internal": 1,
   "Medium": 1
  },
  "stats": [
   [
    "Durability",
    "1000"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "4"
   ],
   [
    "Power Usage",
    "75"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ]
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
  "socket_list": [
   "Small",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Small": 1
  },
  "stats": [
   [
    "Durability",
    "800"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "4"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "350"
   ],
   [
    "Visibility Range",
    "8"
   ],
   [
    "Movement Speed",
    "5"
   ],
   [
    "Power Usage",
    "10"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "400"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "4"
   ],
   [
    "Power Usage",
    "50"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "800"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Movement Speed",
    "2"
   ],
   [
    "Power Usage",
    "50"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 3
  },
  "stats": [
   [
    "Durability",
    "1"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Power Usage",
    "25"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "600"
   ],
   [
    "Visibility Range",
    "10"
   ]
  ],
  "techs": [
   "t_robots_virus_bug_attacks"
  ],
  "tile_size": [
   3,
   3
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
  "socket_list": [
   "Large",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Large": 1
  },
  "stats": [
   [
    "Durability",
    "1400"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "4"
   ],
   [
    "Power Usage",
    "50"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Small",
   "Internal"
  ],
  "sockets": {
   "Internal": 1,
   "Small": 1
  },
  "stats": [
   [
    "Durability",
    "150"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "5"
   ],
   [
    "Power Usage",
    "50"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "stats": [
   [
    "Durability",
    "1"
   ],
   [
    "Movement Speed Increase",
    "200%"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "200"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "3"
   ],
   [
    "Slot Type",
    "bughole"
   ]
  ],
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
  "socket_list": [
   "Medium",
   "Internal",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 4,
   "Medium": 1
  },
  "stats": [
   [
    "Durability",
    "600"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "5"
   ],
   [
    "Power Usage",
    "10"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "5"
   ],
   [
    "Visibility Range",
    "5"
   ],
   [
    "Drone Range",
    "6"
   ],
   [
    "Movement Speed",
    "3"
   ],
   [
    "Power Usage",
    "5"
   ],
   [
    "Slot Type",
    "drone"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "200"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "3"
   ],
   [
    "Component Efficiency",
    "150%"
   ],
   [
    "Power Usage",
    "50"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "4000"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Power Usage",
    "250"
   ]
  ],
  "techs": [
   "t_alien_energetics3",
   "t_alien_faction_npc"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "250"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "2"
   ],
   [
    "Slot Type",
    "bughole"
   ]
  ],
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
  "socket_list": [
   "Small",
   "Internal",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 4,
   "Small": 1
  },
  "stats": [
   [
    "Durability",
    "1800"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "6"
   ],
   [
    "Component Efficiency",
    "400%"
   ],
   [
    "Power Usage",
    "10"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Small",
   "Internal",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 4,
   "Small": 1
  },
  "stats": [
   [
    "Durability",
    "1800"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "10"
   ],
   [
    "Component Efficiency",
    "300%"
   ],
   [
    "Power Usage",
    "10"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "500"
   ],
   [
    "Visibility Range",
    "40"
   ],
   [
    "Power Usage",
    "50"
   ]
  ],
  "techs": [
   "t_human_comm2",
   "t_human_faction_npc"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "700"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
  "techs": [
   "t_alien_faction_npc",
   "t_alien_feeder",
   "t_alien_tech_basic"
  ],
  "tile_size": [
   2,
   2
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
  "stats": [
   [
    "Durability",
    "50"
   ],
   [
    "Visibility Range",
    "25"
   ],
   [
    "Drone Range",
    "20"
   ],
   [
    "Movement Speed",
    "10"
   ],
   [
    "Slot Type",
    "drone"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "700"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
  "techs": [
   "t_alien_command2",
   "t_alien_faction_npc"
  ],
  "tile_size": [
   3,
   3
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "2000"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Movement Speed",
    "5"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Medium",
   "Internal"
  ],
  "sockets": {
   "Internal": 1,
   "Medium": 1
  },
  "stats": [
   [
    "Durability",
    "1600"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Movement Speed",
    "4"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "2000"
   ],
   [
    "Visibility Range",
    "30"
   ]
  ],
  "techs": [
   "t_particle_forge"
  ],
  "tile_size": [
   3,
   3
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
  "stats": [
   [
    "Durability",
    "1"
   ],
   [
    "Movement Speed Increase",
    "150%"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "800"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
  "techs": [
   "t_alien_faction_npc",
   "t_alien_feeder"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "500"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
  "techs": [
   "t_human_defense3",
   "t_human_faction_npc"
  ],
  "tile_size": [
   3,
   3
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
  "stats": [
   [
    "Durability",
    "1"
   ],
   [
    "Movement Speed Increase",
    "175%"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "500"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "1400"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "3"
   ],
   [
    "Slot Type",
    "bughole"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 4
  },
  "stats": [
   [
    "Durability",
    "3000"
   ],
   [
    "Visibility Range",
    "30"
   ]
  ],
  "techs": [
   "t_research1"
  ],
  "tile_size": [
   3,
   3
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
  "stats": [
   [
    "Durability",
    "1"
   ],
   [
    "Movement Speed Increase",
    "175%"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "500"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Power Usage",
    "50"
   ]
  ],
  "techs": [
   "t_human_faction_npc",
   "t_human_industry1"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "800"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
  "techs": [
   "t_alien_faction_npc",
   "t_alien_production2"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Large",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Large": 1
  },
  "stats": [
   [
    "Durability",
    "700"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "2"
   ],
   [
    "Power Usage",
    "15"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 4
  },
  "stats": [
   [
    "Durability",
    "500"
   ],
   [
    "Visibility Range",
    "10"
   ],
   [
    "Movement Speed",
    "5"
   ],
   [
    "Power Usage",
    "75"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "stats": [
   [
    "Durability",
    "5"
   ],
   [
    "Visibility Range",
    "5"
   ],
   [
    "Movement Speed",
    "3"
   ],
   [
    "Power Usage",
    "10"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Small",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Small": 1
  },
  "stats": [
   [
    "Durability",
    "100"
   ],
   [
    "Slot Type",
    "satellite"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "300"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "2"
   ],
   [
    "Slot Type",
    "bughole"
   ]
  ]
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "500"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Power Usage",
    "50"
   ]
  ],
  "techs": [
   "t_human_comm1",
   "t_human_faction_npc",
   "t_human_tech_basic"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Small",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 3,
   "Small": 1
  },
  "stats": [
   [
    "Durability",
    "250"
   ],
   [
    "Visibility Range",
    "10"
   ],
   [
    "Movement Speed",
    "4"
   ],
   [
    "Power Usage",
    "10"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "6000"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "7"
   ],
   [
    "Slot Type",
    "bughole"
   ]
  ]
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "300"
   ],
   [
    "Visibility Range",
    "30"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "3000"
   ],
   [
    "Visibility Range",
    "25"
   ],
   [
    "Movement Speed",
    "2"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "350"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "2"
   ],
   [
    "Slot Type",
    "bughole"
   ]
  ]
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "80"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "8"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "120"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "4"
   ],
   [
    "Power Usage",
    "10"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Small",
   "Internal"
  ],
  "sockets": {
   "Internal": 1,
   "Small": 1
  },
  "stats": [
   [
    "Durability",
    "1000"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Movement Speed",
    "5"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Small",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Small": 1
  },
  "stats": [
   [
    "Durability",
    "50"
   ],
   [
    "Slot Type",
    "satellite"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "800"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
  "techs": [
   "t_alien_faction_npc",
   "t_alien_producer"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "800"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Power Usage",
    "50"
   ]
  ],
  "techs": [
   "t_human_comm3",
   "t_human_faction_npc"
  ],
  "tile_size": [
   3,
   3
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "100"
   ],
   [
    "Visibility Range",
    "10"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "400"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "100"
   ],
   [
    "Visibility Range",
    "10"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "700"
   ],
   [
    "Visibility Range",
    "10"
   ]
  ],
  "techs": [
   "t_alien_faction_npc",
   "t_alien_production2"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Large",
   "Internal",
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 4,
   "Large": 1
  },
  "stats": [
   [
    "Durability",
    "1000"
   ],
   [
    "Visibility Range",
    "15"
   ]
  ],
  "techs": [
   "t_alien_command2",
   "t_alien_faction_npc"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Medium",
   "Internal"
  ],
  "sockets": {
   "Internal": 1,
   "Medium": 1
  },
  "stats": [
   [
    "Durability",
    "700"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "4"
   ],
   [
    "Power Usage",
    "75"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "700"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Power Usage",
    "100"
   ]
  ],
  "techs": [
   "t_alien_faction_npc",
   "t_alien_production3"
  ],
  "tile_size": [
   2,
   2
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "5"
   ],
   [
    "Visibility Range",
    "5"
   ],
   [
    "Drone Range",
    "20"
   ],
   [
    "Movement Speed",
    "6"
   ],
   [
    "Power Usage",
    "5"
   ],
   [
    "Slot Type",
    "drone"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 3
  },
  "stats": [
   [
    "Durability",
    "100"
   ],
   [
    "Visibility Range",
    "10"
   ],
   [
    "Movement Speed",
    "6"
   ],
   [
    "Power Usage",
    "15"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "14"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "3"
   ],
   [
    "Slot Type",
    "bughole"
   ]
  ]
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "80"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "4"
   ],
   [
    "Slot Type",
    "bughole"
   ]
  ]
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
  "socket_list": [
   "Small",
   "Small",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Small": 2
  },
  "stats": [
   [
    "Durability",
    "250"
   ],
   [
    "Visibility Range",
    "10"
   ],
   [
    "Movement Speed",
    "3"
   ],
   [
    "Power Usage",
    "15"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "800"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Power Usage",
    "50"
   ]
  ],
  "techs": [
   "t_human_defense2",
   "t_human_faction_npc"
  ],
  "tile_size": [
   2,
   2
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
  "stats": [
   [
    "Durability",
    "1000"
   ]
  ],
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
  "stats": [
   [
    "Durability",
    "150"
   ]
  ],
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
  "socket_list": [
   "Internal"
  ],
  "sockets": {
   "Internal": 1
  },
  "stats": [
   [
    "Durability",
    "600"
   ],
   [
    "Visibility Range",
    "20"
   ],
   [
    "Power Usage",
    "25"
   ]
  ],
  "techs": [
   "t_human_faction_npc",
   "t_human_industry1"
  ],
  "tile_size": [
   4,
   2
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
  "socket_list": [
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2
  },
  "stats": [
   [
    "Durability",
    "100"
   ],
   [
    "Visibility Range",
    "15"
   ],
   [
    "Movement Speed",
    "3"
   ],
   [
    "Slot Type",
    "bughole"
   ]
  ]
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
  "stats": [
   [
    "Durability",
    "1"
   ],
   [
    "Movement Speed Increase",
    "175%"
   ]
  ],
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
  "socket_list": [
   "Small",
   "Internal",
   "Internal"
  ],
  "sockets": {
   "Internal": 2,
   "Small": 1
  },
  "stats": [
   [
    "Durability",
    "150"
   ],
   [
    "Visibility Range",
    "10"
   ],
   [
    "Movement Speed",
    "2"
   ],
   [
    "Power Usage",
    "10"
   ],
   [
    "Slot Type",
    "garage"
   ]
  ],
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
  "stats": [
   [
    "Durability",
    "1"
   ],
   [
    "Movement Speed Increase",
    "175%"
   ]
  ],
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
window.DESYNCED_BEHAVIOR = {
 "examples": [
  {
   "code": "4q4BuxXU1q0bOE1gst7317Rs6a19o0Fp3JlARZ01h86O0Lemh932nFI30OauG527KX4P0JfUR91OufcQ2OyRPo0O29FL1ViOoc0v6PuV0aQWBn1GoAks47kma12voq022E7Eiv1VR5pp0T2STS0W0rfe1cYUVm1esNZE3jzsHK0q0e5A34qoFL3XU7UL2gt9Db03Seom0yD3ho0P8",
   "name": "Formation Move"
  },
  {
   "code": "Gm2f0t1E0teHaL14n6QO0Iz6K528GAop0JK7dr2wotLr015AO04HO4272STEh21Rc7m82FTO7s2iEB7K4WPHg62cPhbQ3LEbYG4FMADW0rWgzz3ezawP1xABoO1C2Gpx03UhIf260z3v3oaiFI24nZxq1xFuXE3kEveq3Gon943gGuKa26DCEM0Gh3Ty0qi8o21v4cBm4dRqLK2jvy2Q1V9rgr0bQNTR1vK0va3L91XR4KxRrG2aNx6R21S68B4Idf3e4CYa3J1Tz9YT3CUiDY0uLUwS2pvF7C4QLKfH0qMDDh1mOYIF0wRwQk3G1LV22tmBki0VJhEq02xE2S3NoV4x14Jqbd0gjtze0Lcqcr4BPeEe2LecRu1BueK337zFx01qYIXN2oolbR3CNL1E4bOU8f18mp1A3gNbOj3B3DVs1r0SkN2lz1UP0dwxIA35UoWo3ii7bO1EFc9j4af0g81I43m54WHkjQ4UsQ5c0qhHTb3TBjqL3kV0221cJyer2Iykbc4SfZ7v4L2OkY3T6hPL3eG",
   "name": "Loop Recipe Ingredients"
  },
  {
   "code": "1Ap1WlAKG1Bt11d10wAWS0k8fYa16SjMN0rRaTA0N5BT02deJor4KBTKK3HOc0s3zLeqp01kpYg04TzJh0cljlk1m5M2C4dOJt24eSqjl2oYltc1zNgS52HmQwE4c3Bvj1bBYxq2nSm8c3ZOWZz3Qdq7m4Ginq92VRw7J3wigiC0Bgwsr1Kdua727BqGz35nLnl2qPgG41qrjeB3Vb2uq0Rv3ct0QAjyo3odmnw2th14r2BQiTv32oDtB2lkDeH0iYxdM1keo8X0NsWaB3J2MwE2uKk4D0qvs5T0P6im41cRrGf4I9jEU0tDtTc0gyasz38l9dn1xgzDQ2xK6oI1KOIne0LgZGN2gWMCq0oq0742cuhuj0I38Wi0e4mKn0qOEBb0fSdim2635Te0NarA30BnxDh2hHL7K1j3mty2AwYeX1EprUv2GMfbE31pOqR3Fa64Z0aAJBV1Wk5FO0hA0kZ2431dW1Cyv8y01sDM12V37kC0gjLXj3IXGsE2vNGJU1IW2Vx1D3SxF0NzcoY38jvmm11Qr2J0n7kEE3OyYK830FgRk0otQXj2QeILL2ErjWw3Klcje4W74OO2it86R2C8rmF4G0nGV1bWIqa2mK24Q2aGND519ucWO1vb0nW12sozs4dryFS4LRLlO13kdZI0YaP812109mA28YTrO4VUfEj3ei5mx1GG9no1nyIhF0NlZfp2PcvHH2hOPm94WsCh11QIpx53vrBQh2fh7uw1ozz7a1OPTGG1aJpGm4aCm381DQvO30yzgvJ40qIeU1YsLsN1GqgpZ3zSMWF4ON6dj4BgXMM18KAwQ2kDfeB2oqmpv2cF6a54YSWJo1PeYsV3wNkl10dVELK2XUTdm2m5dzB2lbiEV3iIziG28WBNW3THxB024x1fi3EJGG91HUn2i1l7YiI4DWTud4C0nYK1IDPAE4dPiy72HTnMl2uJWlv27jXT208U2BO1KfPLb2sHNPO0JYJSr1POPeC2D9L5e38itd41exQ6537s5b21jzBjg3SeZsg0l0QdM4WY50d2K0JvE1vIsXm24N80j0zklj12CpJnm1vA7yN4RXxOA2AKHlA0q9UPP4Ewu8M2kTScB01h7cz1jfjmUP",
   "name": "Flow Control Example"
  },
  {
   "code": "DZ2cstXk0tMxVV1f7l4i2Osqob41nUqF1du7cB282T7o34fOPr2eBNFj4evI4i1Rys9h1Xej5s0aXeP407sXzf0P8oCU3SHwkp0BFJnD4OFQi11jx9p1082CRS1TBnfv4Bzkqv1fzYQe26BNew3hPaPc2KuqPs3gg1qS3OtpDk3QptfP40BHM71QBoPm1wP1ez0lpYak2fZTW73s5xYQ1DFk6R0E3Cx61thHJP09GDn717IjUP4Noetb4WYxhN4etON52Q3C5u2fhmtB3tmg8e14qeaI3pMqII11n7QY1MZiwc4SPrYW0TiTgc2vJZjV0ZkG8I3EGH0N1aPL1i1xhflJ4JNrcs1BLZW22uKx4A0iuVwC0tB1R81WwvtG2Ajv6a0819L42Pjovb0e7OwO1nA4gO1gc4aa3T0V5G1gnHyoC9vN",
   "name": "Memory Sample"
  },
  {
   "code": "Ge2dqI6i0tMgkb39iDjg35Axuq0bAim804Te530tjJNw1P3ThU1MQJkI1PfW3w3oTKIs0Uwxa50Iklas2fDTX83EZmCV4J6bBZ2uRAp34MvXOF02MEGj3DR0ZP3OVepE0cHfMV3E07fq0lVUTz3ctXIi45xyIw45AA2Q0gbd1H2VErlZ26UwF62fuvbt48laA00W1fZ22pDC1p20RcNp40Jkjk3ttB4Q0408C03AtpYi1oi83w1Df5BE0fchjr3vyATO3xAbLr3dgzQ74ThJow03rHJS0Sso253fY69s15Ll1N4VBxUw1jisBl3ih2ap40DDZP0qR7WT1pXLCY1H4XI84VN5zg2RjQI01qs3Zp1XnpTi0cVmMx1WFPKA3BTqpj0WJNS34HUKsY13QtLE0OiyxG2no4Cw43yaHa3g9QMM0x1Irm0I8oLw0472Is2kdgIR3qoi7q2HLW9O2T3cp03AMj4g0Ezfz61Kc0mT3digqu1GmwPO1mCNsb2vIkEg0xh5Wv4Kv4cy1iAb",
   "name": "Event Sample"
  },
  {
   "code": "8j1Rvz7A0te2vr2OCJiy1K2d1u30w2vE0aiJEy1AlgQ51V57WA17jXMM1TTNfk098xbI36BqZv0Q07NQ0InRub3STKe34JdSnP2ENJMk0ESIMV2dzdEB3fnncb1ChwfB309V3k1rWOwu4DfvsW1c6vS70U2gAg2Z1ICh2LawWD0yeBCm05SgJa3V9RQf0cYafL4LqnPu1fR93y3HpsBq0xEtBO0dtHdz2fYBhv2CJKCn0USAmv4fA0Cz2UnQY20o7PbG1zADDZ3XrOSn0p8ISN4QINH82tw1qe09GK370LzmPe2cgm1G0mf6Zu2IiSyD2gvKKp0tuqzT0QE2CB",
   "name": "Retreat if damaged"
  },
  {
   "code": "9r1RyBVQ1BX12p0Snd0y2UVSS43N7NS606XOcR1Xt8i50GAQNi4NWPSI2wrgCO2O6TlU1T9awK2x6H8m2OZuiq0JmnqN2r5O1W2UfrqD46ST3H1MmDqI33kT451cHzXF39OvGV2NnmT91woqCU2b2sGp4Aarj72rbArO0FpMjZ3vfhPx2J61As3ZVipD2iGsPa2aQCvC3a0crs1RosUd0fzS7C0DetIc0VNqZK33DDGl0HitZs3LaiIw0r7bsg0efMat2Ymcll00tpFS1COqfr2zfc2p4bX5Y10aJWUJ1MBW7z1KZate0oxbb81xhfD63nsv5o2JzG2j30PaB31US6fh3T4sLw0vvfuT0hYUak3wAHix0FXbS23b18UWR",
   "name": "Retreat if enemy detected"
  },
  {
   "code": "Ej2dugtE0tMgkp1WN0nA1cadAj1CFK7k09MozK1MjKE42skujQ3FCayh2vZBiN3oEP1d0BwQK70uz1ZR1C4OFV27A5Lj3cVvqU2IuTLe0ZTGta11ifWP0to3IV40WFeP3zRC7Q2ewSU10jXRzo37brlL34peNA2sujw130hCie3DcqWW2WbKqo2KHAgh3bddgH3FYdkq4OCzNX2droBN2P270T30fgm21m3HoC4XzUg72LFwsj1YODHu0Bjx0b1YLGlV2VV0Xe2YYoEr4BvWwf0D0MmU3oNjKJ4EQlrq0kH5fm0U76Sj3vPXSI3FzOAp0nMMHo3nF9ca1rotrg2SmmQM4ciRCD4RKWov3GWRIZ0uFyVz3kJsgZ2A1uKC3ruj7c2XY5Ay2BVsNW2oWr160dIzu42EOvSX416KGT1m0YXj1T68Vc1idyMg0cdSAc3pMP6a0iZMO91n558D37HrER0EMewd4fpyW12oPSEjB",
   "name": "Transfer when full"
  },
  {
   "code": "9e2ck5yi1BosxF2xly4m0HKMPx15ubcO2N4Rw04WCu8k43qead3Q8o1l1lUFt03dmpEi1hNdeS449YTg1bELmI46KV1w2BFrSR3LfEzG3yuMkL3fQCBG1tm7vc3Fzm6z1wHLr20HE07X2WtQKA3ZEYuV33YWmb4dJZmk1B5ddH410fnt0JSo6R1ohpyl2zq0de2Gsmfd03YnLH1xoIbp1QAGyt2bBsXc1Lkrwv4e9iFc4S4zZw496EzN3TbeyG0wcTmp3DOQW40gOzfT1cTRf92Tf0ah3vgbfc2UgGns1bzvU83mLt2h38wdFy0JbfU90iV2dS4USWhn0l9A",
   "name": "Do Next Research"
  },
  {
   "code": "2At1aPkcq1Bt2vV1zK3Ke05rZbv1Hld9F2JrPfg0nIHio2U3v0P2hWlMg27xu6n1PLhgJ4duh2w3RlZm440kDBQ0mUiNq1LtHJ02COOfS0I8qbG3hEzyS2qVpXD2S71nA2qteS94EF8g310xD371nbwGZ1wNxK02OXTVB3nHlxB1HeI5P2M3NkZ3tix4D1Pjirw1vPfLz0xT2cL2nOLNN4NZUel0AyAWh3skuFS0DHFxU0Jx2q9320cOY0L5LEb2tiRVd2W0e8N3ESInb2E0HXd2M8Rad2sxHz91q4pi30QQxws2aPzjq2EJnEj42JfDS2lpTeA0VRye13kjxGX3srPVO2AiTTu43C2YT3yNw860gkqIe452J931WrbLi3rfou801fdoM3oGE6y1iFMqu11m8Y13v0fZx2MUPMc1tWual4PkDhA2iKMQ40nemux0rdZVZ23Z5551rTNhl3uJd4v1o0zfZ1hhbBm3okbKA2sfIq342bOH80Lw4my0BuBj639gnA31Ep8kL0RYnrS19a8qj1NmJMR3xW4sY3TQArx0w68rY1wgWs31q2P9X3uRag00K460g4KxXJU3ljaaM2b8fJp0IZYpY3t18220cCnWY4CO38X0KHgC323oaJa1QtQNW09TEGZ2jDTfY00f16q0jwOvu0xazCr1hnKSS2rL77S3CVjub4ae5NO2dgkry1P1lCI1ne7SF00elJ70zt35A44JIdc1PEBuF1XukCn3k37vG3Y6Du146uPaH0aus0h0NSPeL4Wm8r00XjmgX3ThkKi3VGU0D49AQ703AAWjl0QsRN33LJyCE3geTuC28n5iB4OkqQc4CwGrX3z1gRS3ZwoSX4G12l63omblc0hV7xP0EGQuB2OZ7eq00CFnf24vVQe1V8ksh0h0C1s1lOGbZ1Iv1dE3l3P3t32Q93P35YwS61ig7uF2AN2VE17so6q1rgg4Y2968qi42yFLf2njqRs0xTgjb2CvRyE3BoDoS30tAzl486pzU4Qfw9h1HYS9u43rzrX0Jb0Lc1dLAUR4NYkIC0mmTol0XmXus3aXSsI2AtxU222tBVT12Rpm71FiMrJ3fFOFZ0h0M0X3oo4pQ4P6n9M2oHAuG3AkMIy11X8ue1BMbvk3eY5N13uH6xn3f16nf2DDus10N32OZ156PdX0nmAp83UXJCp3YoVco0LHp9c4ZS0GL4Fruxx0hhbTD3U6Nao2qqyhR2N15TF3md4Am1UBHBl3owp411TnqeR2jYVvk3p5vVF4IA90C20zU5v3j50Pt1cUldK1tdBNQ2vngdW05M9g723B7qR3QGfP10aqttG4If15d16JSoE0KRnrm16mxpG",
   "name": "miner status updater"
  }
 ],
 "instructions": [
  {
   "altnames": [],
   "args": [
    {
     "desc": "Target location, or at currently location if not specified",
     "extra": true,
     "kind": "in",
     "name": "Coordinate",
     "type": "coord"
    },
    {
     "desc": "Building Rotation (0 to 3) (default 0)",
     "extra": true,
     "kind": "in",
     "name": "Rotation",
     "type": "posnum"
    },
    {
     "desc": "Id to register with",
     "kind": "in",
     "name": "Id",
     "type": null
    },
    {
     "desc": "Where to continue if the unit started working",
     "kind": "exec",
     "name": "If Working",
     "type": null
    },
    {
     "desc": "Where to continue if construction fails",
     "kind": "exec",
     "name": "Construction Failed",
     "type": null
    }
   ],
   "category": "AutoBase",
   "desc": "Places a building to be registered",
   "exec_arg": null,
   "explain": "Constructs a structure or unit defined in a register at a given location or the current location if not specified.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "build_registered",
   "name": "Build Registered",
   "node_ui": true,
   "sample": null,
   "var_args": true
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Range of operation",
     "kind": "in",
     "name": "Range",
     "type": "posnum"
    }
   ],
   "category": "AutoBase",
   "desc": "Collect information for running the auto base controller",
   "exec_arg": null,
   "explain": "Scans the surrounding area or unit to gather intelligence.",
   "icon": null,
   "id": "gather_information",
   "name": "Gather Information",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Id to get register of",
     "kind": "in",
     "name": "Id",
     "type": null
    },
    {
     "desc": "Value of registered Unit",
     "kind": "out",
     "name": "Value",
     "type": null
    }
   ],
   "category": "AutoBase",
   "desc": "Get number of registered buildings",
   "exec_arg": null,
   "explain": "Retrieves the most recently registered value.",
   "icon": null,
   "id": "get_registered",
   "name": "Get Registered",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Type and count of carriers to make",
     "kind": "in",
     "name": "Carriers",
     "type": "frame_num"
    },
    {
     "desc": "Where to continue if the unit started working",
     "kind": "exec",
     "name": "If Working",
     "type": null
    }
   ],
   "category": "AutoBase",
   "desc": "Construct carrier bots for delivering orders or to use for other tasks",
   "exec_arg": null,
   "explain": "Creates carrier bots for transporting goods.",
   "icon": null,
   "id": "make_carrier",
   "name": "Make Carriers",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Resource type and number of miners to maintain",
     "kind": "in",
     "name": "Resource/Count",
     "type": "item_num"
    },
    {
     "desc": "Unit to create if none are free",
     "kind": "in",
     "name": "Frame",
     "type": "frame"
    },
    {
     "desc": "Where to continue if the unit started working",
     "kind": "exec",
     "name": "If Working",
     "type": null
    }
   ],
   "category": "AutoBase",
   "desc": "Construct and equip miner components on available carrier bots",
   "exec_arg": null,
   "explain": "Creates miner bots capable of extracting resources.",
   "icon": null,
   "id": "make_miner",
   "name": "Make Miners",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Item type and number of producers to maintain",
     "kind": "in",
     "name": "Item/Count",
     "type": "item_num"
    },
    {
     "desc": "Production component",
     "kind": "in",
     "name": "Component",
     "type": "comp"
    },
    {
     "desc": "Building type to use as producer",
     "kind": "in",
     "name": "Building",
     "type": "frame"
    },
    {
     "desc": "Location offset from self",
     "kind": "in",
     "name": "Location",
     "type": "coord"
    },
    {
     "desc": "Where to continue if the unit started working",
     "kind": "exec",
     "name": "If Working",
     "type": null
    }
   ],
   "category": "AutoBase",
   "desc": "Build and maintain dedicated production buildings",
   "exec_arg": null,
   "explain": "Converts the unit into a production facility for crafting items.",
   "icon": null,
   "id": "make_producer",
   "name": "Make Producer",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Number of turret bots to maintain",
     "kind": "in",
     "name": "Number",
     "type": null
    },
    {
     "desc": "Where to continue if the unit started working",
     "kind": "exec",
     "name": "If Working",
     "type": null
    }
   ],
   "category": "AutoBase",
   "desc": "Construct and equip turret components on available carrier bots",
   "exec_arg": null,
   "explain": "Creates turret bots for defense or attack purposes.",
   "icon": null,
   "id": "make_turret_bots",
   "name": "Make Turret Bots",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Id to register with",
     "kind": "in",
     "name": "Id",
     "type": null
    },
    {
     "desc": "Where to continue if the unit started working",
     "kind": "exec",
     "name": "If Working",
     "type": null
    }
   ],
   "category": "AutoBase",
   "desc": "Sets a production component to produce a blueprint",
   "exec_arg": null,
   "explain": "AutoBase-only instruction that starts production of a unit blueprint and registers it under the requested id.\n\nIf the AutoBase already has enough registered units for the requested id and amount, it does nothing. If an idle matching production component is available, it assigns the blueprint and continues through <hl>If Working</> while waiting for production to progress.\n\n<hl>Node Settings</>\nThe production selector controls which unit blueprint is produced and adds any ingredient/blueprint pins needed by that selection.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "produce_registered",
   "name": "Produce Registered Unit",
   "node_ui": true,
   "sample": null,
   "var_args": true
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Where to continue if the unit started working",
     "kind": "exec",
     "name": "If Working",
     "type": null
    }
   ],
   "category": "AutoBase",
   "desc": "Produce materials needed in construction sites",
   "exec_arg": null,
   "explain": "Assigns the unit to serve at a nearby construction site.",
   "icon": null,
   "id": "serve_construction",
   "name": "Serve Construction",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Notification Value",
     "kind": "in",
     "name": "Print Value",
     "type": null
    }
   ],
   "category": "Communication",
   "desc": "Debug print to log console",
   "exec_arg": null,
   "explain": "Outputs a debug message for developers during behavior execution.",
   "icon": "icons/skin__Icons__Special__Commands__Notify.png",
   "id": "debug_print",
   "name": "Debug Print",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "The unit to get component register from (if not self)",
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    },
    {
     "desc": "Component and register number to get remotely",
     "kind": "in",
     "name": "From",
     "type": "comp_num"
    },
    {
     "desc": "Value of Register",
     "kind": "out",
     "name": "Value",
     "type": null
    },
    {
     "desc": "Component (and index if multiple are equipped)",
     "extra": true,
     "kind": "in",
     "name": "Component/Index",
     "type": "comp_num"
    },
    {
     "desc": "Failed to get register",
     "extra": true,
     "kind": "exec",
     "name": "Failed",
     "type": null
    }
   ],
   "category": "Communication",
   "desc": "Reads a value from a component register on an external unit",
   "exec_arg": null,
   "explain": "Remotely read an external unit's component register value. Diverts logic if instruction fails.\n\nThe source and target units <bl>must be adjacent</> unless running on an <img id=\"c_autobase\" style=\"hl\"/>.",
   "icon": "icons/skin__Icons__Special__Commands__Set Component Reg.png",
   "id": "get_reg_remotely",
   "name": "Get from Component Remotely",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "The unit to load the behavior on (if not self)",
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    },
    {
     "desc": "Component (and index if multiple are equipped)",
     "extra": true,
     "kind": "in",
     "name": "Component/Index",
     "type": "comp_num"
    },
    {
     "desc": "Failed",
     "kind": "exec",
     "name": "Failed",
     "type": null
    }
   ],
   "category": "Communication",
   "desc": "Load and run a behavior on an external unit",
   "exec_arg": null,
   "explain": "Remotely run a behavior on another unit. Will automatically install an <img id=\"c_integrated_behavior\" style=\"hl\"/> if needed.\n\nThe source and target units <bl>must be adjacent</> unless running on an <img id=\"c_autobase\" style=\"hl\"/>.",
   "icon": "icons/skin__Icons__Special__Commands__Set Component Reg.png",
   "id": "load_behavior",
   "name": "Load Behavior",
   "node_ui": true,
   "sample": null,
   "var_args": true
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "",
     "kind": "in",
     "name": "Notify Value",
     "type": null
    },
    {
     "desc": "",
     "extra": true,
     "kind": "in",
     "name": "Timeout",
     "type": "num"
    }
   ],
   "category": "Communication",
   "desc": "Triggers a faction notification",
   "exec_arg": null,
   "explain": "Shows an in-game notification with the specified register and some text.\n\n<img image=\"Main/textures/behaviors/notify_image.png\"/>\n\nIf the <hl>Notify Value</> has a target reference, then clicking on the notification will jump the camera to that unit.\n\nIf the text contains one or more tags like <hl>{My Tag}</> additional values can be embedded.",
   "icon": "icons/skin__Icons__Special__Commands__Notify.png",
   "id": "notify",
   "name": "Notify",
   "node_ui": true,
   "sample": "V02rugD00ZsUA21cKTA34kYhJ1rBwi41rBxFC07Fz2w28CU1P0as2O11rBwhY1rBxFC28EzzP22WKBc2Dq0xw00UuuY01S",
   "var_args": true
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Target unit",
     "kind": "in",
     "name": "Target",
     "type": "entity"
    }
   ],
   "category": "Communication",
   "desc": "Plays the Ping effect and notifies other players playing in the same faction",
   "exec_arg": null,
   "explain": "Sends a ping signal to a coordinate or unit and a notification to all players in the faction. Can only be seen by the current faction.",
   "icon": "icons/skin__Icons__Special__Commands__Notify.png",
   "id": "ping",
   "name": "Ping",
   "node_ui": false,
   "sample": "V02rugE1CW6YQ1rAMqo34kZAG1kNZqx1sI96h00UuuY0FuEN730UuGE1tR5zU00UuuY016",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Signal value",
     "kind": "out",
     "name": "Signal",
     "type": null
    }
   ],
   "category": "Communication",
   "desc": "Run event when the signal of the specified radio band changes its value",
   "exec_arg": null,
   "explain": "Starts this branch when the selected radio band receives a new value.\n\nThe band is selected in the node body, not through an input pin. When the event fires, <hl>Signal</> receives the new radio value.\n\nUse this for event-driven behaviors that should sleep until a radio signal changes instead of polling with <hl>Read Radio</>.\n\n<hl>Node Settings</>\nThe band chooses the radio channel to watch. If no band is selected, no event watcher is installed.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "event_radio",
   "name": "Radio Event",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "The band to check for",
     "kind": "in",
     "name": "Band",
     "type": null
    },
    {
     "desc": "Value of the radio signal",
     "kind": "out",
     "name": "Result",
     "type": null
    }
   ],
   "category": "Communication",
   "desc": "Reads the Radio signal on a specified band",
   "exec_arg": null,
   "explain": "Receives and processes a message from the radio system. This instruction does not require a radio receiving component to be equipped.",
   "icon": "icons/skin__Icons__Special__Commands__Scan.png",
   "id": "read_radio",
   "name": "Read Radio",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "The owned unit to check for",
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    },
    {
     "desc": "Value of units Signal register",
     "kind": "out",
     "name": "Result",
     "type": null
    }
   ],
   "category": "Communication",
   "desc": "Reads the Signal register of another unit",
   "exec_arg": null,
   "explain": "Reads the current value of the <hl>Signal</> register from a Unit. This instruction does not require a signal reading component to be equipped.",
   "icon": "icons/skin__Icons__Special__Commands__Scan.png",
   "id": "read_signal",
   "name": "Read Signal",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "The unit to set component register on (if not self)",
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    },
    {
     "desc": "Value to set remotely",
     "kind": "in",
     "name": "Value",
     "type": "any"
    },
    {
     "desc": "Component and register number to set",
     "kind": "in",
     "name": "To",
     "type": "comp_num"
    },
    {
     "desc": "Component (and index if multiple are equipped)",
     "extra": true,
     "kind": "in",
     "name": "Component/Index",
     "type": "comp_num"
    },
    {
     "desc": "Failed to set register",
     "extra": true,
     "kind": "exec",
     "name": "Failed",
     "type": null
    }
   ],
   "category": "Communication",
   "desc": "Writes a value into a component register on an external unit",
   "exec_arg": null,
   "explain": "Remotely set an external unit's component register to a value. Diverts logic if instruction fails.\n\nThe source and target units <bl>must be adjacent</> unless running on an <img id=\"c_autobase\" style=\"hl\"/>.",
   "icon": "icons/skin__Icons__Special__Commands__Set Component Reg.png",
   "id": "set_reg_remotely",
   "name": "Set to Component Remotely",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [
    "Eject",
    "Land",
    "Launch"
   ],
   "args": [
    {
     "desc": "Failed",
     "kind": "exec",
     "name": "Failed",
     "type": null
    }
   ],
   "category": "Components",
   "desc": "Activate",
   "exec_arg": null,
   "explain": "Runs the first component activation action available on the unit. If no component can activate, or the component reports a failure, execution continues through <hl>Failed</>.\n\nSupported components:\n\t<img id=\"c_satellite_launcher\" style=\"hl\"/>: Launch docked satellite\n\t<img id=\"c_satellite\" style=\"hl\"/>: Land a satellite stationary in orbit\n\t<img id=\"c_mothership_eject\" style=\"hl\"/>: Eject any stored materials to surface\n\t<img id=\"c_admin_shell\" style=\"hl\"/>: Activate the interface",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "activate",
   "name": "Activate",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "The unit to check for (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    },
    {
     "desc": "Component to equip",
     "kind": "in",
     "name": "Component",
     "type": "comp"
    },
    {
     "desc": "If the component is unable to be equipped",
     "kind": "exec",
     "name": "Cannot Equip",
     "type": null
    }
   ],
   "category": "Components",
   "desc": "Checks if a component can be equipped on a unit",
   "exec_arg": null,
   "explain": "Checks if a specific component can be equipped on the specified unit or frame type.\n\nIf a unit is able to equip a component it will check if there are available sockets.\nIf a unit type is passed it will check if the frame has any socket able to equip the component",
   "icon": "icons/skin__Icons__Common__56x56__Home.png",
   "id": "can_equip",
   "name": "Can Equip",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [],
   "category": "Components",
   "desc": "Clear all register links on this unit",
   "exec_arg": null,
   "explain": "Clear all register links on the unit holding the Behavior controller. Including links to and from components that contain registers.\n\nNote: This instruction cannot be used to perform the action on an external unit.",
   "icon": "icons/skin__Icons__Special__Commands__Set Register.png",
   "id": "clear_all_links",
   "name": "Clear All Links",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Component/Register Index to start clearing a link",
     "kind": "in",
     "name": "From",
     "type": "comp_num"
    },
    {
     "desc": "Index for when multiple components equipped of same type",
     "extra": true,
     "kind": "in",
     "name": "Component Index",
     "type": "posnum"
    },
    {
     "desc": "Component/Register Index to end clearing a link",
     "kind": "in",
     "name": "To",
     "type": "comp_num"
    },
    {
     "desc": "Index for when multiple components equipped of same type",
     "extra": true,
     "kind": "in",
     "name": "Component Index",
     "type": "posnum"
    }
   ],
   "category": "Components",
   "desc": "Clear register link",
   "exec_arg": null,
   "explain": "Clears a specific established link or connection\n\nSee <hl>Set Link</> for parameter details.",
   "icon": "icons/skin__Icons__Special__Commands__Set Register.png",
   "id": "clear_link",
   "name": "Clear Link",
   "node_ui": false,
   "sample": "V02rugD00ZrgW1kIyn229KtvP1mdoOq2yRWLc02Gtj720HOnj000gcg29Kh6o04YPFt1r9kT41z2xSD2yPbs9018W0VU",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Location to deploy",
     "kind": "in",
     "name": "Location",
     "type": "coord"
    }
   ],
   "category": "Components",
   "desc": "Deploys the unit itself or a unit held in a Deployer component at specified or current location",
   "exec_arg": null,
   "explain": "",
   "icon": "icons/skin__Icons__Special__Commands__Move To.png",
   "id": "deploy",
   "name": "Deploy",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Invalid unit, component doesn't exist or no space",
     "kind": "exec",
     "name": "Failed",
     "type": null
    },
    {
     "desc": "Component to equip",
     "kind": "in",
     "name": "Component",
     "type": "comp"
    },
    {
     "desc": "Specific inventory slot with the component to equip",
     "extra": true,
     "kind": "in",
     "name": "Slot Index",
     "type": "posnum"
    },
    {
     "desc": "Specific component socket to equip on or swap with",
     "extra": true,
     "kind": "in",
     "name": "Socket Index",
     "type": "posnum"
    },
    {
     "desc": "The unit to equip component on (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Components",
   "desc": "Equips a component if it exists",
   "exec_arg": null,
   "explain": "Equips a component from the inventory into a matching socket.\n\nThe input for <hl>Socket Index</> can also be given as a component identifier (and index if multiple are equipped) to swap with an equipped component.",
   "icon": "icons/skin__Icons__Common__56x56__Home.png",
   "id": "equip_component",
   "name": "Equip Component",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Component to search for",
     "kind": "in",
     "name": "Component ID",
     "type": "comp_num"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Value",
     "type": null
    },
    {
     "desc": "The unit to check (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Components",
   "desc": "Returns how many of a component are equipped",
   "exec_arg": null,
   "explain": "Returns how many of a specific component are equipped on a unit.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "get_equipped_num",
   "name": "Get Equipped Num",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Component and register number to get",
     "kind": "in",
     "name": "From",
     "type": "comp_num"
    },
    {
     "desc": "Value of Register",
     "kind": "out",
     "name": "Value",
     "type": null
    },
    {
     "desc": "Component (and index if multiple are equipped)",
     "extra": true,
     "kind": "in",
     "name": "Component/Index",
     "type": "comp_num"
    }
   ],
   "category": "Components",
   "desc": "Reads a value from a component register",
   "exec_arg": null,
   "explain": "Reads a value from a register of a specific component and register offset.\n\n<hl>Component Index</> can be used to specify the component if multiple are equipped.",
   "icon": "icons/skin__Icons__Special__Commands__Set Component Reg.png",
   "id": "get_comp_reg",
   "name": "Get from Component",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "If the requested component is NOT currently working",
     "kind": "exec",
     "name": "Is Not Working",
     "type": null
    },
    {
     "desc": "Specific component to check or empty to check all components",
     "kind": "in",
     "name": "Component",
     "type": "comp"
    },
    {
     "desc": "Component (and index if multiple are equipped)",
     "extra": true,
     "kind": "in",
     "name": "Component/Index",
     "type": "comp_num"
    },
    {
     "desc": "Returns the currently working component",
     "extra": true,
     "kind": "out",
     "name": "Value",
     "type": null
    }
   ],
   "category": "Components",
   "desc": "Checks whether a particular component is currently working",
   "exec_arg": null,
   "explain": "Checks if a component is currently functioning and returns the component if so.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "is_working",
   "name": "Is Working",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Resource to Mine",
     "kind": "in",
     "name": "Resource",
     "type": "resource_num"
    },
    {
     "desc": "Execution path if mining was unable to be performed",
     "kind": "exec",
     "name": "Cannot Mine",
     "type": null
    },
    {
     "desc": "Execution path if can't fit resource into inventory",
     "kind": "exec",
     "name": "Full",
     "type": null
    }
   ],
   "category": "Components",
   "desc": "Mine a single resource deposit",
   "exec_arg": null,
   "explain": "Starts mining nearby resource deposits and divert logic depending on whether the unit cannot mine or inventory is full.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "mine",
   "name": "Mine",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "First filter",
     "kind": "in",
     "name": "Filter 1",
     "type": "radar"
    },
    {
     "desc": "Second filter",
     "kind": "in",
     "name": "Filter 2",
     "type": "radar"
    },
    {
     "desc": "Third filter",
     "kind": "in",
     "name": "Filter 3",
     "type": "radar"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Result",
     "type": null
    },
    {
     "desc": "Execution path if no results are found",
     "kind": "exec",
     "name": "No Result",
     "type": null
    }
   ],
   "category": "Components",
   "desc": "Scan for the closest unit that matches the filters",
   "exec_arg": null,
   "explain": "Scans the nearby environment for objects or entities of interest. This instruction does not require a radar component to be equipped. If no radar is equipped, visibility range is used.",
   "icon": "icons/skin__Icons__Special__Commands__Scan.png",
   "id": "scan",
   "name": "Radar",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Component and register number to start a new link",
     "kind": "in",
     "name": "From",
     "type": "comp_num"
    },
    {
     "desc": "Component (and index if multiple are equipped)",
     "extra": true,
     "kind": "in",
     "name": "Component/Index",
     "type": "comp_num"
    },
    {
     "desc": "Component and register number to end a new link",
     "kind": "in",
     "name": "To",
     "type": "comp_num"
    },
    {
     "desc": "Component (and index if multiple are equipped)",
     "extra": true,
     "kind": "in",
     "name": "Component/Index",
     "type": "comp_num"
    }
   ],
   "category": "Components",
   "desc": "Set register link",
   "exec_arg": null,
   "explain": "Creates a link between two registers.\n\n<hl>From</> specifies the component and register number on that register to start the link\n<hl>To</> specifies the component and register number of the register to end the link\n\n- If no number is specified it will get the first register.\n- Extra variables for <hl>Component Index</> allow specifying registers if multiple of the same component are equipped.\n- If no component is specified then it will use the base registers of the unit.\n\nExample:\n- Link the result register of the Scout Radar to the frames <bl>Visual</> Register\n- Link the Missing Ingredient register of the second equipped fabricator to the units <bl>Signal</> Register.",
   "icon": "icons/skin__Icons__Special__Commands__Set Register.png",
   "id": "set_link",
   "name": "Set Link",
   "node_ui": false,
   "sample": "4d3bEIye2fVSng3WqwOU0xokOC25vA8t2JZIgm1UWD613pjgUE0zP4hW36Q9Ly0EoTor3jiXVs1Wqoo80vHdhz4C75Bj3KrEF548U0Xb3es3Dl1mCf1Z000qQ41OU5jHe",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [],
   "category": "Components",
   "desc": "Set the signpost to specific text",
   "exec_arg": null,
   "explain": "Sets a visible marker or label at a location for guidance.\n\nIf the text contains one or more tags like <hl>{My Tag}</> additional values can be embedded.",
   "icon": "icons/skin__Icons__Special__Commands__Notify.png",
   "id": "set_signpost",
   "name": "Set Signpost",
   "node_ui": true,
   "sample": null,
   "var_args": true
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Value to set",
     "kind": "in",
     "name": "Value",
     "type": "any"
    },
    {
     "desc": "Component and register number to set",
     "kind": "in",
     "name": "To",
     "type": "comp_num"
    },
    {
     "desc": "Component (and index if multiple are equipped)",
     "extra": true,
     "kind": "in",
     "name": "Component/Index",
     "type": "comp_num"
    }
   ],
   "category": "Components",
   "desc": "Writes a value into a component register",
   "exec_arg": null,
   "explain": "Writes a value to a register of the specified component\n\n<hl>Component Index</> can be used to specify the component if multiple are equipped.",
   "icon": "icons/skin__Icons__Special__Commands__Set Component Reg.png",
   "id": "set_comp_reg",
   "name": "Set to Component",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Invalid unit, component doesn't exist or no space",
     "kind": "exec",
     "name": "Failed",
     "type": null
    },
    {
     "desc": "Component to unequip",
     "kind": "in",
     "name": "Component",
     "type": "comp"
    },
    {
     "desc": "Specific component socket to unequip from",
     "extra": true,
     "kind": "in",
     "name": "Socket Index",
     "type": "posnum"
    },
    {
     "desc": "Specific inventory slot to place into or swap with",
     "extra": true,
     "kind": "in",
     "name": "Slot Index",
     "type": "posnum"
    },
    {
     "desc": "The unit to equip component on (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Components",
   "desc": "Unequips a component if it exists",
   "exec_arg": null,
   "explain": "Removes a component from a unit and places it into its inventory but only if free space is available.",
   "icon": "icons/skin__Icons__Common__56x56__Detach.png",
   "id": "unequip_component",
   "name": "Unequip Component",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Component to wait for",
     "kind": "in",
     "name": "Component",
     "type": "comp"
    },
    {
     "desc": "Component (and index if multiple are equipped)",
     "extra": true,
     "kind": "in",
     "name": "Component/Index",
     "type": "comp_num"
    },
    {
     "desc": "Execution path if the component isn't currently working",
     "kind": "exec",
     "name": "Not Working",
     "type": null
    }
   ],
   "category": "Components",
   "desc": "Waits for a component before continuing behavior",
   "exec_arg": null,
   "explain": "Waits on a specified component to finish their current work cycle and then resumes execution of the behavior",
   "icon": "icons/skin__Icons__Special__Commands__Wait.png",
   "id": "wait_component",
   "name": "Wait Component",
   "node_ui": false,
   "sample": "V02rMa9057Lu41kIyn329KtvP1mdoOq2yRWLc3BYvDV28Aqyl20Fjl11rAJLk22kZQc01oI",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [],
   "category": "Flow",
   "desc": "Breaks out of a loop",
   "exec_arg": null,
   "explain": "Breaks out of loops and continues running from the <hl>Done</> pin of the loop instruction.",
   "icon": "icons/skin__Icons__Common__56x56__Deny.png",
   "id": "last",
   "name": "Break",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [],
   "category": "Flow",
   "desc": "Call a subroutine",
   "exec_arg": null,
   "explain": "Runs a different behavior and then continues running the current behavior.",
   "icon": null,
   "id": "call",
   "name": "Call",
   "node_ui": true,
   "sample": null,
   "var_args": true
  },
  {
   "altnames": [],
   "args": [],
   "category": "Flow",
   "desc": "Freestanding comment node",
   "exec_arg": null,
   "explain": "Adds a note to the behavior graph without running any gameplay action.\n\nComment nodes are for organizing larger behaviors. They do not continue execution through a normal output pin.",
   "icon": null,
   "id": "cmt",
   "name": "Comment",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Label identifier",
     "kind": "in",
     "name": "Label",
     "type": "any"
    }
   ],
   "category": "Flow",
   "desc": "Jumps execution to label with the same label id",
   "exec_arg": null,
   "explain": "Will jump to a location in the behavior specified by a <hl>Label</> instruction.\n\nJumps can be dynamic and passed via <bl>parameter</> or <bl>variable</>",
   "icon": "icons/skin__Icons__Common__56x56__J Value.png",
   "id": "jump",
   "name": "Jump",
   "node_ui": false,
   "sample": "5m3YxVw84XJFlw24tPSo1r2L8L3mKUrZ2SEiKA1NUiEH1MDB7y0QmVQm0Qz9aJ3hYzUj1tPR554Fop503HO9MG3M0r9Y3y90eu2MBd5m2xxcAA0962pa0oCuIy1cMU7G2iiUGY3Y4d1W2Nd5410aQYkf28dFvn3EQa3r3klEil1kXFpA0AbN7C2i2XeI0Mc4Oj",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Label identifier",
     "kind": "in",
     "name": "Label",
     "type": "any"
    }
   ],
   "category": "Flow",
   "desc": "Labels can be jumped to from anywhere in a behavior",
   "exec_arg": null,
   "explain": "Sets a label at a location in the behavior. You can make the behavior run instructions from the label by using the <hl>Jump</> instruction.",
   "icon": "icons/skin__Icons__Special__Commands__Set Register.png",
   "id": "label",
   "name": "Label",
   "node_ui": false,
   "sample": "5m3YxVw84XJFlw24tPSo1r2L8L3mKUrZ2SEiKA1NUiEH1MDB7y0QmVQm0Qz9aJ3hYzUj1tPR554Fop503HO9MG3M0r9Y3y90eu2MBd5m2xxcAA0962pa0oCuIy1cMU7G2iiUGY3Y4d1W2Nd5410aQYkf28dFvn3EQa3r3klEil1kXFpA0AbN7C2i2XeI0Mc4Oj",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [],
   "category": "Flow",
   "desc": "Run one instruction at a time",
   "exec_arg": null,
   "explain": "Will lock the behavior to run at one instruction per simulation tick, if you have previously Unlocked the behavior, returning it to the default behavior.",
   "icon": "icons/skin__Icons__Common__56x56__Unlocked.png",
   "id": "lock",
   "name": "Lock",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [],
   "category": "Flow",
   "desc": "Run event when the value of the specified parameter changes",
   "exec_arg": null,
   "explain": "Starts this branch when the selected behavior parameter changes value.\n\nThe watched parameter is selected in the node body. This is useful for behaviors that should react immediately when a controller register is edited or linked from another register.\n\n<hl>Node Settings</>\nParameter chooses which behavior parameter to watch. If no parameter is selected, no event watcher is installed.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "event_parameter",
   "name": "Parameter Event",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [],
   "category": "Flow",
   "desc": "Restart execution of the behavior",
   "exec_arg": null,
   "explain": "Restarts a behavior from the <hl>Program Start</> node.",
   "icon": "icons/skin__Icons__Common__56x56__Deny.png",
   "id": "restart",
   "name": "Restart",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [],
   "category": "Flow",
   "desc": "Return from a called sub-behavior, optionally continuing a named branch",
   "exec_arg": null,
   "explain": "Ends the current sub-behavior and returns to the behavior that called it.\n\nIf a branch name is entered on the node, the calling <hl>Call</> instruction exposes that branch with a pin output. Use named return branches to report outcomes such as Success, Failed, or Retry from reusable sub-behaviors.\n\n<hl>Node Settings</>\nBranch is the optional return branch name shown on callers of this behavior.",
   "icon": "icons/skin__Icons__Common__56x56__Deny.png",
   "id": "ret",
   "name": "Return",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "First",
     "kind": "exec",
     "name": "First",
     "type": null
    },
    {
     "desc": "Second",
     "extra": true,
     "kind": "exec",
     "name": "Second",
     "type": null
    },
    {
     "desc": "Third",
     "extra": true,
     "kind": "exec",
     "name": "Third",
     "type": null
    },
    {
     "desc": "Fourth",
     "extra": true,
     "kind": "exec",
     "name": "Fourth",
     "type": null
    },
    {
     "desc": "Last",
     "kind": "exec",
     "name": "Last",
     "type": null
    }
   ],
   "category": "Flow",
   "desc": "Executes a series of branches in sequence",
   "exec_arg": null,
   "explain": "Runs each connected branch in order, then continues through <hl>Last</>.\n\nUnconnected optional branches are skipped. Use this when one condition should trigger several independent behavior sections without manually chaining them together.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "sequence",
   "name": "Sequence",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [
    "Abort",
    "Exit",
    "Quit"
   ],
   "args": [],
   "category": "Flow",
   "desc": "Stops execution of the behavior",
   "exec_arg": null,
   "explain": "Stops running the current behavior.",
   "icon": "icons/skin__Icons__Common__56x56__Deny.png",
   "id": "exit",
   "name": "Stop Behavior",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [],
   "category": "Flow",
   "desc": "Run as many instructions as possible. Use wait instructions to throttle execution.",
   "exec_arg": null,
   "explain": "By default, behavior controllers run one instruction per tick. Unlock allows multiple instructions to execute within one tick until it hits a <hl>Wait Ticks</> instruction, the end of the behavior, or an instruction that takes time to execute such as a synchronous <hl>Move Unit</> instruction.\n\nIf more than the set number (default 1000) of instructions are executed in one tick then the behavior will abort or continue the next tick.\n\nNote: Running too many instructions in one tick can cause the game to slow down.",
   "icon": "icons/skin__Icons__Common__56x56__Unlocked.png",
   "id": "unlock",
   "name": "Unlock",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Number of ticks to wait",
     "kind": "in",
     "name": "Time",
     "type": "posinfnum"
    }
   ],
   "category": "Flow",
   "desc": "Pauses execution of the behavior until 1 or more ticks later",
   "exec_arg": null,
   "explain": "Will pause the current behavior for the specified number of ticks. There are 5 simulation ticks per second.",
   "icon": "icons/skin__Icons__Special__Commands__Wait.png",
   "id": "wait",
   "name": "Wait Ticks",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Execution if it can't fit the item",
     "kind": "exec",
     "name": "Can't Fit",
     "type": null
    },
    {
     "desc": "Item or target reference and amount to check",
     "kind": "in",
     "name": "Item",
     "type": "item_num"
    },
    {
     "desc": "The unit to check for (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Inventory",
   "desc": "Checks if free space is available for an item and amount",
   "exec_arg": null,
   "explain": "Checks if a unit has enough inventory space to store a given item and quantity.\n\nBesides an item identifier, a target reference to a resource node, dropped item or dockable unit can be passed.",
   "icon": "icons/skin__Icons__Special__Commands__Count Free Space.png",
   "id": "checkfreespace",
   "name": "Check Space for Item",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Item to count",
     "kind": "in",
     "name": "Item",
     "type": "item"
    },
    {
     "desc": "Number of this item in inventory or empty if none exist",
     "kind": "out",
     "name": "Result",
     "type": null
    },
    {
     "desc": "The unit to check for (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Inventory",
   "desc": "Counts the number of the passed item contained in the unit's inventory",
   "exec_arg": null,
   "explain": "Counts how many of a specific item is stored in a unit's inventory.\n\nYou can request how many items are <hl>Remaining</> in the unit or how many are <hl>Reserved</>.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "count_item",
   "name": "Count Items",
   "node_ui": true,
   "sample": "V058hik2woTaI21cbOz00W1gr22TIuo1kNaSL20D0P300UuuY3HEnhN02q3fd21cPWy39I8mL1or2Op29Kcbj25sxo500UuuYm",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Number of slots of this type",
     "kind": "out",
     "name": "Result",
     "type": null
    },
    {
     "desc": "The unit to check for (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Inventory",
   "desc": "Returns the number of slots in this unit of the given type",
   "exec_arg": null,
   "explain": "This instruction returns the unit and the number of slots found using the search type.\n\nReturn type can be selected from the dropdown menu for a specific slot type or <bl>ALL</>.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "count_slots",
   "name": "Count Slots",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Unit or destination to bring items to",
     "kind": "in",
     "name": "Destination",
     "type": "entity"
    },
    {
     "desc": "Item and amount to drop off",
     "extra": true,
     "kind": "in",
     "name": "Item / Amount",
     "type": "item_num"
    },
    {
     "desc": "If path to destination was blocked",
     "kind": "exec",
     "name": "Path Blocked",
     "type": null
    }
   ],
   "category": "Inventory",
   "desc": "Drop off items at a unit or location",
   "exec_arg": null,
   "explain": "Drops off items to a unit or location on the ground.\n\nAn optional <hl>Item/Amount</> can be specified, or default to all items in inventory.\n\n<bl>Up to Amount</> means it will only drop off up to that many items from its inventory\n<bl>Specified Amount</> will attempt to transfer that many items when dropping off",
   "icon": "icons/skin__Icons__Special__Commands__Drop Items.png",
   "id": "dodrop",
   "name": "Drop Off Items",
   "node_ui": true,
   "sample": "4W3bEIye3fwNjk3JECPg0y39MG3hY0aB1ec5xT1UMwde1Zo3HO0gAAgb12wbKZ1UOcsF0LrwGE49YVIh2SYWFg0glIqD2VsJgH1WSiu53zcym80tUIMz2mzZEP0ol6XE0k9G5N001DOZ3zge2Ep",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "",
     "kind": "out",
     "name": "Source",
     "type": null
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Target",
     "type": null
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Amount",
     "type": null
    }
   ],
   "category": "Inventory",
   "desc": "Gets the source, target, and amount data from the current active order",
   "exec_arg": null,
   "explain": "Returns the current order or task assigned to the unit.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "get_active_order",
   "name": "Get Active Order",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "",
     "kind": "out",
     "name": "Item",
     "type": null
    },
    {
     "desc": "No items in inventory",
     "kind": "exec",
     "name": "No Items",
     "type": null
    }
   ],
   "category": "Inventory",
   "desc": "Reads the first item in the inventory of the unit",
   "exec_arg": null,
   "explain": "Retrieves a reference to the first item from the unit's inventory. Diverts logic if no items are found.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "get_inventory_item",
   "name": "Get First Item",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "The first locked item id with no item",
     "kind": "out",
     "name": "Item",
     "type": null
    }
   ],
   "category": "Inventory",
   "desc": "Gets the first item where the locked slot exists but there is no item in it",
   "exec_arg": null,
   "explain": "<img image=\"Main/textures/behaviors/get_first_locked_id2.png\"/>\n\nReturns the first locked slot without any items in it.\n\n<img image=\"Main/textures/behaviors/get_first_locked_id1.png\"/>",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "get_first_locked_0",
   "name": "Get First Locked Id",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Slot index",
     "kind": "in",
     "name": "Index",
     "type": "posnum"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Item",
     "type": null
    },
    {
     "desc": "Item not found",
     "kind": "exec",
     "name": "No Item",
     "type": null
    }
   ],
   "category": "Inventory",
   "desc": "Reads the item contained in the specified slot index",
   "exec_arg": null,
   "explain": "Returns the index of a specific item from the inventory.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "get_inventory_item_index",
   "name": "Get Inventory Item",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "",
     "kind": "out",
     "name": "Result",
     "type": null
    },
    {
     "desc": "The unit to check for (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Inventory",
   "desc": "Returns the total contained in inventory",
   "exec_arg": null,
   "explain": "Returns the total number of all items in the inventory.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "get_inventory_total",
   "name": "Get Inventory Total",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "The item to check",
     "kind": "in",
     "name": "Item",
     "type": "frame_item"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Result",
     "type": null
    }
   ],
   "category": "Inventory",
   "desc": "Gets information on an item",
   "exec_arg": null,
   "explain": "Returns data about a specific item such as the <bl>Maximum Stack</> or <bl>Range</>.\n\nReturn type info can be selected from the dropdown menu.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "get_item_info",
   "name": "Get Item Info",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Item to count",
     "kind": "in",
     "name": "Item",
     "type": "item"
    },
    {
     "desc": "Max Stack",
     "kind": "out",
     "name": "Max Stack",
     "type": null
    }
   ],
   "category": "Inventory",
   "desc": "Returns the amount an item can stack to",
   "exec_arg": null,
   "explain": "Returns the maximum stack size for a specific item.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "get_max_stack",
   "name": "Get Max Stack",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Item or target reference to check",
     "kind": "in",
     "name": "Item",
     "type": "item"
    },
    {
     "desc": "Number of a specific item that can fit on a unit",
     "kind": "out",
     "name": "Result",
     "type": null
    },
    {
     "desc": "The unit to check for (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Inventory",
   "desc": "Returns how many of the input item can fit in the inventory",
   "exec_arg": null,
   "explain": "Calculates how many of a specific item can fit into a unit's inventory.\n\nBesides an item identifier, a target reference to a resource node, dropped item or dockable unit can be passed.",
   "icon": "icons/skin__Icons__Special__Commands__Count Free Space.png",
   "id": "getfreespace",
   "name": "Get Space for Item",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Item to count",
     "kind": "in",
     "name": "Item",
     "type": "item_num"
    },
    {
     "desc": "have the specified item",
     "kind": "exec",
     "name": "Have Item",
     "type": null
    },
    {
     "desc": "The unit to check for (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Inventory",
   "desc": "Checks if you have at least a specified amount of an item",
   "exec_arg": null,
   "explain": "Checks if a unit possesses a given item in its inventory and divert logic if the item exists.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "have_item",
   "name": "Have Item",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Individual slot to check",
     "kind": "in",
     "name": "Slot Index",
     "type": "posnum"
    },
    {
     "desc": "Where to continue if inventory slot is locked",
     "kind": "exec",
     "name": "Is Locked",
     "type": null
    }
   ],
   "category": "Inventory",
   "desc": "Check if a specific item slot is locked",
   "exec_arg": null,
   "explain": "Checks if an item slot of the inventory is locked and diverts logic depending on the result.",
   "icon": "icons/skin__Icons__Special__Commands__Count Free Space.png",
   "id": "is_fixed",
   "name": "Is Item Slot Locked",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Item type to try locking to the slots",
     "kind": "in",
     "name": "Item",
     "type": "item_num"
    },
    {
     "desc": "Individual slot to lock",
     "extra": true,
     "kind": "in",
     "name": "Slot Index",
     "type": "posnum"
    }
   ],
   "category": "Inventory",
   "desc": "Locks one or all item slots to a given item",
   "exec_arg": null,
   "explain": "If the specified item is empty, slots will be locked as empty. Otherwise, only slots with a matching type are modified (i.e. Storage or Gas).",
   "icon": "icons/skin__Icons__Special__Commands__Count Free Space.png",
   "id": "lock_slots",
   "name": "Lock Item Slots",
   "node_ui": true,
   "sample": "2d3bEIye2qnppo1wlqdV2piXHJ4colJi49hpUS49FnY40DeO5V1nK8gH4JRU453rnJr82huMTb1NlveV1qm7Hu1DhRzS3INCCr06d0Qc",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Unit to take items from",
     "kind": "in",
     "name": "Source",
     "type": "entity"
    },
    {
     "desc": "Item and amount to pick up",
     "extra": true,
     "kind": "in",
     "name": "Item / Amount",
     "type": "item_num"
    },
    {
     "desc": "If path to destination was blocked",
     "kind": "exec",
     "name": "Path Blocked",
     "type": null
    }
   ],
   "category": "Inventory",
   "desc": "Picks up items from a unit",
   "exec_arg": null,
   "explain": "Picks up items from a unit.\n\nIf an <hl>Item/Amount</> is specified then it will only try to pick up that many.\n\n<bl>Up to Amount</> means it will only pick up to that many items into its inventory\n<bl>Specified Amount</> will attempt to transfer that many items when picking up",
   "icon": "icons/skin__Icons__Special__Commands__Pick Up Items.png",
   "id": "dopickup",
   "name": "Pick Up Items",
   "node_ui": true,
   "sample": "4W3bEIye3fwNjk3JECPg0y39MG3hY0aB1ec5xT1UMwde1Zo3HO0gAAgb12wbKZ1UOcsF0LrwGE49YVIh2SYWFg0glIqD2VsJgH1WSiu53zcym80tUIMz2mzZEP0ol6XE0k9G5N001DOZ3zge2Ep",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Item and amount to order",
     "kind": "in",
     "name": "Item",
     "type": "item_num"
    },
    {
     "desc": "Optionally request on a specific logistics channel (1-4)",
     "extra": true,
     "kind": "in",
     "name": "Channel",
     "type": "posnum"
    }
   ],
   "category": "Inventory",
   "desc": "Requests an item if it doesn't exist in the inventory",
   "exec_arg": null,
   "explain": "Requests a specific amount of a specific item from the logistics system. The request remains valid as long as the behavior is active.\n\nInfinite requests will request into all available slots but do not continue to request once items are taken out unless the instruction called again",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "request_item",
   "name": "Request Item",
   "node_ui": true,
   "sample": "V02rMa900Zlp221cKrw34kYhJ1meMtZ25rrbw07Fz2w24kaMu28DbjZ1rBxEt23ezW900A",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Item and amount to order",
     "kind": "in",
     "name": "Item",
     "type": "item_num"
    },
    {
     "desc": "Optionally request on a specific logistics channel (1-4)",
     "extra": true,
     "kind": "in",
     "name": "Channel",
     "type": "posnum"
    }
   ],
   "category": "Inventory",
   "desc": "Requests up to a specified amount of an item and waits until that amount exists in inventory",
   "exec_arg": null,
   "explain": "Waits until a previously requested item or event has completed.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "request_wait",
   "name": "Request Wait",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [],
   "category": "Inventory",
   "desc": "Sorts Storage Containers on Unit",
   "exec_arg": null,
   "explain": "Sorts items in the storage into an efficient order and combines stacks together.",
   "icon": "icons/skin__Icons__Common__32x32__Sort.png",
   "id": "sort_storage",
   "name": "Sort Storage",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Individual slot to unlock",
     "extra": true,
     "kind": "in",
     "name": "Slot Index",
     "type": "posnum"
    }
   ],
   "category": "Inventory",
   "desc": "Unlocks one or all item slots",
   "exec_arg": null,
   "explain": "",
   "icon": "icons/skin__Icons__Special__Commands__Count Free Space.png",
   "id": "unlock_slots",
   "name": "Unlock Item Slots",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Item or unit to check",
     "kind": "in",
     "name": "Input",
     "type": "data"
    }
   ],
   "category": "Logic",
   "desc": "Diverts the program depending on the category of the passed value",
   "exec_arg": {
    "desc": "Where to continue if there is no match",
    "index": 2,
    "name": "No Match"
   },
   "explain": "Switches to different execution paths based on an input value.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "category",
   "name": "Category Switch",
   "node_ui": true,
   "sample": null,
   "var_args": true
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Where to continue if the values differ",
     "kind": "exec",
     "name": "If Different",
     "type": null
    },
    {
     "desc": "",
     "kind": "in",
     "name": "Value 1",
     "type": null
    },
    {
     "desc": "",
     "kind": "in",
     "name": "Value 2",
     "type": null
    }
   ],
   "category": "Logic",
   "desc": "Compares two values for full equality",
   "exec_arg": {
    "desc": "Where to continue if the values are the same",
    "index": 1,
    "name": "If Equal"
   },
   "explain": "Checks if both the <hl>data part</> (identifier, target reference or coordinate) and <hl>numerical part</> of two values are equal and continues execution based on the result.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "compare_register",
   "name": "Compare",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [
    "Compare Unit"
   ],
   "args": [
    {
     "desc": "Where to continue if the data parts differ",
     "kind": "exec",
     "name": "If Different",
     "type": null
    },
    {
     "desc": "The value to check with",
     "kind": "in",
     "name": "Value",
     "type": "data"
    },
    {
     "desc": "The number to check against",
     "kind": "in",
     "name": "Compare",
     "type": "data"
    }
   ],
   "category": "Logic",
   "desc": "Compare the data part (identifier, target reference or coordinate) of two values",
   "exec_arg": {
    "desc": "Where to continue if the data parts are the same",
    "index": 1,
    "name": "If Equal"
   },
   "explain": "Checks if the inputs contain the same <hl>data part</> (identifier, target reference or coordinate) and continues execution based on the result.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "compare_data",
   "name": "Compare Data",
   "node_ui": false,
   "sample": "V02rMaA1CVygy1rAMqo0007ku00XOHi289lCC1z4boV23ezW221c39c07OOYi1CVzpA22TJ3325rsXl1mZxi922kYAG01oW",
   "var_args": false
  },
  {
   "altnames": [
    "<",
    "=",
    ">",
    "If Equal",
    "If Larger",
    "If Smaller",
    "Number Greater Than",
    "Number Less Than"
   ],
   "args": [
    {
     "desc": "Where to continue if Value is larger than Compare",
     "kind": "exec",
     "name": "If Larger",
     "type": null
    },
    {
     "desc": "Where to continue if Value is smaller than Compare",
     "kind": "exec",
     "name": "If Smaller",
     "type": null
    },
    {
     "desc": "The value to check with",
     "kind": "in",
     "name": "Value",
     "type": "num"
    },
    {
     "desc": "The number to check against",
     "kind": "in",
     "name": "Compare",
     "type": "num"
    }
   ],
   "category": "Logic",
   "desc": "Divert program depending on the numbers of Value and Compare",
   "exec_arg": {
    "desc": "Where to continue if the numerical values are the same",
    "index": 1,
    "name": "If Equal"
   },
   "explain": "Compares two numerical values and diverts logic depending on whether one is larger or smaller or both the same.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "check_number",
   "name": "Compare Number",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [
    "Compare Item",
    "Is A"
   ],
   "args": [
    {
     "desc": "Where to continue if the types differ",
     "kind": "exec",
     "name": "If Different",
     "type": null
    },
    {
     "desc": "",
     "kind": "in",
     "name": "Item/Unit",
     "type": "frame_item"
    },
    {
     "desc": "",
     "kind": "in",
     "name": "Item/Unit",
     "type": "frame_item"
    }
   ],
   "category": "Logic",
   "desc": "Compares item or unit types",
   "exec_arg": {
    "desc": "Where to continue if the types are the same",
    "index": 1,
    "name": "If Equal"
   },
   "explain": "Checks if the inputs are of the same <hl>type</> and continues execution based on the result. Two inputs that don't denote a type will be treated as equal.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "compare_type",
   "name": "Compare Type",
   "node_ui": false,
   "sample": "3X3bEIye3Ws2zI1vrccS1GoXMX07HSFF1bRCNE17PfAn12QQs91US35J2fs4Ba0n7R082RvSGF2Z9Y9m2huVZ50FlMsE0QCZ3539VOuz0q0wH32aQ9vc3l5CDH00RCNR0Ypkum0xJ",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Data to test",
     "kind": "in",
     "name": "Data",
     "type": null
    },
    {
     "desc": "Resources or materials",
     "extra": true,
     "kind": "exec",
     "name": "Inventory Item",
     "type": null
    },
    {
     "desc": "Components of various sizes",
     "extra": true,
     "kind": "exec",
     "name": "Component Item",
     "type": null
    },
    {
     "desc": "Unit/building/object types",
     "extra": true,
     "kind": "exec",
     "name": "Type",
     "type": null
    },
    {
     "desc": "Color/filter/label values",
     "extra": true,
     "kind": "exec",
     "name": "Information Value",
     "type": null
    },
    {
     "desc": "Research technology values",
     "extra": true,
     "kind": "exec",
     "name": "Research Value",
     "type": null
    },
    {
     "desc": "World coordinate",
     "extra": true,
     "kind": "exec",
     "name": "Coordinate",
     "type": null
    },
    {
     "desc": "Reference to an object in the world",
     "extra": true,
     "kind": "exec",
     "name": "Target Reference",
     "type": null
    }
   ],
   "category": "Logic",
   "desc": "Diverts the program depending on the type of data",
   "exec_arg": {
    "desc": "Where to continue if there is no match",
    "index": 9,
    "name": "No Match"
   },
   "explain": "Continues execution of the behavior depending on what is contained by the data part of the passed <hl>Data</> value.\n\nOutput pins not connected will continue with 'No Match'.",
   "icon": "icons/skin__Icons__Common__56x56__Processing.png",
   "id": "data_type",
   "name": "Data Type Switch",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Value to check",
     "kind": "in",
     "name": "Value",
     "type": null
    },
    {
     "desc": "Where to continue if the value is empty",
     "kind": "exec",
     "name": "Empty",
     "type": null
    },
    {
     "desc": "Where to continue if the value exists",
     "kind": "exec",
     "name": "Has Value",
     "type": null
    }
   ],
   "category": "Logic",
   "desc": "Checks a value if it is empty",
   "exec_arg": null,
   "explain": "Checks the passed value and if it is empty diverts logic using the result.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "is_empty",
   "name": "Is Empty",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Unit to Filter, defaults to Self",
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    },
    {
     "desc": "Filter to check",
     "kind": "in",
     "name": "Filter",
     "type": "radar"
    },
    {
     "desc": "Second Filter",
     "extra": true,
     "kind": "in",
     "name": "Filter",
     "type": "radar"
    },
    {
     "desc": "Third Filter",
     "extra": true,
     "kind": "in",
     "name": "Filter",
     "type": "radar"
    },
    {
     "desc": "Did not match filter",
     "kind": "exec",
     "name": "Failed",
     "type": null
    }
   ],
   "category": "Logic",
   "desc": "Filters the passed unit",
   "exec_arg": null,
   "explain": "Compares two values and diverts logic depending on the result.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "match",
   "name": "Match",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "A is nearer (or equal)",
     "kind": "exec",
     "name": "A",
     "type": null
    },
    {
     "desc": "B is nearer",
     "kind": "exec",
     "name": "B",
     "type": null
    },
    {
     "desc": "",
     "kind": "in",
     "name": "Unit A",
     "type": "entity"
    },
    {
     "desc": "",
     "kind": "in",
     "name": "Unit B",
     "type": "entity"
    },
    {
     "desc": "Closest unit",
     "extra": true,
     "kind": "out",
     "name": "Closest",
     "type": null
    }
   ],
   "category": "Logic",
   "desc": "Branches based on which unit is closer, optional branches for closer unit",
   "exec_arg": null,
   "explain": "Passing two <hl>Units</> will continue execution based on which one is closer to the unit running the behavior. An option parameter can also be used to get which unit is closer.",
   "icon": "icons/skin__Icons__Special__Commands__Closest Enemy.png",
   "id": "select_nearest",
   "name": "Select Nearest",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Item or unit to check",
     "kind": "in",
     "name": "Input",
     "type": "data"
    }
   ],
   "category": "Logic",
   "desc": "Diverts the program depending on the passed value",
   "exec_arg": {
    "desc": "Where to continue if there is no match",
    "index": 1,
    "name": "No Match"
   },
   "explain": "Switches to different execution paths based on an input value.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "switch",
   "name": "Switch",
   "node_ui": true,
   "sample": null,
   "var_args": true
  },
  {
   "altnames": [
    "Check Destroyed",
    "Unit Type"
   ],
   "args": [
    {
     "desc": "The target reference to check",
     "kind": "in",
     "name": "Target Reference",
     "type": "entity"
    },
    {
     "desc": "Where to continue if it is a building",
     "extra": true,
     "kind": "exec",
     "name": "Building",
     "type": null
    },
    {
     "desc": "Where to continue if it is a moving unit",
     "extra": true,
     "kind": "exec",
     "name": "Unit",
     "type": null
    },
    {
     "desc": "Where to continue if it is a construction site",
     "extra": true,
     "kind": "exec",
     "name": "Construction",
     "type": null
    },
    {
     "desc": "Where to continue if it is a wall",
     "extra": true,
     "kind": "exec",
     "name": "Wall",
     "type": null
    },
    {
     "desc": "Where to continue if it is a gate",
     "extra": true,
     "kind": "exec",
     "name": "Gate",
     "type": null
    },
    {
     "desc": "Where to continue if it is a foundation",
     "extra": true,
     "kind": "exec",
     "name": "Foundation",
     "type": null
    },
    {
     "desc": "Where to continue if it is a dropped item",
     "extra": true,
     "kind": "exec",
     "name": "Dropped Item",
     "type": null
    },
    {
     "desc": "Where to continue if it is a resource node",
     "extra": true,
     "kind": "exec",
     "name": "Resource",
     "type": null
    },
    {
     "desc": "Where to continue if it is a reference to a destroyed object",
     "extra": true,
     "kind": "exec",
     "name": "Destroyed Object",
     "type": null
    }
   ],
   "category": "Logic",
   "desc": "Diverts the program depending on the type of a target reference",
   "exec_arg": {
    "desc": "Where to continue if there is no match",
    "index": 11,
    "name": "No Match"
   },
   "explain": "Continues execution of the behavior depending on the type of the passed <hl>Target Reference</>.\n\nOutput pins not connected will continue with 'No Match'.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "entity_type",
   "name": "Target Type Switch",
   "node_ui": false,
   "sample": "6W3YxVw81l9GKn2WCHGi0gj82b0g6aYz2vmKaq065ucK3CmCWp1vfP4E2H7Du24HyWfh2S9odm2unxFm1ZO5Nm31faUf2ntqRd0vOFMP13x0s72wB42D2bgl5M1OVg801NWdOF3rw96g00s4gL0x5PUT1nI3uf08dxmi27v6e23DoVNK1HPv",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Where to continue if the check failed",
     "kind": "exec",
     "name": "Failed",
     "type": null
    },
    {
     "desc": "The unit to check (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Logistics",
   "desc": "Divert program depending on logistics settings",
   "exec_arg": null,
   "explain": "Allows checking one or more logistics settings on a unit.\n\nClick the <hl>Add Item</> button to add specific settings to check against.",
   "icon": "icons/skin__Icons__Common__56x56__Network.png",
   "id": "check_logistics_options",
   "name": "Check Logistics",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Item to count",
     "kind": "in",
     "name": "Item",
     "type": "item"
    },
    {
     "desc": "Number of this item in your faction",
     "kind": "out",
     "name": "Result",
     "type": null
    },
    {
     "desc": "Execution path when none of this item exists in your faction",
     "kind": "exec",
     "name": "None",
     "type": null
    }
   ],
   "category": "Logistics",
   "desc": "Counts the number of the passed item in your logistics network",
   "exec_arg": null,
   "explain": "Counts how many of the selected item is available to the faction.\n\nThe count comes from faction storage/logistics availability. If the input is not an item, <hl>Result</> is cleared. If the item count is zero, execution continues through <hl>None</>.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "faction_item_amount",
   "name": "Faction Item Amount",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "The unit or coordinate to check for (if not self)",
     "kind": "in",
     "name": "Target",
     "type": "coord"
    },
    {
     "desc": "Numerical value of the grid information",
     "kind": "out",
     "name": "Result",
     "type": null
    },
    {
     "desc": "",
     "extra": true,
     "kind": "exec",
     "name": "No Grid",
     "type": null
    }
   ],
   "category": "Logistics",
   "desc": "Gets power grid information about a given location",
   "exec_arg": null,
   "explain": "Returns power grid information from a location inside the logistics network.\n\nThe type of information returned can be selected from the dropdown menu.",
   "icon": "icons/skin__Icons__Special__Commands__Scan.png",
   "id": "get_grid_info",
   "name": "Get Grid Info",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Unit or coordinate",
     "kind": "in",
     "name": "Target",
     "type": "coord"
    },
    {
     "desc": "If not inside a logistics network",
     "kind": "exec",
     "name": "Outside",
     "type": null
    }
   ],
   "category": "Logistics",
   "desc": "Checks if a unit or coordinates is in the logistics network",
   "exec_arg": {
    "desc": "Where to continue if unit or coordinate is in a logistics network",
    "index": 1,
    "name": "Inside"
   },
   "explain": "Diverts logic depending on whether a unit or coordinate is inside a logistics network.",
   "icon": "icons/skin__Icons__Common__56x56__Power.png",
   "id": "is_logistics",
   "name": "Is Inside Logistics Network",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "First Unit or Coordinate",
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    },
    {
     "desc": "Second Unit or Coordinate",
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    },
    {
     "desc": "Different logistics networks",
     "kind": "exec",
     "name": "Different",
     "type": null
    }
   ],
   "category": "Logistics",
   "desc": "Checks if two units or coordinates are in the same logistics network",
   "exec_arg": {
    "desc": "Where to continue if both units or coordinates are in the same logistics network",
    "index": 1,
    "name": "Same Grid"
   },
   "explain": "Returns true if the two entities are on the same logistics network.",
   "icon": "icons/skin__Icons__Common__56x56__Power.png",
   "id": "is_same_grid",
   "name": "Is Same Grid",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Target unit",
     "kind": "in",
     "name": "Target",
     "type": "entity"
    },
    {
     "desc": "Item and amount to transfer",
     "kind": "in",
     "name": "Item",
     "type": "item_num"
    }
   ],
   "category": "Logistics",
   "desc": "Transfers an Item to another Unit",
   "exec_arg": null,
   "explain": "Transfer items or resources between the inventories of units.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "order_transfer",
   "name": "Order Transfer To",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [],
   "category": "Logistics",
   "desc": "Request Inventory to be sent to nearest shared storage with corresponding locked item slots",
   "exec_arg": null,
   "explain": "Create orders to send the inventory of this unit to shared storage. Will only work if free space is available in locked item slots on an external unit equipped with a Shared Storage component.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "order_to_shared_storage",
   "name": "Order to Shared Storage",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [],
   "category": "Logistics",
   "desc": "Sets logistics settings on a unit",
   "exec_arg": null,
   "explain": "Allows customization of the unit's logistic settings.\n\nClick the <hl>Add Item</> button to add specific settings to modify.",
   "icon": "icons/skin__Icons__Common__56x56__Network.png",
   "id": "set_logistics_options",
   "name": "Set Logistics",
   "node_ui": true,
   "sample": "2i3flt3g43MHy42CkT121UP6Yj0JlyqH3blvYp12jvHB3Z8O1I3cRcuK13mqwz3cMEYr3cZLWf0g2H8j3cDS2L0RImB10trpdK1nVgZI1MR7684Gjv",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Maximum range (if not own visibility range)",
     "kind": "in",
     "name": "Max Range",
     "type": "num"
    },
    {
     "desc": "Minimum range (if not 0)",
     "extra": true,
     "kind": "in",
     "name": "Min Range",
     "type": "num"
    },
    {
     "desc": "The unit or coordinate to start from (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Source",
     "type": "coord"
    },
    {
     "desc": "Current coordinate",
     "kind": "out",
     "name": "Coordinate",
     "type": null
    },
    {
     "desc": "Finished loop",
     "kind": "exec",
     "name": "Done",
     "type": null
    }
   ],
   "category": "Loops",
   "desc": "Loops through coordinates in a range around a unit or coordinate",
   "exec_arg": null,
   "explain": "",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "for_coordinate",
   "name": "Loop Coordinate",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Equipped component",
     "kind": "out",
     "name": "Component",
     "type": null
    },
    {
     "desc": "Socket index of the component (is 0 for integrated components)",
     "extra": true,
     "kind": "out",
     "name": "Socket Index",
     "type": "num"
    },
    {
     "desc": "Finished loop",
     "kind": "exec",
     "name": "Done",
     "type": null
    }
   ],
   "category": "Loops",
   "desc": "Loops through equipped Components",
   "exec_arg": null,
   "explain": "Loops over all components equipped on the current unit including integrated components.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "for_component",
   "name": "Loop Equipped Components",
   "node_ui": false,
   "sample": "4w3YxVw83N5hsf2N72v21wlqdV1w59mf2iQlyI3b6kSN2qNbeT2ucU4M2du9081bSutT2MBBeE2xTuTJ1urOph1tHKMr0LRWRM0avnxQ3jO9Ys38Uk5H1z4OKy1wmQOj1i1HdI0DAn5Y2bW0Av0gyF8N1lgBc51H40X518RUgK0s33RY2IR",
   "var_args": false
  },
  {
   "altnames": [
    "Loop Recipe Ingredients",
    "Loop Repair Ingredients",
    "Loop Research Ingredients"
   ],
   "args": [
    {
     "desc": "",
     "kind": "in",
     "name": "Input",
     "type": "data"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Ingredient",
     "type": null
    },
    {
     "desc": "Finished loop",
     "kind": "exec",
     "name": "Done",
     "type": null
    }
   ],
   "category": "Loops",
   "desc": "Loop over ingredients required for production, construction, research or repair",
   "exec_arg": null,
   "explain": "Loop over each ingredient required for a product, construction site, technology research or repair mission.\n\nThe <hl>Automatic</> mode will use an appropriate mode depending on the type of data contained in <hl>Input</>.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "for_ingredients",
   "name": "Loop Ingredients",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Item Inventory",
     "kind": "out",
     "name": "Inventory",
     "type": null
    },
    {
     "desc": "Finished loop",
     "kind": "exec",
     "name": "Done",
     "type": null
    },
    {
     "desc": "Items reserved for outgoing order or recipe",
     "extra": true,
     "kind": "out",
     "name": "Reserved Stack",
     "type": "num"
    },
    {
     "desc": "Items available",
     "extra": true,
     "kind": "out",
     "name": "Unreserved Stack",
     "type": "num"
    },
    {
     "desc": "Space reserved for an incoming order",
     "extra": true,
     "kind": "out",
     "name": "Reserved Space",
     "type": "num"
    },
    {
     "desc": "Remaining space",
     "extra": true,
     "kind": "out",
     "name": "Unreserved Space",
     "type": "num"
    },
    {
     "desc": "Slot Index",
     "extra": true,
     "kind": "out",
     "name": "Index",
     "type": "num"
    },
    {
     "desc": "Unit",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Loops",
   "desc": "Loops through Inventory",
   "exec_arg": null,
   "explain": "Loops through each item currently stored in a unit's inventory.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "for_inventory_item",
   "name": "Loop Inventory Slots",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Array identifier or empty to process known identifiers",
     "kind": "in",
     "name": "Id",
     "type": null
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Value",
     "type": null
    },
    {
     "desc": "Finished loop",
     "kind": "exec",
     "name": "Done",
     "type": null
    },
    {
     "desc": "",
     "extra": true,
     "kind": "out",
     "name": "Index",
     "type": null
    }
   ],
   "category": "Loops",
   "desc": "Loops through memory array or known array identifiers",
   "exec_arg": null,
   "explain": "Loops through all entries stored in a memory list.\n\nIf an identifier <hl>Id</> is specified, all sequential values of the array with that identifier will be evaluated, starting from 1.\nOtherwise the instruction will enumerate over all identifier keys in the memory.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "memory_loop",
   "name": "Loop Memory",
   "node_ui": true,
   "sample": "5V3YxVw83JETKb3V8u6o0iV6Ya3Jm0vf25wHsQ1DnjVG1EhaLv1NUYvM1MDB7y1AtPzc1Mr8XB36hwCE2jUAWn1Pi73B2dYEbz3zcrTB0oLJd328jlrA3ka87s3r89zO3Ixrjo3pwI720c9HSy0VNcd40bClk31dWIL81s8Y3S00Jq0Y0yAVfc3mu",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "",
     "kind": "out",
     "name": "Resource",
     "type": null
    },
    {
     "desc": "",
     "kind": "exec",
     "name": "Done",
     "type": null
    }
   ],
   "category": "Loops",
   "desc": "Scans for nearby resources in power field or visibility range",
   "exec_arg": null,
   "explain": "Loops over all resource types and counts the total amount of each in the power field or visibility range.",
   "icon": "icons/skin__Icons__Special__Commands__Scan.png",
   "id": "for_count_resources",
   "name": "Loop Nearby Resources",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Loop start number",
     "kind": "in",
     "name": "From",
     "type": "num"
    },
    {
     "desc": "Loop end number",
     "kind": "in",
     "name": "To",
     "type": "num"
    },
    {
     "desc": "Increment step, use -1 or 1 based on inputs if left empty",
     "extra": true,
     "kind": "in",
     "name": "Step",
     "type": "num"
    },
    {
     "desc": "Current number",
     "kind": "out",
     "name": "Value",
     "type": null
    },
    {
     "desc": "Finished loop",
     "kind": "exec",
     "name": "Done",
     "type": null
    }
   ],
   "category": "Loops",
   "desc": "Loops through numbers in a range",
   "exec_arg": null,
   "explain": "Loops from a start number to an end number with optional step increments.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "for_number",
   "name": "Loop Number",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "",
     "kind": "in",
     "name": "Product",
     "type": "frame_item"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Production Component",
     "type": null
    },
    {
     "desc": "Finished looping through all item producers",
     "kind": "exec",
     "name": "Done",
     "type": null
    }
   ],
   "category": "Loops",
   "desc": "Loops through all producers for a production with their production time",
   "exec_arg": null,
   "explain": "Loops through all components that can produce a given item and returns the component and its production time.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "for_producers",
   "name": "Loop Producers",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "",
     "kind": "in",
     "name": "Production Component",
     "type": "comp"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Product",
     "type": null
    },
    {
     "desc": "Finished looping through all items",
     "kind": "exec",
     "name": "Done",
     "type": null
    }
   ],
   "category": "Loops",
   "desc": "Loops through everything a production component can produce",
   "exec_arg": null,
   "explain": "Loops through products that can be made by the selected production component type.\n\n<hl>Product</> is set once per loop iteration. If no matching product exists, Product is cleared and execution continues at <hl>Done</>.\n\n<hl>Node Settings</>\nChoose whether to loop only items, everything, only components, or only units. Mining components can also return the resource they extract.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "for_producers_items",
   "name": "Loop Products",
   "node_ui": true,
   "sample": "4j3YxVw83WrDqD2fYjuz1j3MVd3ZRfWE1c5oAT3EiyEW0kGOAD19i5RG3JlJSv3HVtw82D3pvI0Q7VQX2SBv2A11I1P40ZC10t1eeALa0Kq2BC0Ga2hD3djiSq0LmhmR1GMKQ803DQis048utU3JxDNA0pAghE3BL",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Tech",
     "kind": "in",
     "name": "Tech",
     "type": "tech"
    },
    {
     "desc": "Unlocks",
     "kind": "out",
     "name": "Unlock",
     "type": null
    },
    {
     "desc": "Finished looping through all unlocks",
     "kind": "exec",
     "name": "Done",
     "type": null
    }
   ],
   "category": "Loops",
   "desc": "Loops through all unlocks for a researchable tech",
   "exec_arg": null,
   "explain": "Loops through all items that are unlocked for a particular research.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "for_research_unlocks",
   "name": "Loop Research Unlocks",
   "node_ui": false,
   "sample": "4j3YxVw83N5hsf4870Km1w6gCm2iQlyI3b6v712hIRUP1jxAlq2pXtmm3Ff3bE2N2Q6i1wlqdV0Ux6wP09XDbH1Do6aR1EqNvT2du1M44DohJF1t7hjx3Jk1Rf0pTQdH0BS6ZI02gBTK0rYsiK3AeTx109yTOU0pj94S2ux",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Researchable Tech",
     "kind": "out",
     "name": "Tech",
     "type": null
    },
    {
     "desc": "Finished looping through all researchable tech",
     "kind": "exec",
     "name": "Done",
     "type": null
    }
   ],
   "category": "Loops",
   "desc": "Loops through all currently researchable tech",
   "exec_arg": null,
   "explain": "Loops through all technologies available for research.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "for_research",
   "name": "Loop Researchable Tech",
   "node_ui": false,
   "sample": "3h3YxVw83N5hsf4870ro1w6gCm2iQlyI3b6v712hIRUP1jxAlq2pXtmm3Ff3bE2N2Q6i1wlqdV15Hlaf1DtsHb1sz2n90AgpPZ0PrBQg12syJi0aV2c50Nwd3O0o5W",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "",
     "kind": "out",
     "name": "Item",
     "type": null
    },
    {
     "desc": "Finished loop",
     "kind": "exec",
     "name": "Done",
     "type": null
    }
   ],
   "category": "Loops",
   "desc": "Loops through everything of a given type the faction has researched",
   "exec_arg": null,
   "explain": "Loops through unlocked definitions for the faction.\n\n<hl>Item</> is set once per loop iteration. If nothing matches the selected type, Item is cleared and execution continues at <hl>Done</>.\n\n<hl>Node Settings</>\nThe type selector chooses components, items, units, buildings, values, researches, or everything. <hl>Can be Produced</> limits results to things that currently have an unlocked producer.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "for_unlocked",
   "name": "Loop Researched",
   "node_ui": true,
   "sample": "V0589ch1CVygy21cbNz00W1gr25viZw1z75O31r9TP523ezW01p7QRs29YkjY001Ev24dY6XA1rAMtu33cAe01kNZr92yOV502R0igZ4dP8FQ2xwOJp3jco9u2DsHB01rBkIK1rBOTs23ezW300X",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Signal value to match against",
     "kind": "in",
     "name": "Signal Filter",
     "type": null
    },
    {
     "desc": "Found Unit with signal",
     "kind": "out",
     "name": "Unit",
     "type": null
    },
    {
     "desc": "Found signal",
     "extra": true,
     "kind": "out",
     "name": "Signal",
     "type": "entity"
    },
    {
     "desc": "Finished looping through all units with signal",
     "kind": "exec",
     "name": "Done",
     "type": null
    }
   ],
   "category": "Loops",
   "desc": "Loops through all units with a signal of similar type and additional number checks",
   "exec_arg": null,
   "explain": "Loops through signal inputs and returns only those matching specific criteria.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "for_signal_match",
   "name": "Loop Signal",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Range (up to units visibility range)",
     "kind": "in",
     "name": "Range",
     "type": "num"
    },
    {
     "desc": "Filter to check",
     "kind": "in",
     "name": "Filter",
     "type": "radar"
    },
    {
     "desc": "Second Filter",
     "extra": true,
     "kind": "in",
     "name": "Filter",
     "type": "radar"
    },
    {
     "desc": "Third Filter",
     "extra": true,
     "kind": "in",
     "name": "Filter",
     "type": "radar"
    },
    {
     "desc": "Current Unit in loop",
     "kind": "out",
     "name": "Unit",
     "type": null
    },
    {
     "desc": "Finished looping through all units in range",
     "kind": "exec",
     "name": "Done",
     "type": null
    }
   ],
   "category": "Loops",
   "desc": "Loops through all units in visibility range of the unit",
   "exec_arg": null,
   "explain": "Loops over all entities within the given range.\nDefault is range 1, or visibility range if \u221e is passed\n\nOptional filters allow you to only get desired units.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "for_entities_in_range",
   "name": "Loop Units (Range)",
   "node_ui": false,
   "sample": "V058hik02qAks21cKXI2NbWvV2AjPm81vjnu321MU3Q1q0ayl21cbNw00W1gr25via528CEU31r8wR721MTit21KIal22kYQZ3YGixs1CVzMM02rudx1CW6ow1vjlnH21MU3Q21MPWZ21KGRc0yJrtP28EzzP22WKBc2Dq0xw00UuuY01G",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Array identifier and index",
     "kind": "in",
     "name": "Id/Index",
     "type": null
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Value",
     "type": null
    }
   ],
   "category": "Memory",
   "desc": "Get memory array element",
   "exec_arg": null,
   "explain": "Retrieves a value from a named memory location. If no number index is specified it will get the value of the last element in the array.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "memory_get",
   "name": "Memory Get",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Array identifier and index",
     "kind": "in",
     "name": "Id/Index",
     "type": null
    },
    {
     "desc": "Value",
     "kind": "in",
     "name": "Value",
     "type": null
    }
   ],
   "category": "Memory",
   "desc": "Insert value into memory array",
   "exec_arg": null,
   "explain": "Insert value into memory array, shifting elements above upwards. No index will add a new element to the end of the array (push).",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "memory_insert",
   "name": "Memory Insert",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Array identifier or empty to process known identifiers",
     "kind": "in",
     "name": "Id",
     "type": null
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Length",
     "type": null
    }
   ],
   "category": "Memory",
   "desc": "Get length of memory array",
   "exec_arg": null,
   "explain": "Retrieves the length of a memory array.\n\nWill return the length of the memory array specified by the array identifier <hl>Id</> or the total number of arrays in memory if no <hl>Id</> is specified.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "memory_length",
   "name": "Memory Length",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Array identifier and index",
     "kind": "in",
     "name": "Id/Index",
     "type": null
    },
    {
     "desc": "Removed value",
     "kind": "out",
     "name": "Old Value",
     "type": null
    }
   ],
   "category": "Memory",
   "desc": "Remove value from memory array",
   "exec_arg": null,
   "explain": "Remove value from a memory array, shifting elements above downwards.\nNo index will remove from the end of the array (pop).\nSpecifying \u221e will clear the array.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "memory_remove",
   "name": "Memory Remove",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Array identifier and index",
     "kind": "in",
     "name": "Id/Index",
     "type": null
    },
    {
     "desc": "",
     "kind": "in",
     "name": "Value",
     "type": null
    },
    {
     "desc": "Previous value",
     "kind": "out",
     "name": "Old",
     "type": null
    }
   ],
   "category": "Memory",
   "desc": "Set memory array value at a given index",
   "exec_arg": null,
   "explain": "Set memory array value at a given index. No index will add a new element to the end of the array (push).",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "memory_set",
   "name": "Memory Set",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Array identifier or empty to process known identifiers",
     "kind": "in",
     "name": "Id",
     "type": null
    },
    {
     "desc": "Filter value",
     "kind": "in",
     "name": "Filter",
     "type": null
    },
    {
     "desc": "",
     "extra": true,
     "kind": "out",
     "name": "Remove Count",
     "type": null
    }
   ],
   "category": "Memory",
   "desc": "Remove multiple items of a memory array with a filter",
   "exec_arg": null,
   "explain": "Remove multiple items of a memory array depending on the filter comparison mode and value.\n\nIf an identifier <hl>Id</> is specified, values of the array with that identifier will be filtered.\nOtherwise the instruction will remove full arrays depending on their identifier keys.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "memory_sift",
   "name": "Memory Sift",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Target unit or coordinate",
     "kind": "in",
     "name": "Target",
     "type": "coord"
    },
    {
     "desc": "Unit",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Movement",
   "desc": "Moves towards a location stopping to attack any enemies encountered",
   "exec_arg": null,
   "explain": "Moves toward a location while stopping to attack any enemies encountered along the way.",
   "icon": "icons/skin__Icons__Special__Commands__Move To.png",
   "id": "attack_move",
   "name": "Attack Move",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Unit to get coordinates of",
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    },
    {
     "desc": "Coordinate of unit",
     "kind": "out",
     "name": "Coord",
     "type": null
    }
   ],
   "category": "Movement",
   "desc": "Gets location of a seen unit",
   "exec_arg": null,
   "explain": "Gets the current coordinate of the unit.",
   "icon": "icons/skin__Icons__Special__Commands__Move To.png",
   "id": "get_location",
   "name": "Get Location",
   "node_ui": false,
   "sample": "4n3YxVw80sfebZ3FYilH1mhyfZ1aqqXJ3mEgt61mSlGp1lR1A02pEzn83JGOGx2yjtHI03dj7c393Dme48tMBM0oR9Wf3gYKqo4Ir13P0oIFCO1kWMsT3Fqfg00LjJLm4bI1Jf2giIcU4BzdP64d1urc15VNyW2ReA392sJGaE32eOpU00IptM4J1AVYH",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Unit/Coord to get offset from",
     "kind": "in",
     "name": "Target",
     "type": "coord"
    },
    {
     "desc": "Offset from unit",
     "kind": "out",
     "name": "Offset",
     "type": "coord"
    }
   ],
   "category": "Movement",
   "desc": "Gets current offset from a unit",
   "exec_arg": null,
   "explain": "<hl>Target</> specifies the unit or coord you want to get the offset from",
   "icon": "icons/skin__Icons__Special__Commands__Move To.png",
   "id": "get_offset",
   "name": "Get Offset",
   "node_ui": false,
   "sample": "2W3bEIye4XJFlw0eSEdy3tXhH132VJta0glM3R1vgfPV2XzKR33GxCnS1mFGcl4SPuUM30qovr0QMAzZ1Ds",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "The location in a discovered tile to check",
     "kind": "in",
     "name": "Coordinate",
     "type": "coord"
    },
    {
     "desc": "Unit is unable to pass through this coordinate",
     "kind": "exec",
     "name": "Impassable",
     "type": null
    },
    {
     "desc": "Unit is able to pass through this coordinate",
     "kind": "exec",
     "name": "Passable",
     "type": null
    }
   ],
   "category": "Movement",
   "desc": "Checks whether a location is passable",
   "exec_arg": null,
   "explain": "Returns whether a location is passable by units and diverts logic according to the result.",
   "icon": "icons/skin__Icons__Special__Commands__Move To.png",
   "id": "is_passable",
   "name": "Is Passable",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Target unit or coordinate",
     "kind": "in",
     "name": "Target",
     "type": "coord"
    }
   ],
   "category": "Movement",
   "desc": "Turns the unit to look at a unit or a coordinate",
   "exec_arg": null,
   "explain": "Rotates the unit to face a specific target or coordinate.",
   "icon": "icons/skin__Icons__Special__Commands__Notify.png",
   "id": "lookat",
   "name": "Look At",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Unit to move away from",
     "kind": "in",
     "name": "Target",
     "type": "entity"
    }
   ],
   "category": "Movement",
   "desc": "Moves out of range of another unit, the number value of the target specifies the range",
   "exec_arg": null,
   "explain": "Moves the unit away from a target until it is outside the of specified range specified in the number of the register.",
   "icon": "icons/skin__Icons__Special__Commands__Move To.png",
   "id": "moveaway_range",
   "name": "Move Away (Range)",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Offset to move to",
     "kind": "in",
     "name": "Offset",
     "type": "coord"
    },
    {
     "desc": "Unit to offset from",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Movement",
   "desc": "Moves to a specific offset of current location or specified unit",
   "exec_arg": null,
   "explain": "<hl>Offset</> is the x,y offset amount to move\nOptional <hl>Unit</> can specify a unit as the base for the offset.\nDefaults to current location.",
   "icon": "icons/skin__Icons__Special__Commands__Move To.png",
   "id": "move_offset",
   "name": "Move Offset",
   "node_ui": false,
   "sample": "2W3bEIye4XJFlw0eSEdy3tXhH132VJta0glM3R1vgfPV2XzKR33GxCnS1mFGcl4SPuUM30qovr0QMAzZ1Ds",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Unit or coordinate to move to, the number specifies the range in which to be in",
     "kind": "in",
     "name": "Target",
     "type": "coord_num"
    },
    {
     "desc": "Where to continue if unit is path blocked",
     "kind": "exec",
     "name": "Path Blocked",
     "type": null
    },
    {
     "desc": "The unit to move (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Movement",
   "desc": "Moves to another unit or within a range of another unit",
   "exec_arg": null,
   "explain": "Moves the unit to the specified target location or within range of it by specifying the number in the register.",
   "icon": "icons/skin__Icons__Special__Commands__Move To.png",
   "id": "domove",
   "name": "Move Unit",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [],
   "category": "Movement",
   "desc": "Moves in a scouting pattern around the factions home location",
   "exec_arg": null,
   "explain": "Sends the unit to explore unknown areas in a spiral movement around your faction home.",
   "icon": "icons/skin__Icons__Special__Commands__Scout.png",
   "id": "scout",
   "name": "Scout",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Range to scout",
     "kind": "in",
     "name": "Range",
     "type": "posnum"
    },
    {
     "desc": "Last Coordinate",
     "kind": "in",
     "name": "Coord",
     "type": "coord"
    }
   ],
   "category": "Movement",
   "desc": "Moves in a random direction a specified amount\nOptionally pass a coordinate to give some directionality",
   "exec_arg": null,
   "explain": "Scouts a random location within a defined range.",
   "icon": "icons/skin__Icons__Special__Commands__Scout.png",
   "id": "scout_rand_range",
   "name": "Scout Range",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [],
   "category": "Movement",
   "desc": "Stop movement and abort what is currently controlling the unit's movement",
   "exec_arg": null,
   "explain": "Halts all movement and actions currently being executed by the unit.",
   "icon": "icons/skin__Icons__Special__Commands__Notify.png",
   "id": "stop",
   "name": "Stop Unit",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Target Construction",
     "kind": "in",
     "name": "Target",
     "type": "entity"
    }
   ],
   "category": "Production",
   "desc": "Abort an owned construction",
   "exec_arg": null,
   "explain": "Aborts the construction of a structure or unit, dropping any delivered ingredients to the ground.\n\nNote: Units that became construction sites using the Edit feature will be deconstructed and not cancelled.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "abort_construction",
   "name": "Abort Construction",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Where to continue if the item can be produced",
     "kind": "exec",
     "name": "Can Produce",
     "type": null
    },
    {
     "desc": "Production Item",
     "kind": "in",
     "name": "Item",
     "type": "item"
    },
    {
     "desc": "Optional Component to check (if Component not equipped)",
     "extra": true,
     "kind": "in",
     "name": "Component",
     "type": "comp_num"
    }
   ],
   "category": "Production",
   "desc": "Returns if a unit can produce an item",
   "exec_arg": {
    "desc": "Where to continue if the item cannot be produced",
    "index": 1,
    "name": "Cannot Produce"
   },
   "explain": "Checks if a unit can produce a specific item and diverts logic depending on the result.",
   "icon": "icons/skin__Icons__Special__Commands__Can Produce.png",
   "id": "can_produce",
   "name": "Can Produce",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Tech to remove from research queue",
     "kind": "in",
     "name": "Tech",
     "type": "tech"
    }
   ],
   "category": "Production",
   "desc": "Clears a research from research queue, or entire queue if no tech passed",
   "exec_arg": null,
   "explain": "Removes a technology from the research queue or clears the queue if none is specified.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "clear_research",
   "name": "Clear Research Tech",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "The research to investigate for prior tech requirements",
     "kind": "in",
     "name": "Tech",
     "type": "tech"
    },
    {
     "desc": "The tech required for the research (if needed)",
     "kind": "out",
     "name": "Requirement",
     "type": null
    }
   ],
   "category": "Production",
   "desc": "Returns the research required (if needed)",
   "exec_arg": null,
   "explain": "Returns the prerequisite technology for a given research if one exists.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "get_research_requirement",
   "name": "Get Research Requirement",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "First active research",
     "kind": "out",
     "name": "Tech",
     "type": null
    }
   ],
   "category": "Production",
   "desc": "Returns the first active research tech",
   "exec_arg": null,
   "explain": "Returns the current technology being researched, if any.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "get_research",
   "name": "Get Research Tech",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Input Id",
     "kind": "in",
     "name": "Id",
     "type": null
    },
    {
     "desc": "Execution path if there is no match",
     "kind": "exec",
     "name": "No Match",
     "type": null
    }
   ],
   "category": "Production",
   "desc": "Checks whether a faction has something researched",
   "exec_arg": null,
   "explain": "Checks if your faction has researched a specific item or technology and continues execution based on the result.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "is_unlocked",
   "name": "Is Researched",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Target location, or at currently location if not specified",
     "extra": true,
     "kind": "in",
     "name": "Coordinate",
     "type": "coord"
    },
    {
     "desc": "Building Rotation (0 to 3) (default 0)",
     "extra": true,
     "kind": "in",
     "name": "Rotation",
     "type": "posnum"
    },
    {
     "desc": "Reference to the placed building",
     "extra": true,
     "kind": "out",
     "name": "Target Reference",
     "type": null
    },
    {
     "desc": "Where to continue if construction fails",
     "kind": "exec",
     "name": "Construction Failed",
     "type": null
    }
   ],
   "category": "Production",
   "desc": "Places a construction site for a specific structure",
   "exec_arg": null,
   "explain": "Begins construction of a specified building or structure at the target location. Logic can be diverted if creation of the construction fails.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "construct",
   "name": "Place Construction",
   "node_ui": true,
   "sample": null,
   "var_args": true
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Component (and index if multiple are equipped)",
     "extra": true,
     "kind": "in",
     "name": "Component/Index",
     "type": "comp_num"
    },
    {
     "desc": "The unit or building to operate on (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    },
    {
     "desc": "Component and index the production was started on",
     "extra": true,
     "kind": "out",
     "name": "Component/Index",
     "type": null
    },
    {
     "desc": "",
     "kind": "exec",
     "name": "Production Failed",
     "type": null
    }
   ],
   "category": "Production",
   "desc": "Sets a production component to produce a blueprint",
   "exec_arg": null,
   "explain": "Begins production of a specified item using available ingredients.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "produce_unit",
   "name": "Produce Unit",
   "node_ui": true,
   "sample": null,
   "var_args": true
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "First active research",
     "kind": "in",
     "name": "Tech",
     "type": "tech"
    }
   ],
   "category": "Production",
   "desc": "Add a new research into the active research queue",
   "exec_arg": null,
   "explain": "Adds new research into the active research queue, but only if the queue isn't full and previous research requirements have been completed.",
   "icon": "icons/skin__Icons__Special__Commands__Make Order.png",
   "id": "set_research",
   "name": "Set Research Tech",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Where to continue if battery power is fully recharged",
     "kind": "exec",
     "name": "Full",
     "type": null
    },
    {
     "desc": "The unit to check for (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Units",
   "desc": "Checks the battery level of a unit",
   "exec_arg": null,
   "explain": "Conditional node which diverts program logic depending on whether a unit's battery power reserves are <hl>Full</>. Defaults to the unit the behavior is running on.\n\nA unit that has no batteries equipped will never be <hl>Full</>, even while inside a power grid that has <bl>Unused</> power. When multiple batteries are equipped all will need to be full.\n\nAn optional <hl>Unit</> parameter allows specifying a different unit in your faction.",
   "icon": "icons/skin__Icons__Special__Commands__Check Battery.png",
   "id": "check_battery",
   "name": "Check Battery",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Where to continue if at full efficiency",
     "kind": "exec",
     "name": "Full",
     "type": null
    },
    {
     "desc": "The unit or coordinate to check for (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Target",
     "type": "coord"
    }
   ],
   "category": "Units",
   "desc": "Checks the power efficiency of the logistics network the unit or coordinate is on",
   "exec_arg": null,
   "explain": "",
   "icon": "icons/skin__Icons__Common__56x56__Power.png",
   "id": "check_grid_effeciency",
   "name": "Check Efficiency",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Where to continue if at full health",
     "kind": "exec",
     "name": "Full",
     "type": null
    },
    {
     "desc": "The unit to check for (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Units",
   "desc": "Checks a unit's health",
   "exec_arg": null,
   "explain": "Checks a unit's current health and continues execution based on the result. Defaults to the unit the behavior is running on.\n\nOptional <hl>Unit</> parameter to specify a different unit in your faction.",
   "icon": "icons/skin__Icons__Common__56x56__H Value.png",
   "id": "check_health",
   "name": "Check Health",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "",
     "kind": "out",
     "name": "Percent",
     "type": null
    },
    {
     "desc": "The unit to check for (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    },
    {
     "desc": "Value of battery remaining",
     "extra": true,
     "kind": "out",
     "name": "Current",
     "type": null
    },
    {
     "desc": "Value of maximum battery amount",
     "extra": true,
     "kind": "out",
     "name": "Max",
     "type": null
    }
   ],
   "category": "Units",
   "desc": "Gets the value of the Battery level as a percent",
   "exec_arg": null,
   "explain": "Returns the unit and current battery level percentage as a number in the <hl>Result</> parameter.\n\nWhen multiple batteries are equipped, all batteries will be calculated.\n\nA unit that has no batteries equipped will always return zero, even while inside a power grid that has <bl>Unused</> power.",
   "icon": "icons/skin__Icons__Special__Commands__Check Battery.png",
   "id": "get_battery",
   "name": "Get Battery",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Filter to check",
     "kind": "in",
     "name": "Filter",
     "type": "radar"
    },
    {
     "desc": "Second Filter",
     "extra": true,
     "kind": "in",
     "name": "Filter",
     "type": "radar"
    },
    {
     "desc": "Third Filter",
     "extra": true,
     "kind": "in",
     "name": "Filter",
     "type": "radar"
    },
    {
     "desc": "Unit",
     "kind": "out",
     "name": "Output",
     "type": null
    }
   ],
   "category": "Units",
   "desc": "Gets the closest visible unit matching a filter",
   "exec_arg": null,
   "explain": "Finds and returns the closest visible unit.",
   "icon": "icons/skin__Icons__Special__Commands__Closest Enemy.png",
   "id": "get_closest_entity",
   "name": "Get Closest Unit",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Unit to check",
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    },
    {
     "desc": "Percentage of health remaining",
     "kind": "out",
     "name": "Percent",
     "type": null
    },
    {
     "desc": "Value of health remaining",
     "extra": true,
     "kind": "out",
     "name": "Current",
     "type": null
    },
    {
     "desc": "Value of maximum health",
     "extra": true,
     "kind": "out",
     "name": "Max",
     "type": null
    }
   ],
   "category": "Units",
   "desc": "Gets a unit's health as a percentage, current remaining and max amount",
   "exec_arg": null,
   "explain": "Gets health values for a Unit. Defaults to the unit the behavior is executing on.\n\n<hl>Percent</> is the current health as a percentage of max health\n<hl>Current</> is the actual amount of health points left\n<hl>Max</> is the maximum amount of health points\n\nOptional <hl>Unit</> parameter to specify a different unit in your faction.",
   "icon": "icons/skin__Icons__Common__56x56__H Value.png",
   "id": "get_health",
   "name": "Get Health",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "",
     "kind": "out",
     "name": "Unit Reference",
     "type": null
    },
    {
     "desc": "The component identifier and equipped index of the running behavior controller",
     "extra": true,
     "kind": "out",
     "name": "Component/Index",
     "type": null
    }
   ],
   "category": "Units",
   "desc": "Gets the value of the Unit running the behavior",
   "exec_arg": null,
   "explain": "Returns a reference to the unit running the behavior.",
   "icon": "icons/skin__Icons__Special__Commands__Set Register.png",
   "id": "get_self",
   "name": "Get Self",
   "node_ui": false,
   "sample": "V02rugE1CW6YQ1rAMqo34kZAG1kNZqx1sI96h00UuuY0FuEN730UuGE1tR5zU00UuuY016",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Unit to check",
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    },
    {
     "desc": "Percentage of shield remaining",
     "kind": "out",
     "name": "Percent",
     "type": null
    },
    {
     "desc": "Value of shield remaining",
     "extra": true,
     "kind": "out",
     "name": "Current",
     "type": null
    },
    {
     "desc": "Value of maximum shield amount",
     "extra": true,
     "kind": "out",
     "name": "Max",
     "type": null
    }
   ],
   "category": "Units",
   "desc": "Get a unit's shield as a percentage, current remaining and max amount",
   "exec_arg": null,
   "explain": "Returns the current shield value of a unit, if equipped.",
   "icon": "icons/skin__Icons__Common__56x56__H Value.png",
   "id": "get_shield",
   "name": "Get Shield",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Coordinate to get Unit from",
     "kind": "in",
     "name": "Coordinate",
     "type": "coord"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Result",
     "type": null
    }
   ],
   "category": "Units",
   "desc": "Gets the best matching unit at a coordinate",
   "exec_arg": null,
   "explain": "Returns the unit located at a specific coordinate if visible.",
   "icon": "icons/skin__Icons__Common__56x56__Power.png",
   "id": "get_entity_at",
   "name": "Get Unit At",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "The unit type or target reference to check (if not self)",
     "kind": "in",
     "name": "Unit",
     "type": "frame"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Result",
     "type": null
    }
   ],
   "category": "Units",
   "desc": "Gets information on a unit",
   "exec_arg": null,
   "explain": "Returns data about a specific unit such as the <bl>Durability</> or <bl>Visibility Range</>.\n\nReturn type info can be selected from the dropdown menu.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "get_unit_info",
   "name": "Get Unit Info",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "The unit target reference to check (if not self)",
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Result",
     "type": null
    }
   ],
   "category": "Units",
   "desc": "Gets power information on a unit",
   "exec_arg": null,
   "explain": "Returns power information about a specific unit such as the power <bl>Producing</> or <bl>Receiving</>.\n\nReturn type info can be selected from the dropdown menu.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "get_unit_power_info",
   "name": "Get Unit Power Info",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Component",
     "kind": "in",
     "name": "Component",
     "type": null
    },
    {
     "desc": "The unit to check for (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    },
    {
     "desc": "Failed",
     "kind": "exec",
     "name": "Failed",
     "type": null
    }
   ],
   "category": "Units",
   "desc": "Checks Unit for a component type",
   "exec_arg": null,
   "explain": "Checks if the Unit has a component that is like the one passed",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "has_like_component",
   "name": "Has Like Component",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Where to continue if unit is not docked",
     "kind": "exec",
     "name": "Not Docked",
     "type": null
    },
    {
     "desc": "Unit",
     "kind": "out",
     "name": "Garage",
     "type": null
    }
   ],
   "category": "Units",
   "desc": "Check if a unit is docked and get its garage",
   "exec_arg": null,
   "explain": "Checks if the unit is docked and returns the garage if docked or diverts logic is not docked.",
   "icon": "icons/skin__Icons__Special__Commands__Count Free Space.png",
   "id": "is_docked",
   "name": "Is Docked",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Component to check",
     "kind": "in",
     "name": "Component",
     "type": "comp"
    },
    {
     "desc": "Where to continue if component is equipped",
     "kind": "exec",
     "name": "Component Equipped",
     "type": null
    },
    {
     "desc": "How many of it are equipped",
     "extra": true,
     "kind": "out",
     "name": "Number",
     "type": null
    }
   ],
   "category": "Units",
   "desc": "Check if a specific component has been equipped",
   "exec_arg": null,
   "explain": "Checks if a specific component is currently equipped on a unit and returns how many were found. Diverts logic depending on the result.",
   "icon": "icons/skin__Icons__Special__Commands__Count Free Space.png",
   "id": "is_equipped",
   "name": "Is Equipped",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Where to continue if unit is not moving",
     "kind": "exec",
     "name": "Not Moving",
     "type": null
    },
    {
     "desc": "Where to continue if unit is path blocked",
     "kind": "exec",
     "name": "Path Blocked",
     "type": null
    },
    {
     "desc": "Where to continue if unit is out of visual range",
     "kind": "exec",
     "name": "No Result",
     "type": null
    },
    {
     "desc": "The unit to check (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "Units",
   "desc": "Checks the movement state of a unit",
   "exec_arg": {
    "desc": "Where to continue if unit is moving",
    "index": 1,
    "name": "Moving"
   },
   "explain": "Checks the movement status of a unit and diverts logic according to the result.",
   "icon": "icons/skin__Icons__Special__Commands__Move To.png",
   "id": "is_moving",
   "name": "Is Moving",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [],
   "category": "Units",
   "desc": "Shuts down the power of the Unit",
   "exec_arg": null,
   "explain": "",
   "icon": "icons/skin__Icons__Common__56x56__Power.png",
   "id": "shutdown",
   "name": "Turn Off",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [],
   "category": "Units",
   "desc": "Turns on the power of the Unit",
   "exec_arg": null,
   "explain": "",
   "icon": "icons/skin__Icons__Common__56x56__Power.png",
   "id": "turnon",
   "name": "Turn On",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "",
     "kind": "in",
     "name": "To",
     "type": "any"
    },
    {
     "desc": "",
     "kind": "in",
     "name": "Num",
     "type": "coord_num"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Result",
     "type": null
    }
   ],
   "category": "Values",
   "desc": "Adds a number or coordinate to another number or coordinate",
   "exec_arg": null,
   "explain": "Adds two values together and returns the result.",
   "icon": "icons/skin__Icons__Special__Commands__Add Numbers.png",
   "id": "add",
   "name": "Add",
   "node_ui": false,
   "sample": "4n3YxVw80sfebZ3FYilH1mhyfZ1aqqXJ3mEgt61mSlGp1lR1A02pEzn83JGOGx2yjtHI03dj7c393Dme48tMBM0oR9Wf3gYKqo4Ir13P0oIFCO1kWMsT3Fqfg00LjJLm4bI1Jf2giIcU4BzdP64d1urc15VNyW2ReA392sJGaE32eOpU00IptM4J1AVYH",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "First value (or value for NOT)",
     "kind": "in",
     "name": "A",
     "type": "num"
    },
    {
     "desc": "Second value (ignored for NOT)",
     "kind": "in",
     "name": "B",
     "type": "num"
    },
    {
     "desc": "Bitwise operation result",
     "kind": "out",
     "name": "Result",
     "type": null
    }
   ],
   "category": "Values",
   "desc": "Performs a bitwise operation on two values",
   "exec_arg": null,
   "explain": "Performs bitwise logic on two numbers.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "bitwise_op",
   "name": "Bitwise Op",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Execution path if bit is clear",
     "kind": "exec",
     "name": "Bit Clear",
     "type": null
    },
    {
     "desc": "The number to check",
     "kind": "in",
     "name": "Value",
     "type": "num"
    },
    {
     "desc": "Bit index (1 = least significant)",
     "kind": "in",
     "name": "Bit Index",
     "type": "num"
    }
   ],
   "category": "Values",
   "desc": "Checks if a specific bit is set in a number",
   "exec_arg": {
    "desc": "Execution path if bit is set",
    "index": 1,
    "name": "Bit Set"
   },
   "explain": "Checks whether the bit at a specific index is set in the input <hl>Value</>. The index is 1-based (1 = least significant bit).\n\nIf the bit is set (1), execution jumps to the <hl>Bit Set</> path.\nIf the bit is clear (0), execution jumps to the <hl>Bit Clear</> path.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "check_bit",
   "name": "Check Bit",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [
    "Combine Coordinate",
    "Set Data",
    "Set Number"
   ],
   "args": [
    {
     "desc": "",
     "kind": "in",
     "name": "Number",
     "type": "num"
    },
    {
     "desc": "",
     "kind": "in",
     "name": "Data",
     "type": "data"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Result",
     "type": null
    },
    {
     "desc": "",
     "extra": true,
     "kind": "in",
     "name": "X",
     "type": "num"
    },
    {
     "desc": "",
     "extra": true,
     "kind": "in",
     "name": "Y",
     "type": "num"
    }
   ],
   "category": "Values",
   "desc": "Combine to make a register from separate parameters",
   "exec_arg": null,
   "explain": "Creates a register from individual parts: Number and data (identifier, target reference or coordinate) or separate coordinate X and Y.\n\nNote: A Register can hold a number and one of the following: Identifier, target reference, coordinate.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "combine_register",
   "name": "Combine",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [
    "Assign",
    "Set"
   ],
   "args": [
    {
     "desc": "",
     "kind": "in",
     "name": "Value",
     "type": "any"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Target",
     "type": null
    }
   ],
   "category": "Values",
   "desc": "Copy a value to a base register, parameter or variable",
   "exec_arg": null,
   "explain": "Copies a value from one register to another.\n\nThe <hl>Value</> can be a constant register or a value passed via a <bl>parameter</> or <bl>variable</>.\nThe <hl>Target</> can be any <bl>parameter</> or <bl>variable</>.",
   "icon": "icons/skin__Icons__Special__Commands__Set Register.png",
   "id": "set_reg",
   "name": "Copy",
   "node_ui": false,
   "sample": "3W3bEIye46U9yq3NmKKR12zdfK0kGNlX0yMA8M1sAjR732tz0E0OauG50T7oyz1j5YIq2gViSb24q4jh1UWD624cqTiE2H2sxW27unYF000qIO0f0uTP1",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Target unit or coordinate",
     "kind": "in",
     "name": "Target",
     "type": "coord"
    },
    {
     "desc": "Unit and its distance in the numerical part of the value",
     "kind": "out",
     "name": "Distance",
     "type": null
    },
    {
     "desc": "The unit or coordinate to start from (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Source",
     "type": "coord"
    }
   ],
   "category": "Values",
   "desc": "Get the distance between units or coordinates",
   "exec_arg": null,
   "explain": "Measures the distance between two units or coordinates.\n\nIf <hl>Source</> is empty, the unit running the behavior is used. If either side is not a coordinate or visible unit, <hl>Distance</> receives the infinite value.\n\nThe numerical part contains the distance. The data part is set to the target unit when the target is a unit, otherwise to the source unit when using self as the source.",
   "icon": "icons/skin__Icons__Special__Commands__Closest Enemy.png",
   "id": "get_distance",
   "name": "Distance",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [
    "Modulo"
   ],
   "args": [
    {
     "desc": "",
     "kind": "in",
     "name": "From",
     "type": "any"
    },
    {
     "desc": "",
     "kind": "in",
     "name": "Num",
     "type": "coord_num"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Result",
     "type": null
    },
    {
     "desc": "",
     "extra": true,
     "kind": "out",
     "name": "Remainder",
     "type": null
    }
   ],
   "category": "Values",
   "desc": "Divides a number or coordinate by another number or coordinate, optionally also returning the remainder",
   "exec_arg": null,
   "explain": "Divides the value in <hl>From</> by the value in <hl>Num</> and stores the integer result rounded by the selected method. Optionally the remainder can also be returned.",
   "icon": "icons/skin__Icons__Special__Commands__Divide Numbers.png",
   "id": "div",
   "name": "Divide",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [
    "Get Unit Type"
   ],
   "args": [
    {
     "desc": "",
     "kind": "in",
     "name": "Item/Unit",
     "type": null
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Type",
     "type": null
    }
   ],
   "category": "Values",
   "desc": "Gets the type from an item or unit",
   "exec_arg": null,
   "explain": "Puts the <hl>Type</> of an <hl>Item</> or <hl>Unit</> into a register.",
   "icon": "icons/skin__Icons__Common__56x56__Processing.png",
   "id": "get_type",
   "name": "Get Type",
   "node_ui": false,
   "sample": "2h3bEIye3Ws2zI1vrccS1GoXMX07HSFF1bRCNE17PfAn12QQs91US35J2fs4Ba0n7R081Dqt8l2ONsvP1XxBYI001eT232ZeBCh",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "",
     "kind": "in",
     "name": "To",
     "type": "any"
    },
    {
     "desc": "",
     "kind": "in",
     "name": "Num",
     "type": "coord_num"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Result",
     "type": null
    }
   ],
   "category": "Values",
   "desc": "Multiplies a number or coordinate from another number or coordinate",
   "exec_arg": null,
   "explain": "Multiplies two values and returns the result.",
   "icon": "icons/skin__Icons__Special__Commands__Mul Numbers.png",
   "id": "mul",
   "name": "Multiply",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Value to check",
     "kind": "in",
     "name": "Value",
     "type": null
    },
    {
     "desc": "Max value to get percentage of",
     "kind": "in",
     "name": "Max Value",
     "type": null
    },
    {
     "desc": "Percent",
     "kind": "out",
     "name": "Number",
     "type": null
    }
   ],
   "category": "Values",
   "desc": "Calculate the percentage that value is of max value",
   "exec_arg": null,
   "explain": "Calculates a percentage-based value from an input number.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "percent_value",
   "name": "Percent",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "The unit or coordinate to start from (if not use 0,0)",
     "extra": true,
     "kind": "in",
     "name": "Source",
     "type": "coord"
    },
    {
     "desc": "Radius range from source",
     "kind": "in",
     "name": "Range",
     "type": "posnum"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Result",
     "type": null
    }
   ],
   "category": "Values",
   "desc": "Returns a random coordinate from a location within a specified range",
   "exec_arg": null,
   "explain": "Generates a random coordinate within a certain range, which can include inaccessible coordinates.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "random_coordinate",
   "name": "Random Coordinate",
   "node_ui": false,
   "sample": "4n3YxVw80sfebZ3FYilH1mhyfZ1aqqXJ3mEgt61mSlGp1lR1A02pEzn83JGOGx2yjtHI03dj7c393Dme48tMBM0oR9Wf3gYKqo4Ir13P0oIFCO1kWMsT3Fqfg00LjJLm4bI1Jf2giIcU4BzdP64d1urc15VNyW2ReA392sJGaE32eOpU00IptM4J1AVYH",
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "",
     "kind": "in",
     "name": "Min",
     "type": "num"
    },
    {
     "desc": "",
     "kind": "in",
     "name": "Max",
     "type": "num"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Result",
     "type": null
    }
   ],
   "category": "Values",
   "desc": "Returns a random number value between a min and max value",
   "exec_arg": null,
   "explain": "Generates a random number between and including the specified minimum and maximum numbers.",
   "icon": "icons/skin__Icons__Special__Commands__Count Item.png",
   "id": "random_number",
   "name": "Random Number",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Value to Remap",
     "kind": "in",
     "name": "Value",
     "type": null
    },
    {
     "desc": "Low value for input",
     "kind": "in",
     "name": "Input Low",
     "type": null
    },
    {
     "desc": "High value for input",
     "kind": "in",
     "name": "Input High",
     "type": null
    },
    {
     "desc": "Low value for target",
     "kind": "in",
     "name": "Target Low",
     "type": null
    },
    {
     "desc": "High value for target",
     "kind": "in",
     "name": "Target high",
     "type": null
    },
    {
     "desc": "Remapped value",
     "kind": "out",
     "name": "Result",
     "type": null
    }
   ],
   "category": "Values",
   "desc": "Remaps a value between two ranges",
   "exec_arg": null,
   "explain": "Maps a number from one value range to another.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "remap_value",
   "name": "Remap",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [
    "Separate Coordinate"
   ],
   "args": [
    {
     "desc": "",
     "kind": "in",
     "name": "Register",
     "type": "any"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Number",
     "type": null
    },
    {
     "desc": "",
     "extra": true,
     "kind": "out",
     "name": "Target Reference",
     "type": null
    },
    {
     "desc": "",
     "extra": true,
     "kind": "out",
     "name": "Identifier",
     "type": null
    },
    {
     "desc": "",
     "extra": true,
     "kind": "out",
     "name": "X",
     "type": null
    },
    {
     "desc": "",
     "extra": true,
     "kind": "out",
     "name": "Y",
     "type": null
    },
    {
     "desc": "",
     "extra": true,
     "kind": "out",
     "name": "Coordinate",
     "type": null
    },
    {
     "desc": "",
     "extra": true,
     "kind": "out",
     "name": "Data",
     "type": null
    }
   ],
   "category": "Values",
   "desc": "Split a register into separate parameters",
   "exec_arg": null,
   "explain": "Splits a register into its individual parts: Number, identifier, target reference, coordinate x and y.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "separate_register",
   "name": "Separate",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Simulation Tick",
     "kind": "out",
     "name": "Tick",
     "type": null
    }
   ],
   "category": "Values",
   "desc": "Returns the current Simulation Tick",
   "exec_arg": null,
   "explain": "Writes the current simulation tick to <hl>Tick</>.\n\nThe value increases as the map simulation runs and can be used for timers, rate limits, or comparing when something last happened. There are 5 simulation ticks per second.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "simulation_tick",
   "name": "Simulation Tick",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [
    "Sqrt"
   ],
   "args": [
    {
     "desc": "",
     "kind": "in",
     "name": "Num",
     "type": "num"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Result",
     "type": null
    }
   ],
   "category": "Values",
   "desc": "Get the square root of a number",
   "exec_arg": null,
   "explain": "Calculates the integer square root of <hl>Num</> and writes it to <hl>Result</>.\n\nThe result keeps the original register data part and replaces only the numerical part. Negative inputs return the infinite value.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "sqrt",
   "name": "Square Root",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "",
     "kind": "in",
     "name": "From",
     "type": "any"
    },
    {
     "desc": "",
     "kind": "in",
     "name": "Num",
     "type": "coord_num"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Result",
     "type": null
    }
   ],
   "category": "Values",
   "desc": "Subtracts a number or coordinate from another number or coordinate",
   "exec_arg": null,
   "explain": "Subtracts the value in <hl>Num</> from the value in <hl>From</> and stores the result.",
   "icon": "icons/skin__Icons__Special__Commands__Substact Numbers.png",
   "id": "sub",
   "name": "Subtract",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "The unit or coordinate to check for (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Target",
     "type": "coord"
    },
    {
     "desc": "Where to continue if the unit or coordinate is in a valley",
     "kind": "exec",
     "name": "Valley",
     "type": null
    },
    {
     "desc": "Where to continue if the unit or coordinate is on a plateau",
     "kind": "exec",
     "name": "Plateau",
     "type": null
    }
   ],
   "category": "World",
   "desc": "Divert program depending on the altitude at a unit or coordinate",
   "exec_arg": {
    "desc": "No visibility on target",
    "index": 4,
    "name": "No Visibility"
   },
   "explain": "Branches execution based on the altitude at a location.\n\n<img image=\"Main/textures/behaviors/check_altitude.png\"/>\n\nOptional parameter <hl>Target</> can specify a different unit or a specific coordinate to check.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "check_altitude",
   "name": "Check Altitude",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "The unit or coordinate to check for (if not self)",
     "extra": true,
     "kind": "in",
     "name": "Target",
     "type": "coord"
    },
    {
     "desc": "Where to continue if the unit or coordinate is in the blight",
     "kind": "exec",
     "name": "Blight",
     "type": null
    },
    {
     "desc": "Where to continue if the unit or coordinate is outside the blight",
     "kind": "exec",
     "name": "Outside",
     "type": null
    }
   ],
   "category": "World",
   "desc": "Divert program depending on the blightness at a unit or coordinate",
   "exec_arg": {
    "desc": "No visibility on target",
    "index": 4,
    "name": "No Visibility"
   },
   "explain": "Branches execution depending on whether a location is inside the <hl>blight</>.\n\nOptional parameter <hl>Target</> can specify a different unit or a specific coordinate to check.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "check_blight",
   "name": "Check Blight",
   "node_ui": true,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Where to continue if it is nighttime",
     "kind": "exec",
     "name": "Day",
     "type": null
    },
    {
     "desc": "Where to continue if it is daytime",
     "kind": "exec",
     "name": "Night",
     "type": null
    }
   ],
   "category": "World",
   "desc": "Divert program depending on the time of day",
   "exec_arg": null,
   "explain": "Checks whether it is currently day or night in the world.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "is_daynight",
   "name": "Check Day/Night",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Where to continue if it is winter",
     "kind": "exec",
     "name": "Winter",
     "type": null
    },
    {
     "desc": "Where to continue if it is spring",
     "kind": "exec",
     "name": "Spring",
     "type": null
    },
    {
     "desc": "Where to continue if it is summer",
     "kind": "exec",
     "name": "Summer",
     "type": null
    },
    {
     "desc": "Where to continue if it is fall",
     "kind": "exec",
     "name": "Fall",
     "type": null
    }
   ],
   "category": "World",
   "desc": "Divert program depending on season",
   "exec_arg": null,
   "explain": "Returns the current season and diverts logic depending on the season.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "get_season",
   "name": "Check Season",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Target unit considers you an ally",
     "kind": "exec",
     "name": "Ally",
     "type": null
    },
    {
     "desc": "Target unit considers you neutral",
     "kind": "exec",
     "name": "Neutral",
     "type": null
    },
    {
     "desc": "Target unit considers you an enemy",
     "kind": "exec",
     "name": "Enemy",
     "type": null
    },
    {
     "desc": "Target Unit",
     "kind": "in",
     "name": "Unit",
     "type": "entity"
    }
   ],
   "category": "World",
   "desc": "Divert program depending on the trust level of a unit's faction towards you",
   "exec_arg": {
    "desc": "No Unit Passed",
    "index": 1,
    "name": "No Unit"
   },
   "explain": "Returns the trust of the unit passed towards your own faction and diverts logic according to the result.",
   "icon": "icons/skin__Icons__Common__56x56__Question.png",
   "id": "gettrust",
   "name": "Check Trust",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Factions home unit",
     "kind": "out",
     "name": "Result",
     "type": null
    }
   ],
   "category": "World",
   "desc": "Gets the factions home unit",
   "exec_arg": null,
   "explain": "Returns the designated home or base location of the unit.",
   "icon": "icons/skin__Icons__Common__56x56__Question.png",
   "id": "gethome",
   "name": "Get Home",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Resource Node to check",
     "kind": "in",
     "name": "Resource",
     "type": "entity"
    },
    {
     "desc": "",
     "kind": "out",
     "name": "Result",
     "type": null
    }
   ],
   "category": "World",
   "desc": "Gets the amount of resource",
   "exec_arg": null,
   "explain": "Returns the quantity of resource remaining in a resource deposit.",
   "icon": "icons/skin__Icons__Special__Commands__Notify.png",
   "id": "get_resource_num",
   "name": "Get Resource Amount",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Resource Deposit",
     "kind": "in",
     "name": "Resource Deposit",
     "type": "entity"
    },
    {
     "desc": "Resource Type",
     "kind": "out",
     "name": "Resource",
     "type": null
    },
    {
     "desc": "Continue here if it wasn't a resource deposit",
     "kind": "exec",
     "name": "Not Resource",
     "type": null
    }
   ],
   "category": "World",
   "desc": "Gets the resource type from a resource deposit",
   "exec_arg": null,
   "explain": "Returns the resource type from the resource deposit. Diverts logic if the passed variable isn't a resource deposit.",
   "icon": "icons/skin__Icons__Special__Commands__Notify.png",
   "id": "get_resource_item",
   "name": "Get Resource Type",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Stability",
     "kind": "out",
     "name": "Number",
     "type": null
    }
   ],
   "category": "World",
   "desc": "Gets the current world stability",
   "exec_arg": null,
   "explain": "Returns the current world stability as a number.",
   "icon": "icons/skin__Icons__Special__Commands__Compare Values.png",
   "id": "get_stability",
   "name": "Get Stability",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Structure to read the key for",
     "kind": "in",
     "name": "Explorable",
     "type": "entity"
    },
    {
     "desc": "Number key of structure",
     "kind": "out",
     "name": "Key",
     "type": null
    }
   ],
   "category": "World",
   "desc": "Attempts to read the internal key of the unit",
   "exec_arg": null,
   "explain": "Reads a value from a configuration or storage key.",
   "icon": "icons/skin__Icons__Special__Commands__Read Key.png",
   "id": "readkey",
   "name": "Read Key",
   "node_ui": false,
   "sample": null,
   "var_args": false
  },
  {
   "altnames": [],
   "args": [
    {
     "desc": "Explorable to solve",
     "kind": "in",
     "name": "Target",
     "type": "entity"
    },
    {
     "desc": "Missing repair item, scanner component or Unpowered",
     "kind": "out",
     "name": "Missing",
     "type": null
    },
    {
     "desc": "Missing item, component, or power to scan",
     "kind": "exec",
     "name": "Failed",
     "type": null
    }
   ],
   "category": "World",
   "desc": "Attempt to solve an explorable",
   "exec_arg": null,
   "explain": "Will attempt to solve the next item on an unsolved explorable. <hl>Missing</> will contain the required item if failed to solve it. Diverts logic if solving fails.",
   "icon": "icons/skin__Icons__Special__Commands__Drop Items.png",
   "id": "solve",
   "name": "Solve Explorable",
   "node_ui": false,
   "sample": null,
   "var_args": false
  }
 ]
};
