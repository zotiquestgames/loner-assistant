/**
 * Cog & Compass Adventure Tables
 * D66 random tables
 */

export default {
  supplement: {
    id: 'cog-compass-adventure',
    name: 'Cog & Compass Adventure Tables',
    version: '1.0',
    enabled: true
  },

  tables: {
    city_district_encounters: {
      id: 'city_district_encounters',
      name: 'City District Encounters',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Industrial District: Assist workers in a strike against factory owners.', 'Noble Quarter: Attend an extravagant masquerade hosted by aristocrats.', 'Artisan Alley: Help a struggling inventor showcase their latest creation.', 'Waterfront Docks: Investigate smuggling activities along the docks.', 'Market Square: Uncover a black market selling illegal technological artifacts.', 'Mechanical Carnival: Participate in a contest of technological prowess.'],
        ['Scholar\'s Enclave: Solve a puzzle in a hidden library of forgotten lore.', 'Theatre District: Investigate the disappearance of a famous playwright.', 'Sewer Depths: Confront a faction of rebels hiding in the city\'s underbelly.', 'Observatory: Decode mysterious signals from distant weather balloons.', 'Cathedral District: Unravel a conspiracy to overthrow the city\'s leadership.', 'Clockwork Plaza: Defend against a malfunctioning automaton rampage.'],
        ['Pleasure Gardens: Encounter a secret society in pursuit of hedonistic thrills.', 'Engineer\'s Quarter: Solve a mechanical mystery causing strange malfunctions.', 'Refugee Camp: Aid refugees seeking shelter from the ravages of industry.', 'Underground Network: Infiltrate a hidden resistance against the ruling class.', 'Scholarly Debate: Mediate a heated discussion among renowned academics.', 'Smoggy Alleyways: Navigate a labyrinthine maze of smog-choked streets.'],
        ['Sporting Arena: Compete in a high-stakes mechanized gladiator match.', 'Theater of Inventions: Resolve technical malfunctions disrupting performances.', 'Potion Peddler\'s Row: Uncover an illicit operation distributing dangerous chemicals.', 'Abandoned Factory: Confront a rogue automaton wreaking havoc.', 'Historian\'s Guild: Decode a cryptic document that foretells a potential disaster.', 'Engineer\'s Workshop: Prevent a disgruntled inventor from unleashing a dangerous device.'],
        ['Garden Conservatory: Investigate the theft of rare and exotic mechanical plants.', 'Skybridge Heist: Chase down a thief across the precarious city skybridges.', 'Smuggler\'s Hideout: Infiltrate a den of smugglers trafficking illegal machine parts.', 'Clockwork Parade: Protect the city\'s grand clockwork parade from sabotage.', 'Architect\'s Retreat: Seek solutions from master builders hidden within an ancient structure.', 'The Abandoned Spire: Ascend a forgotten tower with industrial secrets waiting to be uncovered.'],
        ['Guild Hall Challenge: Compete in a contest to prove mastery in a guild\'s craft.', 'Haunted Machine Shop: Confront the mechanical remnants of the city\'s industrial accidents.', 'Inventor\'s Convention: Present your own creation among a host of inventors.', 'Towering Factory: Infiltrate an oppressive factory overseen by tyrannical managers.', 'Veiled Auction: Bid on rare mechanical artifacts in a shadowy auction house.', 'Steamway Pursuit: Chase down thieves through the city\'s elaborate steamway system.'],
      ]
    },
    urban_legends_or_rumors: {
      id: 'urban_legends_or_rumors',
      name: 'Urban Legends or Rumors',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Beneath the city, the Whispering Vault is rumored to hold the Mechanical Engineers\' most precious inventions.', 'A hidden network of pneumatic tunnels reportedly connects the city\'s districts, used only by the Clockwork Syndicate.', 'There are whispers that the Clockwork Syndicate plans to pilfer the Mechanical Crown, a symbol of engineering supremacy.', 'During fierce thunderstorms, an eerie airship is said to roam the skies, piloted by a ghostly automaton.', 'Legends tell of the Nomads of the North holding a map that leads to the ancient, mythical City of Gears.', 'The Iron Vanguard\'s leader is said to wield a colossal steam hammer capable of leveling buildings with a single strike.'],
        ['Deep within the Catacombs lies an ancient, enigmatic device, believed to be the first steam engine ever built.', 'The Neo-Industrial League is accused of vanishing workers who oppose their harsh labor policies.', 'In the cathedral district, a cursed automaton is rumored to bring misfortune to those who gaze upon it.', 'The Smogbreakers allegedly know the secret location of a powerful steam engine lost since the Steam Wars.', 'Hidden beneath the Clockwork Citadel is a library containing blueprints of forgotten steam-powered marvels.', 'Sewer legends speak of a mechanical kraken, said to have been built by a mad engineer banished from the city.'],
        ['Sky pirates are rumored to navigate by a secret map leading to the legendary Sky Pirate\'s Cove, a haven of riches.', 'The annual Technological Inventions Exhibition is suspected to be a cover for trading corporate secrets.', 'The iron statues in the garden conservatory reportedly move under the light of the full moon, guarding ancient secrets.', 'The abandoned factory is rumored to be haunted by the spirit of an inventor who met a mysterious end.', 'An underground movement aims to overthrow the iron rule of the Neo-Industrial League.', 'In the engineer\'s quarter, a blueprint for a machine reputed to grant eternal youth is said to be hidden.'],
        ['A hidden compartment in the Theatre District\'s grand chandelier is rumored to hold a rare technological blueprint.', 'The Mystic Scholars claim their complex calculations can predict the rise and fall of steam-powered civilizations.', 'A legendary airship captain, known as the Storm Navigator, is said to have the ability to command the winds.', 'The Waterfront Docks are protected by a submerged ironclad, the creation of a reclusive and possibly insane inventor.', 'Tossing a special coin into the Clockwork Plaza fountain is rumored to activate an ancient mechanical underground passage.', 'Merchants in the Ironclad Bazaar are whispered to trade in rare artifacts stolen from the Mechanical Engineers.'],
        ['Hidden beneath the city, a lost prototype of an extensive mechanical transportation system is rumored to exist.', 'The Cathedral District\'s bishop is said to influence his congregation with a mysterious clockwork amulet.', 'The echoes of a tragic love story are rumored to haunt the pleasure gardens at night.', 'The Galvanists\' Guild has reportedly unlocked a method to revive long-dormant machines to life.', 'A complex mechanical puzzle, designed by the city\'s founder, supposedly guards a vault containing untold riches.', 'An airship constructed from nearly invisible silk is said to be a prototype escaped from a secret military project.'],
        ['The highest spire in the city is rumored to be a portal to a lost realm floating high above the clouds.', 'The Clockwork Syndicate is believed to have acquired designs for a war automaton that could devastate armies.', 'A hidden arsenal of steam-powered weapons from an ancient conflict is said to lie forgotten in the Industrial District.', 'At the Mechanical Carnival, a mechanical oracle reputedly predicts the next big advancements in steam technology with eerie accuracy.', 'The Abandoned Spire is rumored to house experimental boilers that could revolutionize steam power.', 'A covert alliance is desperately seeking the mythical Weather Key, a device said to control the climate itself.'],
      ]
    },
    random_events: {
      id: 'random_events',
      name: 'Random Events',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A massive airship race is announced, attracting daring pilots from all over the world.', 'A sudden smogstorm engulfs the city, causing chaos and hampering visibility for everyone.', 'A group of workers discover a hidden chamber beneath Clockwork Citadel, revealing ancient mechanical blueprints.', 'The Neo-Industrial League hosts an extravagant masquerade ball, with social intrigue and hidden agendas.', 'A malfunctioning automaton wreaks havoc at the Mechanical Foundry, causing chaos among the engineers.', 'A rare celestial event bathes the skies in unusual light, sparking rumors of impending change.'],
        ['The Iron Vanguard launches an all-out assault on a remote settlement, threatening to claim it for themselves.', 'A new type of steam-powered transportation is unveiled, promising to revolutionize travel across the skies.', 'A strange illness spreads among the population, attributed to pollution and poor working conditions.', 'A grand technology exhibition is held, showcasing the latest inventions from all the major factions.', 'A powerful mechanical device is stolen from the Technological Nexus, setting off a series of recovery efforts.', 'An underground resistance movement emerges, seeking to overthrow the ruling engineers and establish equality.'],
        ['Mechanical creatures start behaving erratically, causing disturbances across the land and skies.', 'Clockwork automatons across the city inexplicably malfunction, leading to chaos and confusion.', 'The skies open up, revealing a previously hidden floating island that holds secrets from the past.', 'A mechanical monstrosity created by the Iron Vanguard goes on a rampage, threatening the city\'s safety.', 'The Engineers of the Mechanical Foundry claim to have harnessed steam energy to heal injuries.', 'The Astral Cartographers discover an anomaly in the sky that may lead to an uncharted realm.'],
        ['A series of unexplained explosions rock the Ironclad Bazaar, leading to suspicions of sabotage.', 'The Smogbreakers uncover a conspiracy to control the city\'s smog levels for political gain.', 'The Clockwork Syndicate recruits the protagonists for a heist targeting a heavily guarded government vault.', 'A rare mineral is discovered deep within the city, sparking a rush of prospectors and adventurers.', 'An uprising of disgruntled steamworkers threatens to destabilize the Clockwork Citadel\'s ruling council.', 'A powerful storm disrupts the skies, grounding airships and causing mayhem among the skyfaring factions.'],
        ['The Neo-Industrial League plans an expedition to claim forgotten technology hidden within a dangerous ruin.', 'Unpredictable steam phenomena cause chaotic effects on machines, leading to widespread disruption.', 'A charismatic leader preaches the dawn of a new technological era, gaining a significant following among the populace.', 'A mysterious figure known as the "Mechanical Phantom" starts sabotaging important technological installations.', 'The Iron Vanguard lays siege to a key strategic location, attempting to solidify their dominance in the region.', 'The protagonist receives a coded message that leads them to a hidden underground resistance against the factions.'],
        ['A valuable mechanical core is stolen from the Technological Nexus, threatening to destabilize city operations.', 'The Clockwork Citadel\'s Council of Engineers unveils a revolutionary technology that could reshape societal dynamics.', 'A series of mysterious disappearances occur in the Ironclad Bazaar, pointing towards a sinister conspiracy.', 'The Smogbreakers discover a hidden underground network of tunnels that could hold the key to their cause.', 'Clockwork automatons suddenly gain self-awareness and act on their own will, challenging the nature of their existence.', 'A catastrophic explosion rocks the Mechanical Foundry, causing widespread damage and disrupting industrial operations.'],
      ]
    },
    airship_encounters: {
      id: 'airship_encounters',
      name: 'Airship Encounters',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Aerial Battle: Witness a clash between rival airship fleets.', 'Sky Pirates: Encounter a crew of ruthless sky pirates attempting a raid.', 'Weather Front: Navigate through a treacherous storm.', 'Stowaway: Discover an unexpected passenger hiding aboard the airship.', 'Engine Malfunction: The airship\'s engines sputter, causing turbulence.', 'Celestial Phenomenon: Witness a breathtaking display of natural lights.'],
        ['Skyward Obstacle: Navigate around a floating island or massive cloud.', 'Lost Airship: Encounter a damaged airship drifting aimlessly.', 'Airborne Market: Stumble upon a floating bazaar of traders and merchants.', 'Aerial Espionage: Uncover a plot involving spies on a neighboring airship.', 'Mechanical Failure: Help a stranded airship crew repair their vessel.', 'Skyward Herd: Avoid a flock of migratory flying creatures.'],
        ['Cloudship Nomads: Meet a group of nomads who live aboard cloudships.', 'Skyport Landing: Dock at a bustling airship port, encountering customs officials and traders.', 'Resonance Flare: Experience a surge in steam power due to a rare atmospheric condition.', 'Aerial Courier: Intercept a messenger airship delivering important news.', 'Navigational Challenge: Follow a complex route marked by beacons through a maze of air currents.', 'Airship Sabotage: Discover a sabotage attempt targeting your airship.'],
        ['Skyrace Challenge: Participate in an impromptu sky race with other airships.', 'High Altitude Wildlife: Observe rare birds or flying creatures adapted to high altitudes.', 'Floating Workshop: Encounter an inventor\'s airship, brimming with bizarre gadgets.', 'Fuel Shortage: Scramble to find a coaling station before your reserves run out.', 'Emergency Landing: Perform an emergency landing on a remote mooring field or sky island.', 'Engine Overheat: Deal with an overheating engine while navigating dangerous territory.'],
        ['Industrial Espionage: Catch industrial spies trying to steal your airship designs.', 'Skyship Graveyard: Discover a hidden graveyard of abandoned airships.', 'Atmospheric Anomaly: Navigate through strange atmospheric phenomena affecting your instruments.', 'Sky Sanctuary: Encounter a secluded temple floating in the sky, offering sanctuary.', 'Research Vessel: Meet a team of scientists conducting experiments in the upper atmosphere.', 'Storm Chasers: Join a crew of adventurers tracking powerful storms for research.'],
        ['Silent Zone: Enter a zone where all sound is mysteriously dampened.', 'Cloud Mining: Interact with miners extracting minerals from floating rock formations.', 'Celestial Alignment: Witness a rare celestial alignment offering unique navigational opportunities.', 'Midnight Regatta: Participate in a secretive airship race under moonlight.', 'Skyborne Feast: Be invited to a lavish banquet held on a luxury airship.', 'Cosmic Event: Experience a once-in-a-lifetime astronomical event visible from high altitudes.'],
      ]
    },
    steamboat_encounters: {
      id: 'steamboat_encounters',
      name: 'Steamboat Encounters',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Gang Clash: Witness a confrontation between rival steamboat gangs.', 'Clockwork Thieves: Encounter a group of automata attempting a heist.', 'Magnetic Storm: Navigate a stretch where compasses spin and gauges lie.', 'Stowaway Automaton: Discover a runaway automaton hiding aboard your vessel.', 'Valve Failure: A cracked valve cripples your steamboat.', 'Clear Aether: Rare calm air carries sound and light for miles, and your lookouts miss nothing.'],
        ['Obstacle Course: Navigate a treacherous area filled with mechanical debris.', 'Abandoned Vessel: Find a deserted steamboat in disrepair.', 'Mobile Market: Stumble upon a caravan of automata trading parts.', 'Clockwork Espionage: Uncover a clockwork spy recording your movements.', 'Assistance Required: Aid a malfunctioning steamboat on your path.', 'Swarm Avoidance: Dodge a swarm of miniature spying automata.'],
        ['Nomadic Tinkers: Encounter a group of nomadic engineers traveling with mobile workshops.', 'Automaton Station: Arrive at a busy hub where automata are docked and maintained.', 'Pressure Surge: A sudden rise in pressure drives your steamboat at reckless speed.', 'Message Carrier: Intercept an automaton carrying urgent news across the city.', 'Navigational Puzzle: Solve a complex routing challenge through congested urban canals.', 'Sabotage Discovery: Find that someone has tampered with your steamboat.'],
        ['Race Challenge: Engage in a speed contest with other high-performance steamboats.', 'Wildlife Observation: Observe mechanical creatures in their natural habitat, perhaps collecting sketches or samples.', 'Inventor\'s Field Test: Meet an eccentric inventor testing out new automaton designs in the field.', 'Fuel Hunt: Search for a rare type of fuel needed for your steamboat\'s operation.', 'Emergency Repairs: Conduct urgent repairs in a hazardous location.', 'Overheating Issue: Manage overheating issues during a critical moment of your journey.'],
        ['Design Theft: Thwart thieves attempting to steal your steamboat\'s blueprints.', 'Junkyard Secrets: Explore a vast steamboat junkyard looking for valuable parts.', 'Atmospheric Disturbances: Adapt to unexpected changes in weather affecting your steamboat\'s performance.', 'Secluded Workshop: Find a hidden workshop offering upgrades and repairs.', 'Experimental Tests: Assist scientists testing new steamboat capabilities.', 'Storm Navigation: Pilot your steamboat through a hazardous mechanical storm.'],
        ['Silence Field: Enter an area where whistles, bells and telegraphs all fall silent.', 'Resource Extraction: Work alongside mining automata extracting rare minerals.', 'Astronomical Phenomenon: Observe a rare celestial event that sends every compass and gauge astray.', 'Night Operation: Conduct a covert operation under the cover of darkness.', 'Gala Event: Attend a high-profile gathering featuring advanced automata.', 'Aetheric Pulse: A rare pulse in the aether makes the metal of your steamboat hum and glow.'],
      ]
    },
    land_encounters: {
      id: 'land_encounters',
      name: 'Land Encounters',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Bandit Ambush: Encounter a group of highwaymen on a deserted road.', 'Mechanical Failure: Your vehicle breaks down in an unknown area.', 'Road Blockade: Navigate through a blockade set up by local militia.', 'Wayfarer: Pick up a mysterious traveler with hidden talents.', 'Landmark Discovery: Find an ancient, forgotten monument.', 'Foggy Passage: Drive through a dense, disorienting fog.'],
        ['Bridge Toll: Pay a toll to cross a heavily guarded bridge.', 'Abandoned Vehicle: Come across a deserted steam wagon with supplies.', 'Traveling Circus: Encounter a colorful, traveling circus with a dark secret.', 'Engine Overheat: Manage an overheating engine in the middle of your journey.', 'Detour: Forced to take a long detour due to unexpected road closure.', 'Animal Crossing: A herd of mechanical animals crosses your path.'],
        ['Lost Travelers: Aid lost travelers who offer valuable information in return.', 'Checkpoint: Stop at a military checkpoint that scrutinizes your cargo.', 'Outlaw Hideout: Stumble upon a hidden outlaw camp with a chance to trade.', 'Suspicious Activity: Notice suspicious activity near a vital railway bridge.', 'Market Day: Arrive in a town during their bustling market day.', 'Quicksand Trap: Navigate around a dangerous area of quicksand.'],
        ['Roadside Inn: Stay at a roadside inn that harbors secret meetings.', 'Natural Disaster: Survive a sudden earthquake or mudslide.', 'Repair Workshop: Find a remote workshop that can upgrade your vehicle.', 'Smugglers\' Path: Discover a smugglers\' path that offers a shortcut.', 'Wild Chase: Engage in a high-speed chase with rogue steam cyclists.', 'Ancient Ruins: Explore ancient ruins recently uncovered by a landslide.'],
        ['Resource Cache: Find a hidden cache of fuel and spare parts.', 'Mechanical Beasts: Encounter mechanical beasts protecting their territory.', 'Rebel Camp: Come across a rebel camp that seeks your help.', 'Steam Festival: Take part in a local steam festival with competitions.', 'Salvage Operation: Chance upon a salvage operation in need of assistance.', 'Sealed Casket: Discover a sealed casket left by a previous era\'s inventor.'],
        ['Ghost Town: Enter a town abandoned after a mysterious incident.', 'Hermit Inventor: Meet a hermit inventor who offers to share his quirky inventions.', 'Desert Mirage: Experience mirages that lead to a hidden oasis.', 'Moonlit Path: Navigate a perilous path only visible under moonlight.', 'Cursed Artifact: Find a cursed artifact that affects your vehicle\'s operation.', 'Aurora Steamalis: Witness the rare sight of steam-powered northern lights.'],
      ]
    },
    adventure_hooks: {
      id: 'adventure_hooks',
      name: 'Adventure Hooks',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['The protagonist is tasked with uncovering a spy ring suspected of stealing blueprints for steam-powered weaponry from the city\'s armory.', 'Led by a renowned explorer, you must navigate uncharted territories to claim a newly discovered coal deposit crucial for steam production.', 'Investigate a brutal uprising at a coal mine controlled by the infamous "Black Baron," and decide where your allegiances lie.', 'Engage in complex negotiations with a powerful consortium to secure access to essential steam resources for your faction.', 'Unmask a magician whose charming street performances are a front for sophisticated espionage involving industrial secrets.', 'Infiltrate a notorious bio-mechanical laboratory to expose the unethical treatment of engineered creatures.'],
        ['Develop your own bio-mechanical invention, grappling with the moral implications and potential uses of your creation.', 'Use your expertise in mechanical magic to devise an escape from a trap set by rival engineers in a collapsing factory.', 'Advocate for the rights of sentient automata, challenging societal norms and laws that treat them as mere machines.', 'Delve into reports of an automata rebellion, caught between sympathies for their cause and the threat they pose.', 'Assume the identity of an automaton seeking freedom, exploring personal identity and the fight for self-determination.', 'Serve as a diplomat within the Steam Technology Council, navigating intricate politics to prevent an impending war.'],
        ['Uncover a plot by a hostile nation to sabotage the Council and monopolize a revolutionary new steam weapon.', 'Operate as a freelance agent for the Council, carrying out covert operations to enforce compliance with steam technology treaties.', 'Lead a daring rescue mission to save an airship crew stranded in the perilous fog banks of the Dead Zone.', 'Disrupt a secret meeting of industrial magnates planning to monopolize steam resource distribution.', 'Track down and secure a rare mechanical artifact rumored to be capable of altering the balance of power in the steam industry.', 'Investigate strange atmospheric phenomena caused by a malfunctioning experimental weather machine.'],
        ['Prevent the assassination of a key political figure by intercepting and decoding ciphered messages.', 'Navigate the dangerous terrain and hidden traps of an ancient automaton factory to uncover lost technology.', 'Thwart an espionage attempt aimed at stealing your own designs during a high-profile technology exhibition.', 'Solve the mystery of disappearing workers, revealing a hidden network of underground resistance fighters.', 'Rescue a kidnapped inventor who holds the key to a vital new steam propulsion system.', 'Negotiate a truce between warring factions to secure peace in an area rich in steam minerals.'],
        ['Solve a series of mechanical puzzles left by a previous explorer to find a hidden cache of precious ores.', 'Face off against a rogue automaton in a public duel to prove the superiority of human ingenuity over clockwork reason.', 'Broker a deal between feuding inventors whose technologies could revolutionize or destroy the city\'s infrastructure.', 'Protect a vital coal shipment from bandits and saboteurs on a high-speed rail journey through enemy territory.', 'Unravel the secrets of an ancient steam-powered civilization in a remote and mystical part of the world.', 'Lead a team to extinguish a catastrophic fire in a major industrial complex using experimental steam technology.'],
        ['Commandeer a prototype airship to chase down pirates who have stolen a vital pressure core.', 'Defend your workshop from a relentless assault by mechanical spiders wound to retrieve their creator\'s designs.', 'Coordinate the evacuation of a town threatened by an out-of-control giant boiler about to burst.', 'Investigate the mysterious shutdown of a vital steam conduit that drives every machine in the entire eastern district.', 'Capture and repurpose a flock of clockwork birds that has been terrorizing the local airships.', 'Discover the truth behind a series of explosions that threaten to undermine the city\'s steam distribution network.'],
      ]
    },
    concepts: {
      id: 'concepts',
      name: 'Concepts',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Airship Captain', 'Ingenious Inventor', 'Street Urchin', 'Eccentric Scholar', 'Mysterious Agent', 'Clockwork Spy'],
        ['Sky Pirate', 'Master Tinkerer', 'Detective', 'Socialite', 'Secret Society Operative', 'Automaton Prototype'],
        ['Mechanical Savant', 'Mechanical Engineer', 'Investigative Journalist', 'Factory Worker', 'Underground Revolutionary', 'Steam-Powered Alchemist'],
        ['Aeronautic Explorer', 'Clockwork Artisan', 'Private Investigator', 'Inventor\'s Assistant', 'Saboteur', 'Steam Dynamics Expert'],
        ['Gadgetsmith', 'Steam Mechanic', 'Cipher Expert', 'Aristocrat', 'Underground Informant', 'Airship Engineer'],
        ['Sky Smuggler', 'Renowned Inventor', 'Steam-Age Detective', 'Noble Outcast', 'Saboteur\'s Accomplice', 'Industrial Innovator'],
      ]
    },
    skills: {
      id: 'skills',
      name: 'Skills',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Piloting', 'Engineering', 'Stealth', 'Diplomacy', 'Espionage', 'Steam Amplification'],
        ['Gunmanship', 'Invention', 'Pressure Calibration', 'Etiquette', 'Sabotage', 'Steam Control'],
        ['Survival', 'Mechanical Repair', 'Deduction', 'Persuasion', 'Codebreaking', 'Steam Manipulation'],
        ['Navigation', 'Clockwork Crafting', 'Observation', 'Seduction', 'Infiltration', 'Steam Resonance'],
        ['Acrobatics', 'Mechanical Lore', 'Research', 'Society Connections', 'Disguise', 'Steam Channeling'],
        ['Aerial Maneuvers', 'Automaton Design', 'Forensics', 'Public Speaking', 'Deception', 'Steam Augmentation'],
      ]
    },
    frailties: {
      id: 'frailties',
      name: 'Frailties',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Fear of Heights', 'Clockwork Obsession', 'Mechanical Visions', 'Memory Loss', 'Easily Distracted', 'Fear of Clocks'],
        ['Fear of Disassembly', 'Mechanical Malfunction', 'Chronic Respiratory Illness', 'Mechanophobia', 'Aversion to New Fashions', 'Chronic Nostalgia'],
        ['Impaired Decision-Making', 'Risky Gambler', 'Gullibility', 'Industrial Allergy', 'Uncontrolled Tinkering', 'Mismatched Limbs'],
        ['Impulsive Behavior', 'Abandonment Issues', 'Speech Impediment', 'Self-Doubt', 'Aversion to Fire', 'Impaired Smell'],
        ['Tendency to Faint', 'Inability to Keep Secrets', 'Insomnia', 'Paranoia', 'Crippling Guilt', 'Impaired Hearing'],
        ['Haunted by an Automaton', 'Weak Nerves', 'Fear of Rejection', 'Perpetual Cynicism', 'Obsessive Need for Order', 'Dread of Contagion'],
      ]
    },
    gear: {
      id: 'gear',
      name: 'Gear',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Tesla Rifle', 'Steam-Powered Arm', 'Toolbelt', 'Monocle', 'Revolver', 'Grappling Hook'],
        ['Airship Model', 'Gadgetry Kit', 'Mechanical Pet', 'Wrist-mounted Dart', 'Cipher Ring', 'Steam Focus'],
        ['Zeppelin Map', 'Steam Rocket Pack', 'Spyglass', 'Codebook', 'Automaton Companion', 'Steam Conduit'],
        ['Smoke Bombs', 'Pocket Watch', 'Engineer\'s Codex', 'Walking Stick', 'Gas Mask', 'Voltaic Battery'],
        ['Aether Compass', 'Gear Gauntlet', 'Notebook', 'Fine Attire', 'Disguise Kit', 'Steam Booster'],
        ['Clockwork Automaton', 'Shadow Cloak', 'Mechanical Limb', 'Detonator', 'Concealed Holster', 'Leyden Jar'],
      ]
    },
    female_names: {
      id: 'female_names',
      name: 'Female Names',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Amelia', 'Clara', 'Isabella', 'Penelope', 'Victoria', 'Evelyn'],
        ['Ada', 'Eliza', 'Matilda', 'Beatrice', 'Lillian', 'Genevieve'],
        ['Sophia', 'Josephine', 'Arabella', 'Prudence', 'Winifred', 'Imogen'],
        ['Octavia', 'Millicent', 'Rosalind', 'Adeline', 'Cecilia', 'Seraphina'],
        ['Evangeline', 'Ophelia', 'Felicity', 'Gwendolyn', 'Rosamund', 'Vivienne'],
        ['Theodora', 'Harriet', 'Philomena', 'Clementine', 'Georgiana', 'Cordelia'],
      ]
    },
    male_names: {
      id: 'male_names',
      name: 'Male Names',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Nathaniel', 'Ezekiel', 'Thaddeus', 'Archibald', 'Theodore', 'Benedict'],
        ['Ignatius', 'Percival', 'Bartholomew', 'Leopold', 'Reginald', 'Octavius'],
        ['Horatio', 'Phineas', 'Cornelius', 'Montgomery', 'Atticus', 'Maximilian'],
        ['Alaric', 'Barnaby', 'Casimir', 'Edmund', 'Sylvester', 'Fletcher'],
        ['Oswald', 'Wallace', 'Linus', 'Rupert', 'Alistair', 'Lysander'],
        ['Ambrose', 'Erasmus', 'Remington', 'Silas', 'Jasper', 'Augustus'],
      ]
    },
    surnames: {
      id: 'surnames',
      name: 'Surnames',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Thorne', 'Ironsmith', 'Pendleton', 'Gearhart', 'Cogsworth', 'Brasswick'],
        ['Steamson', 'Whitlock', 'Wraithborne', 'Blackthorn', 'Copperfield', 'Gearwright'],
        ['Ironclad', 'Windermere', 'Clockwright', 'Stoker', 'Redforge', 'Gearspring'],
        ['Cogswell', 'Thornfield', 'Brassington', 'Steelgrave', 'Hightower', 'Gearsmith'],
        ['Steamwell', 'Clockburn', 'Ironhaven', 'Steamwhisper', 'Gearstone', 'Brassfield'],
        ['Blacksmith', 'Ashford', 'Pendulum', 'Ironwright', 'Copperhill', 'Windforge'],
      ]
    },
    nicknames: {
      id: 'nicknames',
      name: 'Nicknames',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Cogmaster', 'Bolt', 'Steamwright', 'Irons', 'Gearhead', 'Piston'],
        ['Smokestack', 'Rivet', 'Flywheel', 'Spark', 'Boiler', 'Coalfoot'],
        ['Brasshand', 'The Tinkerer', 'Volt', 'Widget', 'Fuse', 'Steambeard'],
        ['Clockwork', 'Sprocket', 'Copperpot', 'Crankshaft', 'Valve', 'Locomotive'],
        ['Steamsmith', 'Oilcan', 'Gasket', 'Springheel', 'Ironclad', 'Treadturner'],
        ['The Mechanist', 'Aether', 'Pressure', 'Blacksmoke', 'Dynamo', 'Piston Pete'],
      ]
    },
    cogwork_familiar_traits_concepts: {
      id: 'cogwork_familiar_traits_concepts',
      name: 'Cogwork Familiar Traits: Concepts',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Clockwork Cat', 'Sentinel Owl', 'Scout Mouse', 'Guard Dog', 'Messenger Raven', 'Watcher Spider'],
        ['Steam Serpent', 'Mechanical Hawk', 'Scouting Rabbit', 'Battle Badger', 'Signal Fox', 'Illuminator Firefly'],
        ['Gearwork Horse', 'Loadbearing Beetle', 'Surveyor Squirrel', 'Protector Panther', 'Helper Monkey', 'Guide Parrot'],
        ['Locomotive Lynx', 'River Explorer Fish', 'Treasure Tracker Magpie', 'Combat Crab', 'Informant Bat', 'Constructor Beaver'],
        ['Miner Mole', 'Pathfinder Pigeon', 'Navigator Nightingale', 'Sentinel Swan', 'Courier Cheetah', 'Lookout Rooster'],
        ['Explorer Elephant', 'Heavy-Duty Tortoise', 'Climber Chameleon', 'Spy Seal', 'Alert Albatross', 'Maintenance Meerkat'],
      ]
    },
    cogwork_familiar_traits_skills: {
      id: 'cogwork_familiar_traits_skills',
      name: 'Cogwork Familiar Traits: Skills',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Keen Eyes', 'Night Vision', 'Keen Ears', 'Keen Nose', 'Burst of Speed', 'Heightened Reflexes'],
        ['Silent Movement', 'High Altitude Flight', 'Rapid Burrowing', 'Strong Defense', 'Far-Carrying Signal', 'Illumination'],
        ['Load Carrying', 'Sure Footing', 'Swift Scouting', 'Protective Alert', 'Intricate Manipulation', 'Vocal Mimicry'],
        ['Fast Recovery', 'Water Navigation', 'Item Retrieval', 'Crowd Control', 'Prowling', 'Construction Assistance'],
        ['Deep Earth Navigation', 'City Navigation', 'Air Navigation', 'River Watch', 'Urgent Messages', 'Detailed Mapping'],
        ['Heavy Lifting', 'Weatherproof', 'Camouflage', 'Cold Endurance', 'Storm Endurance', 'Self-Mending'],
      ]
    },
    cogwork_familiar_traits_frailties: {
      id: 'cogwork_familiar_traits_frailties',
      name: 'Cogwork Familiar Traits: Frailties',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Overheating', 'Noise Sensitivity', 'Shuns Daylight', 'Moisture Damage', 'Short Mainspring', 'Fragile Mechanics'],
        ['Hungry Boiler', 'Limited Range', 'Frequent Maintenance', 'Slow When Cold', 'Disturbed by Magnets', 'Sticking Whistle'],
        ['Rusting', 'Cold Intolerance', 'Dust Susceptibility', 'Dazzled by Lamps', 'Fragile Exterior', 'Limited Mobility'],
        ['Component Wear', 'Needs Daily Winding', 'Garbled Signals', 'Risk of Bursting', 'Slow to Restart', 'Navigation Errors'],
        ['Maintenance Intensive', 'Easily Tampered With', 'Easily Dented', 'Startled by Crowds', 'Worn Memory Cylinder', 'Takes Orders Literally'],
        ['Fuel Dependency', 'Needs a Warm Berth', 'Dreads Lightning', 'Balance Issues', 'Structural Weakness', 'Sensitive to Weather'],
      ]
    },
    cogwork_familiar_traits_gear: {
      id: 'cogwork_familiar_traits_gear',
      name: 'Cogwork Familiar Traits: Gear',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Magnifying Lenses', 'Lampblack Coating', 'Ear Trumpets', 'Scent Bellows', 'Spring Joints', 'Hair-Trigger Springs'],
        ['Speaking Tube', 'Folding Wings', 'Burrowing Gear', 'Hidden Spines', 'Signal Whistle', 'Bull\'s-Eye Lantern'],
        ['Carrying Harness', 'All-Terrain Treads', 'Surveyor\'s Chain', 'Shock Absorbers', 'Tool Attachments', 'Phonograph Voice'],
        ['Repair Kits', 'Waterproof Covers', 'Retrieval Magnets', 'Steam Jets', 'Painted Skins', 'Building Tools'],
        ['Compass and Charts', 'Rooftop Hooks', 'Rudder Tail', 'Paddle Screw', 'Signal Flares', 'Pantograph Mapper'],
        ['Heavy-Duty Cables', 'Oilskin Jacket', 'Patchwork Disguise', 'Ice Chains', 'Storm Shields', 'Pressure Gauges'],
      ]
    },
    airship_traits_concepts: {
      id: 'airship_traits_concepts',
      name: 'Airship Traits: Concepts',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Trade Schooner', 'Arctic Explorer', 'Royal Vessel', 'Floating Laboratory', 'Pirate Skiff', 'Silent Scout'],
        ['Cargo Freighter', 'Storm Chaser', 'Diplomatic Yacht', 'Smuggler\'s Clipper', 'Gunship Cruiser', 'Research Vessel'],
        ['Luxury Liner', 'Icebreaker', 'Spymaster\'s Zeppelin', 'Prison Transport', 'Battle Frigate', 'Weather Monitor'],
        ['Medical Frigate', 'High-Altitude Surveyor', 'Cultural Envoy', 'Treasure Hunter', 'Patrol Airship', 'Mining Platform'],
        ['Entertainment Palace', 'Disaster Relief Carrier', 'Propaganda Balloon', 'Salvage Vessel', 'Mercenary Carrier', 'Scientific Expedition'],
        ['Mobile Fortress', 'Wilderness Explorer', 'Royal Guard Airship', 'Transport Behemoth', 'Rebel Command Ship', 'Upper-Sky Sounder'],
      ]
    },
    airship_traits_skills: {
      id: 'airship_traits_skills',
      name: 'Airship Traits: Skills',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Expert Navigation', 'Weather Resistance', 'Diplomatic Suites', 'Advanced Alchemy Labs', 'Cannon Arrays', 'Cloud Concealment'],
        ['Heavy Cargo Lifting', 'Storm Navigation', 'Espionage Equipment', 'Smuggling Compartments', 'Armored Hull', 'Long-Range Lookouts'],
        ['Luxury Amenities', 'Ice-Cutting Hull', 'Ciphered Messages', 'Prisoner Cells', 'Broadside Cannons', 'Atmospheric Study'],
        ['Medical Facilities', 'High-Altitude Climbing', 'Cultural Exhibits', 'Treasure Divining', 'Patrol Watch', 'Ore Extraction'],
        ['Stage Shows', 'Swift Rescue', 'Leaflet Drops', 'Deep Sea Recovery Gear', 'Mercenary Quarters', 'Experimental Labs'],
        ['Siege Weapons', 'Wilderness Survival Kits', 'Elite Guard Quarters', 'Massive Storage', 'Command Bridge', 'Heliograph Signaling'],
      ]
    },
    airship_traits_frailties: {
      id: 'airship_traits_frailties',
      name: 'Airship Traits: Frailties',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Low Fuel Efficiency', 'Vulnerable to Ice', 'Conspicuous Target', 'Sensitive Equipment', 'Fire Hazard', 'Heavy Smoke Trail'],
        ['Slow Speed', 'Limited Maneuverability in Storms', 'Known to Diplomats', 'Contraband Risk', 'High Maintenance', 'Faulty Gauges'],
        ['Attracts Pirates', 'Freezes Easily', 'Eavesdroppers Aboard', 'Jailbreak Risk', 'Loud Engines', 'Weather Sensitive'],
        ['Frequent Malfunctions', 'High Fuel Consumption', 'Cultural Blunders', 'Treasure Hunter Rivalry', 'Target for Patrols', 'Rock Debris Damage'],
        ['Popular Target for Thieves', 'Slow to Respond', 'Monitored by Authorities', 'High Salvage Costs', 'Prone to Mercenary Mutiny', 'Experimental Malfunctions'],
        ['Siege Weapon Recoil', 'Struggles in Wilderness', 'Known Royal Allegiance', 'Overloaded Weight Capacity', 'Rebellious Crew', 'Lost Signals'],
      ]
    },
    airship_traits_gear: {
      id: 'airship_traits_gear',
      name: 'Airship Traits: Gear',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Advanced Compass', 'Reinforced Hull', 'Diplomatic Codes', 'Alchemical Labs', 'Mounted Cannons', 'Smoke-Screen Vents'],
        ['Heavy-Duty Cranes', 'Storm Shields', 'Embassy Quarters', 'Hidden Compartments', 'Ironclad Sides', 'Great Telescope'],
        ['Opulent Decor', 'Heated Outer Shell', 'Cipher Telegraph', 'Secure Holding Cells', 'Clockwork Turrets', 'Weather Instruments'],
        ['Hospital Bay', 'Oxygen Tanks', 'Cultural Artifacts', 'Diving Bells', 'Acoustic Horns', 'Steam Drills'],
        ['Theater Stage', 'Relief Supplies', 'Speaking Trumpets', 'Salvage Automata', 'Mercenary Armory', 'Research Cabins'],
        ['Fortified Bridge', 'Rugged Terrain Kits', 'Royal Sigils', 'Massive Cargo Holds', 'Strategic War Room', 'Lightning Mast'],
      ]
    },
    steamboat_traits_concepts: {
      id: 'steamboat_traits_concepts',
      name: 'Steamboat Traits: Concepts',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['River Trader', 'Coastal Freighter', 'Pleasure Cruiser', 'Industrial Tug', 'Exploration Vessel', 'Smuggler\'s Runner'],
        ['Fishing Trawler', 'Luxury Yacht', 'Scientific Surveyor', 'Icebreaker', 'Patrol Boat', 'Floating Market'],
        ['Ore Transport', 'River Casino', 'Weather Ship', 'Naval Gunboat', 'Research Vessel', 'Refugee Carrier'],
        ['Whaling Ship', 'Diplomatic Envoy', 'Underwater Salvager', 'Hospital Ship', 'Pirate Skiff', 'Dynamo Barge'],
        ['Amphibious Carrier', 'Cultural Gallery', 'Night Scout', 'Prison Barge', 'Treasure Hunter', 'Disaster Relief'],
        ['Armored Warship', 'Royal Barge', 'Myth Hunter', 'Deep Sea Miner', 'Rebel Base', 'Mobile Fortress'],
      ]
    },
    steamboat_traits_skills: {
      id: 'steamboat_traits_skills',
      name: 'Steamboat Traits: Skills',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Efficient Navigation', 'Coastal Mastery', 'Ballroom and Stage', 'Heavy Lifting', 'Expert Sounding', 'Stealth Navigation'],
        ['Deep Sea Fishing', 'Opulent Comfort', 'River Surveying', 'Ice Navigation', 'Rapid Response', 'Vendor Stalls'],
        ['Bulk Cargo Handling', 'Gaming Tables', 'Weather Forecasting', 'Cannonade', 'Diving Support', 'Refugee Shelter'],
        ['Whaling Harpoons', 'Diplomatic Receptions', 'Salvage Operations', 'Surgical Care', 'Boarding Tactics', 'Power Generation'],
        ['Amphibious Operation', 'Art Exhibits', 'Silent Running', 'Prisoner Transport', 'Artifact Retrieval', 'Rescue Work'],
        ['Fortified Hull', 'Royal Quarters', 'Mythical Equipment', 'Drilling Rigs', 'Covert Operations', 'Siege Weapons'],
      ]
    },
    steamboat_traits_frailties: {
      id: 'steamboat_traits_frailties',
      name: 'Steamboat Traits: Frailties',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Prone to Silting', 'Hull Corrosion', 'High Maintenance', 'Slow Speed', 'Heavy Smoke Trail', 'Lightly Armored'],
        ['Fuel Hog', 'Overly Luxurious', 'Sensitive Instruments', 'Vulnerable to Ice', 'Limited Weaponry', 'Crowded Deck'],
        ['Heavy Draft', 'Gambling Debts', 'Weather Dependent', 'Target for Pirates', 'Submersible Risk', 'Insufficient Lifeboats'],
        ['Old Equipment', 'Political Target', 'Salvage Malfunctions', 'Contagion Risk', 'Easy to Board', 'Leaking Boiler'],
        ['Low Bridge Clearance', 'Cultural Clashes', 'Deafening Engines', 'Fire Risk', 'Treasure Obsession', 'Rescue Delays'],
        ['High Profile', 'Royal Scrutiny', 'Creature Attraction', 'Depth Limited', 'Rebel Target', 'Bombardment Risk'],
      ]
    },
    steamboat_traits_gear: {
      id: 'steamboat_traits_gear',
      name: 'Steamboat Traits: Gear',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Advanced Maps', 'Stabilized Hull', 'Theater Machinery', 'Industrial Cranes', 'Depth Sounders', 'Smoke Screens'],
        ['Fishing Nets', 'Plush Furnishings', 'Water Gauges', 'Icebreaker Bow', 'Water Cannons', 'Floating Stalls'],
        ['Ore Bins', 'Roulette Wheels', 'Barometers', 'Mounted Guns', 'Laboratory Cabins', 'Folding Bunks'],
        ['Harpoon Launchers', 'Embassy Suites', 'Diving Gear', 'Hospital Wards', 'Grappling Hooks', 'Turbines'],
        ['Amphibious Treads', 'Art Galleries', 'Muffled Paddles', 'Prison Cells', 'Treasure Scopes', 'Medicine Chests'],
        ['Reinforced Armor', 'Opulent Quarters', 'Mythical Relics', 'Mining Dredges', 'Hidden Compartments', 'Heavy Artillery'],
      ]
    },
  }
};
