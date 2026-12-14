/**
 * Lost Worlds Adventure Tables
 * D66 random tables
 */

export default {
  supplement: {
    id: 'lost-worlds-adventure',
    name: 'Lost Worlds Adventure Tables',
    version: '1.0',
    enabled: true
  },

  tables: {
    concepts: {
      id: 'concepts',
      name: 'Concepts',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Disgraced Paleontologist', 'Stranded Aviatrix', 'Cashiered Colonel', 'Runaway Heiress', 'Muckraking Reporter', 'Veteran River Pilot'],
        ['Obsessed Cartographer', 'Aging Big-Game Hunter', 'Lapsed Missionary', 'Radium Prospector', 'Newsreel Cameraman', 'Shipwrecked Sailor'],
        ['Gentleman Naturalist', 'Expedition Physician', 'Rogue Archaeologist', 'Hollow-Earth Crank', 'Tramp Steamer Captain', 'Circus Animal Trainer'],
        ['Exiled Lost-Race Princess', 'Returned Captive', 'Gatekeeper\'s Heir', 'Mountain Guide', 'Spiritualist Medium', 'Bush Pilot'],
        ['Blacklisted Mining Engineer', 'Museum Collector', 'Deserted Legionnaire', 'Polar Veteran', 'Cryptic Linguist', 'Plateau-Born Foundling'],
        ['Lost-Race Envoy', 'Stowaway Kid', 'Failed Novelist', 'Fugitive Scientist', 'Last Survivor', 'Time-Lost Soldier'],
      ]
    },
    skills: {
      id: 'skills',
      name: 'Skills',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Fossil Reading', 'Bush Flying', 'Rope and Piton Climbing', 'Elephant-Gun Marksmanship', 'Reading Old Maps', 'Dead Languages'],
        ['Field Surgery', 'Tracking Big Game', 'Cave Diving', 'Bluffing Officials', 'Haggling in Six Languages', 'Taxidermy'],
        ['Rigging Dynamite', 'Sketching Specimens', 'Wireless Repair', 'Navigating by Stars', 'Snake Handling', 'River Piloting'],
        ['Commanding Loyalty', 'Living off the Land', 'Reading the Weather', 'Pack-Animal Handling', 'Two-Fisted Brawling', 'Machete Work'],
        ['Opening Ancient Seals', 'First-Contact Parley', 'Flash Photography', 'Dating Rock Strata', 'Reading Saurian Moods', 'Stillness Under Pressure'],
        ['Survey Triangulation', 'Tropical Toxicology', 'Holding Breath Underwater', 'Mesmerism', 'Night Sentry Work', 'Sensing Time-Slips'],
      ]
    },
    frailties: {
      id: 'frailties',
      name: 'Frailties',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Glory Hound', 'Claustrophobic', 'Crippling Vertigo', 'Gambling Debts', 'Old Leg Wound', 'Malaria Relapses'],
        ['Trusts the Wrong People', 'Drinks to Forget', 'Wanted by the Law', 'Condescending Scholar', 'Can\'t Swim', 'Useless Without Spectacles'],
        ['Sworn Enemy of a Rival', 'Soft Heart for Beasts', 'Believes Every Legend', 'Fever Dreams of the Plateau', 'Marked by a Lost-Race Curse', 'Hides a Shameful Past'],
        ['Reckless Courage', 'Backer\'s Leash', 'Won\'t Take a Life', 'Afraid of the Dark', 'Shell Shock', 'Terrible Sense of Direction'],
        ['Must Take a Specimen', 'Honest to a Fault', 'Speaks Before Thinking', 'Radium Burns', 'Promised to Be Home by Spring', 'Stubborn as a Mule'],
        ['Greedy', 'Doubts Own Sanity', 'Visions of Another Age', 'Snob', 'Hates Being Doubted', 'Everyone Back Home Thinks You\'re Dead'],
      ]
    },
    gear: {
      id: 'gear',
      name: 'Gear',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Elephant Gun', 'Webley Revolver', 'Leica with Flash Bulbs', 'Folding Canvas Canoe', 'Flare Pistol', 'Aldis Signal Lamp'],
        ['Portable Wireless Set', 'Grandfather\'s Journal', 'Half a Map', 'Case of Dynamite', 'Brass Theodolite', 'Field Surgeon\'s Bag'],
        ['Climbing Ropes and Pitons', 'Diving Helmet and Pump', 'Gas Mask', 'Carbide Miner\'s Lamp', 'Newsreel Camera', 'Specimen Jars and Formalin'],
        ['Thompson Submachine Gun', 'Letter of Credit', 'Meridian Club Letter of Introduction', 'Sextant and Chronometer', 'Orichalcum Amulet', 'Radium Compass'],
        ['Battered Seaplane', 'Mule Train', 'Bullwhip', 'Snakebite Kit', 'Wind-Up Gramophone', 'Geiger Counter'],
        ['Rope Ladder and Grapnel', 'Tame Pterosaur Chick', 'Lost-Race Phrasebook', 'Hollow-Earth Pamphlet', 'Crate of Untested Repellent', 'Previous Expedition\'s Diary'],
      ]
    },
    female_names: {
      id: 'female_names',
      name: 'Female Names',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Amelia', 'Beatrice', 'Cordelia', 'Diana', 'Eleanor', 'Fiona'],
        ['Genevieve', 'Helena', 'Ingrid', 'Juniper', 'Katherine', 'Lillian'],
        ['Margaret', 'Natasha', 'Olivia', 'Penelope', 'Quinn', 'Rosalind'],
        ['Sylvia', 'Theodora', 'Ursula', 'Violet', 'Winifred', 'Xenia'],
        ['Yasmin', 'Zara', 'Adelaide', 'Bronwyn', 'Celeste', 'Delphine'],
        ['Estella', 'Francesca', 'Gwendolyn', 'Harriet', 'Imogen', 'Jacqueline'],
      ]
    },
    male_names: {
      id: 'male_names',
      name: 'Male Names',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Arthur', 'Benjamin', 'Charles', 'Douglas', 'Edmund', 'Frederick'],
        ['Gregory', 'Harrison', 'Isaac', 'Jasper', 'Kenneth', 'Lawrence'],
        ['Malcolm', 'Nathaniel', 'Oliver', 'Preston', 'Quentin', 'Randolph'],
        ['Sebastian', 'Theodore', 'Ulysses', 'Vincent', 'Wallace', 'Xavier'],
        ['Yves', 'Zachary', 'Alistair', 'Bartholomew', 'Cyrus', 'Desmond'],
        ['Everett', 'Finnegan', 'Gabriel', 'Humphrey', 'Irving', 'Jeremiah'],
      ]
    },
    surnames: {
      id: 'surnames',
      name: 'Surnames',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Blackwood', 'Carver', 'Dalton', 'Everhart', 'Fairfax', 'Grayson'],
        ['Hawthorne', 'Ironwood', 'Kensington', 'Langford', 'Meriwether', 'Northrop'],
        ['Pemberton', 'Quincy', 'Radcliffe', 'Sterling', 'Templeton', 'Underwood'],
        ['Vanderbilt', 'Whitmore', 'Ashford', 'Beaumont', 'Caldwell', 'Drummond'],
        ['Elmsworth', 'Fontaine', 'Gladstone', 'Harrington', 'Ingram', 'Jameson'],
        ['Kingsley', 'Lockwood', 'Montague', 'Newbury', 'Oakley', 'Pritchard'],
      ]
    },
    nicknames: {
      id: 'nicknames',
      name: 'Nicknames',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['The Professor', 'Bones', 'Skip', 'Doc', 'Ace', 'Lucky'],
        ['Hawkeye', 'Tusker', 'Sparks', 'Dusty', 'Ranger', 'Scout'],
        ['The Kid', 'Fossil', 'Flash', 'Compass', 'Dynamite', 'Atlas'],
        ['Two-Guns', 'Tiger', 'Monsoon', 'Pith', 'Flint', 'Granite'],
        ['Whisper', 'Ghost', 'Nomad', 'Cipher', 'Snakebite', 'Mad Jack'],
        ['Lazarus', 'Castaway', 'Wanderer', 'Rex', 'Relic', 'Legend'],
      ]
    },
    why_you_went: {
      id: 'why_you_went',
      name: 'Why You Went',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A fossil the strata call sixty million years old, with the flesh still on it', 'Rescue: the last expedition\'s wireless went silent three months ago', 'Your grandfather\'s journal, dismissed by every learned society in London', 'On the run from the law, the mob, or a spouse; nowhere is further than nowhere', 'A museum\'s standing offer for a living specimen of anything extinct', 'Ruins older than Ur, photographed from the air once and never found again'],
        ['A mining company\'s sealed orders and a radium assay nobody can explain', 'The War Office wants the pass mapped before a foreign power maps it', 'A pilgrimage to a sanctuary named in a text no scholar can place', 'A rival has already sailed; the papers are calling it a race', 'A stranger with a fat envelope wants one relic retrieved, no questions asked', 'The man who ruined you went in two years ago, and you\'re going to find him'],
        ['A wager at the Meridian Club, witnessed and entered in the book', 'Elders at the edge report that the jungle "moves backward" every dry season', 'A cure for the disease killing someone you love, rumored in a prehistoric moss', 'The Geographic Society\'s gold medal, and the lecture tour that comes with it', 'A newsreel contract: film it, and you\'ll never pay for a drink again', 'A sister who walked into the mist and sent one letter back'],
        ['A terminal diagnosis and nothing left to lose', 'Shipwreck, crash, or storm: you didn\'t choose to come', 'A star map carved in basalt that matches no sky over Earth', 'A city of gold; everyone says it\'s a myth, which is encouraging', 'A single blurred photograph you\'ve carried for eleven years', 'A professional rivalry that has become a personal war'],
        ['A foreign expedition\'s ship was seen loading climbing gear and machine guns', 'Somebody has to stop the company before it dynamites the valley', 'A reporter\'s tip: a senator\'s son vanished on a "hunting trip"', 'A routine geological survey that went through the floor of a cave', 'A compass needle that points at one mountain, from anywhere in the province', 'Treasure: the manuscript was decoded over coffee in a Cairo café'],
        ['Proving the histories of the people at the edge, which the universities ignored', 'A wireless signal on no licensed frequency, repeating the same six notes', 'The monastery sent you here instead of giving you answers', 'You came from in there, and you want to go home', 'Your backer has quietly promised your findings to a rival\'s buyer', 'An invitation, written in a script nobody living should know'],
      ]
    },
    last_outposts: {
      id: 'last_outposts',
      name: 'Last Outposts',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Manaus: an opera house built on rubber money, gone to seed, full of guides who lie', 'Iquitos: a river landing where steamers turn back and canoes go on', 'Darjeeling: tea gardens, hill-station gossip, and porters for the high passes', 'Kashgar: a caravanserai where the Silk Road still trades in rumors', 'Port Moresby: mission launches, gold-rush pilots, and the highlands beyond', 'Zanzibar: dhow harbor, spice warehouses, and stories from the great swamps'],
        ['A Congo river station where the steamer comes once a month, if at all', 'Cairo: the bazaar, the museum basement, and the terrace of a very good hotel', 'Punta Arenas: the last coal for ships bound for the southern ice', 'Reykjavík: volcano guides and fishing captains who have seen the steaming lake', 'Tromsø: sealers, polar flyers, and a bar where the maps are drawn on napkins', 'Hobart: whaling station, Antarctic supply depot, and a museum of odd bones'],
        ['Georgetown: the river road toward the tepuis', 'Timbuktu: salt caravans and libraries older than the colonial maps', 'A village below the forbidden passes, where permission matters more than money', 'Singapore: a famous bar, charter seaplanes, and Borneo rumors by the dozen', 'Papeete: schooner captains who know which fog banks to avoid, and why', 'New Orleans: bayou pilots, card sharps, and a man who sells maps of Mu'],
        ['A mission station with one priest and far too many graves', 'A rubber company outpost, abandoned mid-meal', 'A trading post run by a man wanted in three countries', 'A monastery at the snow line with a visitors\' book that goes back to 1200', 'A whaling station with a boiled skeleton nobody can identify', 'A coaling island with a radio mast and a very lonely operator'],
        ['A frontier fort, half garrison and half gaol', 'A pilgrim town where every stall sells relics, and one of them is real', 'A river-mouth village whose headwoman has met every expedition that ever came through', 'A mining camp shipping crates of "ore" under armed guard', 'A seaplane base on a lake that isn\'t on the charts', 'A lighthouse whose keeper logs ships that don\'t exist'],
        ['An oil concession camp full of bored geologists', 'A deserted research station, notebooks still open on the desk', 'A dockside bar in the Dark City where maps change hands for a price', 'A consulate with a vice-consul who handles "certain matters"', 'A circus\'s winter quarters, buying live animals, no questions asked', 'The last expedition\'s base camp, fully stocked, with nobody in it'],
      ]
    },
    rumors_and_leads: {
      id: 'rumors_and_leads',
      name: 'Rumors and Leads',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A drunk sailor swears he saw smoke rising from the middle of the ice', 'A dealer is selling fresh dinosaur teeth by the pound', 'The last expedition\'s guide is alive and hiding in the old quarter', 'A museum\'s newest acquisition is a fake, and the real one was stolen from you', 'Porters won\'t take anyone past the red cliffs this season', 'The Black Sun bought every rifle in town last week'],
        ['A pilot will fly you in, but won\'t land', 'Consolidated is buying the mountain, and everyone on it', 'A woman at the hotel recognizes your grandfather\'s handwriting', 'Something took cattle from the plantation and left three-toed prints', 'A missionary has been translating hymns into a language nobody else speaks', 'The river rose overnight without a drop of rain'],
        ['A child sells carved figurines of animals extinct for millions of years', 'The newspapers have already printed the story of your death', 'Your backer\'s telegram: "PROCEED. TELL NO ONE. TRUST NO ONE."', 'A fortune-teller reads your cards and refuses to take your money', 'A cable from the Meridian Club withdraws your funding', 'The consul warns you, off the record, to leave on the next boat'],
        ['An old hunter has a map tattooed on his back, and he\'s dying', 'Two expeditions went in last year; one came out, with two more members than it took', 'The monks ring their bell for a death every time the volcano smokes', 'A crate in customs is ticking, humming, or breathing', 'Someone is paying the boatmen not to take you', 'A lost-race coin turned up in a card game'],
        ['The last man who came out won\'t speak; he only draws', 'Wireless operators hear a voice at 3 a.m. reading out expedition names', 'Your rival is staying in the same hotel, under an assumed name', 'A local court has already tried and sentenced a pterosaur', 'A bishop wants the expedition to bring back proof of Eden', 'The glacier is retreating, and something in it is standing upright'],
        ['A tailor is sewing clothes in a cut nobody has worn in three thousand years', 'The harbor master has seen your ship\'s name in a log from 1847', 'A gangster from the Dark City has taken an interest in your cargo', 'A scientist offers you a crate of "saurian repellent" that has never been tested', 'The Gatekeepers will meet you, but only if you come unarmed', 'A telegram in your own handwriting, dated next month'],
      ]
    },
    the_way_in: {
      id: 'the_way_in',
      name: 'The Way In',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A hidden gorge revealed only when the mists part at dawn', 'A cave behind a waterfall, its passages descending for miles', 'A mountain pass open only a few weeks each year', 'An underground river navigable only at low water', 'A volcanic crater whose rim hides a valley', 'A dense jungle where compass needles spin uselessly'],
        ['An ice cave in a glacier, with a warm breeze blowing out of it', 'A sinkhole opening into a vast cavern world', 'An island that appears only at certain tides', 'A tunnel beneath abandoned temple ruins', 'A lava tube descending toward the Hollow Earth', 'A passage in a canyon wall, visible only from one exact angle'],
        ['An underground sea reached through a flooded cave', 'A plateau ringed by cliffs nobody has climbed', 'A path that only appears during a solar eclipse', 'A magnetic anomaly that brings down any aeroplane flying over it', 'A mirage that hides a valley in plain sight', 'An ancient lift shaft in a forgotten archaeological site'],
        ['A whirlpool that drags boats into underground currents', 'A stone circle that opens only when the right chant is sung', 'Tree roots forming a natural stairway into the earth', 'A crystal cave whose reflections disguise an opening as solid rock', 'An abandoned mine shaft that breaks into prehistoric caverns', 'A quicksand pit that drops into air-filled chambers below'],
        ['A storm-built sandbar leading, briefly, to an isolated island', 'Volcanic vents with just enough breathable air to pass through', 'An underwater cave that requires holding your breath through the dark', 'A door in the rock that opens to one note from a bone flute', 'A natural stone bridge across an impossible chasm', 'A fog bank a ship must enter at the exact moment of the solstice'],
        ['An Atlantean funicular still hauling cars down the shaft', 'A hot updraft strong enough to lift a glider over the wall', 'A polar sea of warm, open water beyond the pack ice', 'A tunnel marked by glowing fungus', 'A cave whose echoes guide those who know how to listen', 'A crash: you didn\'t find the way in, the way in found your aeroplane'],
      ]
    },
    first_sight: {
      id: 'first_sight',
      name: 'First Sight',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A massive three-toed footprint, impossibly fresh', 'A pterosaur circling above the valley', 'A herd of sauropods grazing among tree ferns', 'A campsite with tools from three different ages of humanity', 'Crystal formations pulsing with inner light', 'Ruins built on principles no architect would recognize'],
        ['Your pocket watch running backward', 'A waterfall flowing up the cliff', 'A jungle glowing with bioluminescent flowers', 'A small, dim sun hanging in a cavern roof', 'Rain falling inside a cave', 'The skeleton of a previous explorer, still holding a pencil'],
        ['A pack of predators using a stick as a lever', 'An ancient machine still humming after millennia', 'A village of people dressed like a Roman fresco', 'A creature that is half one species and half another', 'Ghostly figures reenacting a battle from centuries ago', 'A dragonfly with a wingspan wider than your arms'],
        ['Boulders floating in the air above a magnetic lode', 'Ichthyosaurs breaching in the underground sea', 'Mushrooms the size of oak trees', 'Animals wearing collars of hammered gold', 'A star map on the rock showing constellations nobody knows', 'A mammoth and a sabre-tooth drinking from the same pool, ignoring each other'],
        ['A coelacanth, alive, in a rock pool', 'Houses grown from living coral and vine', 'Crystals singing to each other across the valley', 'A creature that flickers in and out of sight', 'A campfire still burning, abandoned by people who vanished centuries ago', 'A pterosaur carrying a rider'],
        ['A flag of your own nation, planted decades ago', 'Plants that make you dream when you breathe near them', 'An observatory with brass instruments still tracking the stars', 'A cartridge case from a rifle not yet invented', 'Stone giants with raised hands, carved in warning', 'A door leading to a completely different lost world'],
      ]
    },
    lost_world_locations: {
      id: 'lost_world_locations',
      name: 'Lost World Locations',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['The Valley of Giants: sauropod grazing grounds beyond the warning statues', 'The Carnivore Canyons: pack hunter territory', 'The Swamp of First Waters: primordial wetlands', 'The Crystal Caverns of Agartha: underground rainbow realm', 'The Underground Sea: subterranean ocean with its own weather', 'The Mushroom Forest: towering fungal ecosystem'],
        ['The Isle of Eternal Twilight: permanent golden hour, and the last shore of Mu', 'Evolution\'s Laboratory: island of accelerated change', 'The Fractured Isle: many ages side by side', 'The Radium Cities: glowing underground metropolis', 'The Tribe of Echoes: singing cavern civilization', 'The Court of Orichalcum: Atlantis beneath the sea floor'],
        ['The Bone Plains: savanna carpeted with the fossils of a mass extinction', 'The Amber Cliffs: towering resin formations trapping intact specimens', 'The Magnetic Maze: canyon labyrinth where compasses spin uselessly', 'The Thunder Falls: a waterfall of prehistoric scale with a valley behind it', 'The Sunless Lake: underground lake with its own luminous ecosystem', 'The Spore Fields: fungal flatlands venting hallucinogenic clouds'],
        ['The Fossil Beds: a stratum where intact creatures emerge from the rock', 'The Geothermal Gardens: hot springs supporting tropical life at altitude', 'The Echo Gorge: a canyon where a whisper carries for miles', 'The Living Bridge: a stone arch across a gorge, colonized by its own ecosystem', 'The Tar Seeps: a tar pit that preserves, and occasionally releases, its victims', 'The Drift Plateau: a floating landmass reached only by air or rope'],
        ['The Twilight Shore: a beach whose low tides expose drowned ruins', 'The Steaming Caldera: an active crater with a jungle inside', 'The Thorn Labyrinth: a forest so dense no light reaches the ground', 'The White Silence: a salt flat where sound dies within a few feet', 'The Crevasse Network: cracks descending through visible layers of geological time', 'The Bioluminescent Bay: an underground cove glowing with living light'],
        ['The Overhang Colonies: inverted cliffs where creatures nest upside down', 'The Legion Camp: a Roman fort, rebuilt every night for fifteen centuries', 'The Petrified Forest: trees frozen mid-sway by an ancient mineral flood', 'The Temporal Shore: a coast where wreckage from every age washes up', 'The Breeding Ground: a valley guarded by several species working together', 'The Last Valley: so isolated that everything in it is unique'],
      ]
    },
    underground_features: {
      id: 'underground_features',
      name: 'Underground Features',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A cathedral cavern so high it has clouds', 'A forest of crystal formations shaped like trees', 'An underground river flowing uphill', 'Glowing fungal meadows lighting the way', 'A waterfall that falls upward into the dark', 'A chamber where every whisper becomes a roar'],
        ['Magnetic rock that pulls rifles out of hands', 'Mineral veins glowing like constellations', 'An underground sea with its own storms', 'Warm volcanic vents with a jungle around them', 'Ice caverns with frozen specimens in the walls', 'Lava tubes forming a natural road network'],
        ['A chasm too deep for a dropped flare to reach bottom', 'A natural bridge spanning an impossible distance', 'A stalactite forest forming a stone canopy', 'A spring whose water closes wounds overnight', 'Gas pockets burning with steady blue flames', 'A crystal chamber that always points the way to the surface'],
        ['Cave passages that are not where they were yesterday', 'Rock that grows, slowly, like coral', 'A pit where "down" points sideways', 'Floating stone platforms above a glowing lake', 'A canyon whose walls show every age of the Earth', 'A natural amphitheater with perfect acoustics'],
        ['A cave mouth opening onto a different sky', 'A chamber where a lamp burns for days without oil', 'A hall of fallen Atlantean statues', 'A mist-filled gallery where sound comes from nowhere', 'An underground volcano with an island ecosystem around it', 'A crystal labyrinth that throws light into readable maps'],
        ['A lodestone cavern where metal objects float', 'A pocket of thick, ancient air that makes lamps burn brighter', 'A chamber of glowing ore that warms your skin too much', 'An echo corridor that carries voices for miles', 'A gallery where time runs visibly slower', 'A crack in the world\'s floor, breathing'],
      ]
    },
    hazards: {
      id: 'hazards',
      name: 'Hazards',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Poisonous spore clouds from prehistoric plants', 'A magnetic storm scrambling every instrument', 'A time-slip that ages whoever walks through it', 'Sudden altitude sickness on the plateau\'s edge', 'Rapid pressure changes deep underground', 'Crystal resonance that makes ears bleed'],
        ['Volcanic gas pooling in low ground', 'Predatory plants with narcotic pollen', 'Flash floods through the caves without warning', 'An unstable ceiling shedding rock at every sound', 'Glowing organisms that attract predators to your lamp', 'Parasites in the water'],
        ['Temperature swings from tropical to freezing in an hour', 'Oxygen-rich air causing euphoria and bad decisions', 'Mud flats hiding leeches the length of your arm', 'Lightning storms inside a cavern', 'A seam of radioactive ore warming the rocks', 'Quicksand at the edge of a lake'],
        ['A psychic hum from something ancient and asleep', 'Air that seems to speed up the growth of wounds and plants alike', 'A mirage that shows a way that isn\'t there', 'Mist that makes you forget why you came', 'A stretch of path that repeats itself', 'Echoes turned into weapons by the cave\'s shape'],
        ['Ground that heaves and reshapes itself', 'A river full of armored, biting fish', 'An avalanche on the high pass', 'A sinkhole opening under the camp', 'Creature calls so loud they deafen and disorient', 'Venom-spitting nesters defending their ground'],
        ['A swarm of giant insects guarding their host', 'A ceiling shaken loose by a sauropod walking overhead', 'Superheated mud beneath a crust that looks like firm ground', 'Tar that grips boots and doesn\'t let go', 'Undergrowth that closes behind you, cutting off retreat', 'A thick fog in which something is hunting'],
      ]
    },
    beast_behaviors: {
      id: 'beast_behaviors',
      name: 'Beast Behaviors',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Migrating, opening a temporary safe passage', 'Marking territory with scent, song, or scratched trees', 'In breeding season, and aggressive toward everything', 'Two species working together for mutual benefit', 'A feeding frenzy drawing every predator for miles', 'Defending a nesting ground, even the peaceful ones'],
        ['Hibernating, leaving a territory temporarily empty', 'Hunting as a pack with clear roles for each member', 'Displaying to warn intruders off', 'Performing a spectacular mating dance', 'Crossing between two very different environments', 'Maintaining a delicate predator-prey balance you could easily upset'],
        ['Calling to each other across the whole valley', 'Tending a patch of plants like a garden', 'Using tools to reach food', 'Tolerating the Protagonist, for reasons of their own', 'Juveniles investigating the camp out of curiosity', 'An alpha challenge that will reshape the pack'],
        ['Gathering crystals at a particular spot', 'Following magnetic lines across the land', 'Sounding a warning that sends the whole valley silent', 'Mourning a dead member of the herd', 'Arranging stones or bones in patterns', 'Trading food between species'],
        ['Fleeing something before anyone else notices it', 'Moving together as if guided by a single mind', 'Keeping pace with a human rider', 'Following a lost-race herder\'s commands', 'Guarding a sacred site of the lost race', 'Changing visibly from one generation to the next'],
        ['Teaching their young to hunt humans', 'Avoiding a particular area entirely', 'Gathering at the same spot at the same hour every day', 'Living in a symbiosis with an ancient machine', 'Communicating through pulses of light', 'Waiting for something, and watching the sky'],
      ]
    },
    time_lost_anomalies: {
      id: 'time_lost_anomalies',
      name: 'Time-Lost Anomalies',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Watches in the party disagree by hours', 'A scene from centuries ago frozen in place, perfect in every detail', 'Ghostly figures replaying an ancient battle', 'The same hour repeating until something breaks the loop', 'Footprints ahead of you in your own boot size', 'A patch of jungle where everything ages a year in a minute'],
        ['A grove where the old grow young, briefly', 'A tremor felt only in the calendar: everyone loses a day', 'A glimpse of the valley as it will be, burnt and empty', 'Two ages overlapping, with animals from both', 'Hours passing like minutes', 'A night that lasts a week'],
        ['A border in the air between two geological periods', 'A current in the river that carries boats through time', 'A tide of time that comes in and goes out predictably', 'A storm that scatters days out of order', 'Meeting a younger version of your guide', 'An effect appearing before its cause'],
        ['A camp where you arrived tomorrow', 'A standing stone that keeps time steady around it', 'A moment broken into shards you can walk between', 'A path connecting two distant ages', 'A wound in the air that bleeds light', 'A room where time does not pass at all'],
        ['A pool that shows possible futures', 'A cave wall that shows the past, accurately', 'Chronological vertigo: nobody can remember the order of things', 'A sickness among those who linger too long in the anomaly', 'A member of the party the anomalies don\'t seem to touch', 'A lost-race navigator who steers through time by feel'],
        ['A moment crystallized, and something trapped inside it', 'An area where duration is a matter of will', 'Time sickness spreading from one person to another', 'A predator that hunts along the flow of time', 'A creature that lives its life backward', 'The edge of a time-slip big enough to swallow the whole valley'],
      ]
    },
    lost_race_origins: {
      id: 'lost_race_origins',
      name: 'Lost Race Origins',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Atlanteans who fled the sinking', 'Survivors of Mu, carried here on the last ship', 'Lemurians, older than both', 'A Roman legion that marched off the map', 'Norse settlers blown far off course', 'The exiled court of a heretic pharaoh'],
        ['The crew of a treasure fleet that never returned home', 'Neanderthals who never went extinct', 'A band of fugitive crusader knights', 'Highland stone-builders older than any known empire', 'Survivors of a Victorian expedition, three generations on', 'Mutineers and passengers from a ship lost in 1790'],
        ['Horse-lords from the steppe who rode into the mountains and vanished', 'Hyperborean exiles from the far north', 'Evolved reptiles with cities and priesthoods', 'Ape-folk who have developed language and law', 'Carthaginian sailors who went through the pillars and kept going', 'A garrison left behind by Alexander\'s army'],
        ['A caste of Babylonian astronomers', 'Minoans who escaped the eruption of Thera', 'The miners of Ophir, still working the seams', 'A persecuted heretical sect that fled underground', 'The household of a crusader castle, sealed in by a rockfall', 'Ocean navigators who sailed too far south and found land'],
        ['A prince\'s court frozen in a single perfect century', 'Stone-carvers of a civilization with no surviving name', 'A conquistador company that turned mutineer', 'Ice Age mammoth hunters', 'A people with no record anywhere in human history', 'A Victorian utopian commune that got exactly what it wanted'],
        ['Hollow-Earth dwellers who have never seen the sun', 'The glowing, long-lived people of the Radium Cities', 'The Tribe of Echoes', 'The builders of the old machines, now forgetting how they work', 'Castaways from every shipwreck and crash of the last four centuries', 'Humanity\'s cousins, from before the last Ice Age'],
      ]
    },
    lost_race_customs: {
      id: 'lost_race_customs',
      name: 'Lost Race Customs',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A collective that barely recognizes individual names', 'Castes decided by physical adaptations', 'A council that decides everything by consensus, slowly', 'A hereditary monarchy claiming the favor of time itself', 'Ruled by those who can still work the old machines', 'Governed by the eldest, because age is knowledge'],
        ['Status earned by contribution, measured publicly', 'Worshipping ancient machines as gods', 'No formal rulers, and it mostly works', 'A military order preparing for a threat nobody remembers', 'Ruled by whoever controls the crystal or the radium', 'Governed by the strongest telepaths'],
        ['Leadership passes with the turn of the stars', 'A partnership with a prehistoric species, as equals', 'Descended from exiled criminals, and proud of it', 'A society of scholars who value knowledge above survival', 'A warrior culture that honors strength and adaptation', 'Artists seeking perfect harmony with the environment'],
        ['Refugees from many ages living uneasily together', 'City-states at war over scarce resources', 'Nomads following the great herds', 'A religious sect awaiting a prophesied savior (is it you?)', 'A society running an experiment that has lasted centuries', 'A colony descended from a failed expedition'],
        ['Beast-riders who breed and train dinosaurs', 'People who no longer look entirely human', 'Peaceful farmers who have adapted to the local wildlife', 'A starving society that has begun to do terrible things', 'Isolationists who avoid all contact', 'A welcoming people desperate for news of the world outside'],
        ['Xenophobes who kill outsiders on sight', 'A trading hub connecting several lost worlds', 'A dying civilization seeking worthy heirs to its knowledge', 'Immortals watching the ages pass with detached interest', 'Children raised by intelligent prehistoric creatures', 'A people ruled by the dreams of something sleeping beneath them'],
      ]
    },
    lost_race_names: {
      id: 'lost_race_names',
      name: 'Lost-Race Names',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Orun', 'Tessaly', 'Ixarra', 'Vael', 'Mahun', 'Quellan'],
        ['Soryth', 'Andrecca', 'Tahl', 'Imuri', 'Kaelon', 'Nerith'],
        ['Osaric', 'Pheyra', 'Rhun', 'Sathe', 'Ulmenor', 'Azzara'],
        ['Beyl', 'Corriandre', 'Dhaon', 'Esquel', 'Fennareth', 'Ghallu'],
        ['Hesperan', 'Ilyth', 'Jorrun', 'Kessaret', 'Lomai', 'Myrrhen'],
        ['Naxos-Tal', 'Ophrae', 'Pellucar', 'Qeth', 'Rennavar', 'Thallassa'],
      ]
    },
    ruins_of_the_lost_race: {
      id: 'ruins_of_the_lost_race',
      name: 'Ruins of the Lost Race',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A city carved from a single crystal', 'Hanging gardens with no visible support', 'A library of engraved metal tablets, still in order', 'An observatory aligned to stars no longer in the sky', 'A workshop where tools are grown rather than made', 'A clock tower whose dials measure ages, not hours'],
        ['A power station still humming with energy', 'A chamber of linked thrones, where minds were shared', 'Construction halls where giant blocks float', 'A fortress that flickers when you look at it directly', 'A weather citadel still keeping the valley warm', 'An amphitheater where a whisper fills the whole bowl'],
        ['A memory palace where visions linger in the air', 'Architecture that grows and repairs itself', 'An inverted pyramid descending into the earth', 'A spiral city with each level from a different age', 'Underground streets lit by glowing moss', 'Monoliths that seem to hold the ground together'],
        ['Breeding pens for dinosaurs, some still in use', 'Docks for ships that sailed underground seas', 'Crystal archives that play back voices when touched', 'Laboratories full of preserved creatures in glass', 'A gambling hall whose dice always know the future', 'A hall of mirrors that shows you in other lives'],
        ['A foundry for metals unknown to modern science', 'A theater where dreams play on the stage', 'A vault of seeds from extinct plants', 'An engine room the size of a cathedral, silent', 'Tombs of rulers buried with their mounts', 'A calendar wall tracking the cycles of several planets'],
        ['A hall of chronicles older than any human writing', 'A forge still warm, as though abandoned an hour ago', 'A botanical garden gone wild for ten thousand years', 'Towers that seem to stand in more than one age', 'Healing halls where the walls hum soothingly', 'A sealed gate with warnings in a hundred scripts'],
      ]
    },
    relics_and_machines: {
      id: 'relics_and_machines',
      name: 'Relics and Machines',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A crystal holding a complete memory, sound and smell included', 'A compass that points to the nearest time-slip, not north', 'A cloak that makes its wearer hard to see', 'A tool that reshapes itself to the task', 'A lens that bends weight as well as light', 'A breathing mask that makes any air breathable'],
        ['A pair of stones that let their holders speak across any distance', 'A key to a door nobody has found', 'A device that slows time in a small circle', 'A casket containing the seed of a new species', 'A rod that calms a magnetic storm around it', 'A circlet that lets one mind borrow another\'s senses'],
        ['A battery of glowing radium, heavy and warm', 'A pair of dice that land how you need them to, once', 'A forge-hammer that shapes orichalcum', 'A crown that sharpens the wearer\'s thoughts, painfully', 'A tablet that translates any spoken language', 'A capsule that adapts its user\'s body to the environment'],
        ['A bracelet that repeats the last few seconds, once', 'A jar storing one creature\'s strength for another', 'A projector that makes solid shapes of light', 'An anchor-stone that stops you being carried off by anomalies', 'A seed that grows into a complete shelter overnight', 'A book whose pages rewrite themselves as you read'],
        ['A crystal lens that focuses sunlight into a burning beam', 'A breathing apparatus for the deep caverns', 'A stone slab mapping the underground regions accurately', 'A bone flute whose notes calm prehistoric beasts', 'A sealed jar of prehistoric specimens, still alive', 'A bronze tablet predicting the herds\' migrations'],
        ['A wax cylinder recording voices of the lost race', 'An ointment that heals wounds in hours', 'A crown holding the memories of a whole civilization', 'Blueprints for an engine nobody on the surface could build', 'A tuning fork that heals or disorients depending on the note', 'A small idol that makes creatures near it evolve'],
      ]
    },
    specimens_and_findings: {
      id: 'specimens_and_findings',
      name: 'Specimens and Findings',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A missing link that rewrites the family tree of life', 'Air rich enough to explain giant insects', 'A biological process no textbook describes', 'Rock strata in an order geology says is impossible', 'A sky full of stars in the wrong positions', 'A dinosaur that died out after the first humans arrived'],
        ['Blood that behaves unlike any known animal\'s', 'A colony of organisms acting as one creature', 'A glowing fungal network spanning the whole valley', 'A natural nuclear reactor warming the caverns', 'Animals that generate their own magnetic fields', 'A creature that reacts to danger before it happens'],
        ['A herd with something like a shared mind', 'Dinosaurs using tools', 'Animals farming other animals', 'Mathematics encoded in the growth of a crystal', 'A sound that carries across the valley without fading', 'A creature that flies without wings'],
        ['Tracks that end abruptly, as if the animal vanished', 'A plant that moves toward warmth, fast', 'A species that seems to hold the local anomalies steady', 'Evolution happening before your eyes', 'A fungus that preserves the memories of what it consumes', 'A crystal that gives off power indefinitely'],
        ['Organisms that don\'t seem to age', 'A salamander that regrows its whole body', 'Two species that understand each other\'s calls', 'A bird that sings the weather a day ahead', 'A creature that crosses solid rock', 'A moss that heals anything it grows on'],
        ['Tools older than the human race', 'Knowledge stored in crystal, waiting to be read', 'An organism that calculates like a machine', 'A beetle that turns lead into something else', 'A pocket of space bigger inside than out', 'Evidence that someone preserved this world on purpose'],
      ]
    },
    expedition_members: {
      id: 'expedition_members',
      name: 'Expedition Members',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A cook who used to be a ship\'s surgeon, and still carries the saw', 'A head porter who knows more about the valley than he lets on', 'A young assistant who idolizes the Protagonist', 'A professor\'s widow funding the trip, and coming along', 'A disgraced army officer handling security', 'A local interpreter who speaks the lost race\'s language, a little'],
        ['A photographer who won\'t stop taking pictures, whatever\'s charging', 'A biologist who wants every creature alive and every rival dead', 'The backer\'s nephew, useless and in charge', 'A Gatekeeper guide who has agreed to take you only this far', 'A pilot who drinks before flying and never crashes', 'A radio operator who hears things on the static'],
        ['A cartographer who has mapped the valley before, and denies it', 'A priest looking for evidence of the Flood', 'A hunter hired by a circus to bring something back alive', 'A geologist working secretly for Consolidated', 'A stowaway who turned up three days out', 'A mechanic who can fix anything with wire and prayer'],
        ['A cheerful porter who will be the first to spot danger', 'A novelist who wants material, and will make some up', 'A doctor with a morphine habit', 'A spiritualist medium the backer insisted on', 'A former member of the lost race, going home', 'A survivor of the last expedition, who doesn\'t want to talk about it'],
        ['A mountaineer who has never failed a summit', 'A reporter from the Syndicate, with a contract giving them final cut', 'Twins who never agree on anything', 'A deserter from the Black Sun, looking for a new side', 'A dog that knows the way better than the guides', 'A mule driver with opinions on everything'],
        ['A botanist who talks to plants, and seems to be answered', 'A retired strongman from the circus', 'A sharpshooter who has never missed and never talks', 'A child from a village at the edge, following the expedition', 'A former lover of the Protagonist, working for the rival', 'A stranger nobody remembers hiring'],
      ]
    },
    night_in_camp: {
      id: 'night_in_camp',
      name: 'Night in Camp',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A roar close by, then complete silence', 'Two members quarrel, and knives come out', 'The fire won\'t stay lit', 'A lost-race envoy walks into the firelight, alone', 'Something steals the meat supplies', 'The wireless picks up music from nowhere'],
        ['Lights moving in the jungle, in formation', 'A porter deserts with a rifle and half the quinine', 'A juvenile dinosaur wanders into camp, curious', 'Somebody\'s field notes are missing', 'The ground shakes, and the tents come down', 'A shared dream that everyone remembers in the morning'],
        ['The sentry is found asleep, or worse', 'A fever takes hold of one of the party', 'A signal flare from the rival camp', 'Tracks around the tents in the morning, from something that watched all night', 'Stories around the fire reveal a secret', 'Singing from the caves, in harmony'],
        ['A storm floods the camp', 'The expedition\'s mascot vanishes', 'A stampede passes by, very close', 'A night-flying pterosaur takes a tent', 'Someone is caught sending a message by lamp', 'The stars are in the wrong places'],
        ['The guide performs a ritual and won\'t explain it', 'Glowing insects swarm the lamps', 'A romance begins, or ends badly', 'A strange animal call answers the dog\'s barking', 'The supplies turn out to have been tampered with', 'A stranger asks to share the fire and speaks perfect English'],
        ['The volcano glows on the horizon', 'A time-slip moves the camp an hour into the future', 'Somebody talks in their sleep in the lost race\'s language', 'A backer\'s telegram arrives by runner, with new orders', 'A body is found in the morning, and it isn\'t one of yours', 'Quiet: a real, blessed, restful night'],
      ]
    },
    expedition_complications: {
      id: 'expedition_complications',
      name: 'Expedition Complications',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['The rival expedition sabotaged the equipment before departure', 'A key member reveals a hidden agenda', 'The guides refuse to go past a certain point', 'Bad weather destroys the planned route in', 'Equipment proves useless in the conditions', 'A member falls ill with an unknown fever'],
        ['The lost race takes a member hostage', 'A time-slip separates the party', 'The authorities try to shut the expedition down', 'Supplies spoiled by something in the air', 'The wireless fails completely', 'The way back collapses behind you'],
        ['A member becomes dependent on a local plant', 'Ancient defenses wake up', 'A predator begins hunting the expedition, methodically', 'The backer\'s telegram changes the objective', 'A lost race demands tribute for passage', 'A rival arrives with a legal claim to the site'],
        ['The equipment attracts dangerous creatures', 'The local food makes everyone ill', 'Weeks inside turn out to be months outside', 'The expedition wakes something that should have slept', 'A member breaks down under the strain', 'The maps turn out to be forgeries'],
        ['A trusted member betrays the party', 'What you found is too dangerous to let anyone else know', 'The lost world begins to collapse', 'An ancient curse falls on the expedition', 'The expedition\'s presence triggers an ecological disaster', 'A member becomes convinced they belong here'],
        ['The Black Sun arrives in force', 'Consolidated starts blasting', 'The Syndicate\'s cameraman starts faking footage', 'A lost race offers everything you came for, at a terrible price', 'A member begins to change', 'The Gatekeepers declare the expedition unwelcome'],
      ]
    },
    rival_expedition_moves: {
      id: 'rival_expedition_moves',
      name: 'Rival Expedition Moves',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Sabotages your equipment before departure', 'Spreads false rumors about where the lost world is', 'Bribes the guides to refuse you', 'Arrives first and claims the discovery', 'Sets traps along your likely route', 'Steals your maps or relics'],
        ['Provokes the local wildlife into a rage', 'Desecrates a sacred site, and the lost race blames you', 'Blocks the way out, forcing a confrontation', 'Offers an alliance, then betrays it', 'Kidnaps a member for ransom', 'Destroys evidence so nobody can confirm it'],
        ['Tips off the authorities', 'Accuses you of crimes to the consul', 'Races home to publish first', 'Steals specimens and data', 'Tries to strand you in the lost world', 'Makes a deal with the lost race against you'],
        ['Brings in the Black Sun\'s soldiers', 'Brings in a disease the lost race has no defense against', 'Starts stripping resources and wrecking the land', 'Wakes something dangerous through carelessness', 'Meddles with a time-slip', 'Tries to turn a relic into a weapon'],
        ['Follows you to let you take all the risks', 'Photographs your discoveries and claims them', 'Bribes your people to betray you', 'Plants fake evidence to discredit you', 'Threatens your family back home', 'Makes a better offer to your backer'],
        ['Feeds lurid stories to the Syndicate', 'Claims you\'ve violated an international treaty', 'Arranges an "accident"', 'Negotiates exclusive rights with a government', 'Shows they\'re willing to kill for the discovery', 'Is seduced by the lost world\'s power, and goes native'],
      ]
    },
    expedition_objectives: {
      id: 'expedition_objectives',
      name: 'Expedition Objectives',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Catalog every new species for the scientific record', 'Retrieve a specific relic for a museum', 'Rescue the survivors of the last expedition', 'Map a safe route for future expeditions', 'Open diplomatic relations with a lost race', 'Collect samples for a laboratory back home'],
        ['Bring back fossils that prove prehistoric intelligence', 'Recover a relic described in ancient texts before the rival does', 'Find a cure among the prehistoric organisms', 'Stop the rival from claiming the discovery', 'Protect the lost world from exploitation', 'Find a family member who vanished years ago'],
        ['Test experimental equipment in extreme conditions', 'Investigate a time-slip for the War Office', 'Record the ruins before they collapse', 'Establish a permanent research station', 'Confirm the legends of the people at the edge', 'Find a resource the outside world lacks'],
        ['Study evolution happening before your eyes', 'Capture or photograph a living specimen of something extinct', 'Decode the lost race\'s language', 'Learn how the old machines work', 'Prevent something dangerous from waking', 'Recover relics stolen by the rival expedition'],
        ['Document the ecosystem before the volcano wakes', 'Find a way home after a time-slip', 'Prove to the Meridian Club that lost worlds exist', 'Stop the Black Sun from taking a weapon home', 'Learn the wisdom of an isolated people', 'Establish a trade route with an underground city'],
        ['Seal the way in behind you', 'Stop Consolidated\'s mine', 'Find evidence of another branch of humanity', 'Bring back a living dinosaur for the cinemas', 'Learn the secret of the lost race\'s long lives', 'Close a time-slip before it swallows the valley'],
      ]
    },
    the_lost_world_marks_you: {
      id: 'the_lost_world_marks_you',
      name: 'The Lost World Marks You',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Senses sharpened by the thick air', 'Strength grown in heavier gravity', 'Flashes of other people\'s thoughts', 'An instinct for when time is about to slip', 'A feel for magnetic north, in your bones', 'Crystals hum when you\'re near them'],
        ['You can find your way by echoes', 'Hands that heal faster than they should', 'You\'ve stopped aging, or started aging slower', 'You sometimes see things that aren\'t quite there', 'Telepaths can\'t read you anymore', 'Local poisons no longer affect you'],
        ['You understand the lost race\'s language without learning it', 'The old machines respond to your touch', 'You can breathe the spore-heavy air', 'You wake knowing what will happen that day, sometimes', 'You remember everything, including things that didn\'t happen to you', 'Anomalies grow quieter around you'],
        ['Your skin glows faintly in the dark', 'Your skin has changed color', 'Your bones have grown denser and heavier', 'You can only eat the local food now', 'You no longer sleep at night', 'You need the lost world\'s air to breathe easily'],
        ['You can\'t stand crowds, cities, or noise anymore', 'You age unpredictably, in fits and starts', 'You flicker when you\'re frightened', 'Compasses and wireless sets misbehave around you', 'The lost world calls to you when you try to leave', 'Your memories of home are fading'],
        ['Your personality is not quite the one you arrived with', 'You have changed too much to go back unnoticed', 'Your beliefs have been turned upside down', 'The lost race considers you one of them', 'The beasts don\'t treat you as prey anymore', 'You are becoming something that isn\'t entirely human'],
      ]
    },
    the_way_home: {
      id: 'the_way_home',
      name: 'The Way Home',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['The way out collapsed in an earthquake', 'Years have passed outside', 'Your body has adapted and struggles outside', 'Creatures or people from the lost world pursue you', 'What you learned is too dangerous to reveal', 'You can\'t cope with the modern world anymore'],
        ['Your live specimen escapes at the docks', 'The rival blocks the exit and demands your findings', 'The authorities quarantine the expedition', 'Ordinary air feels thin and wrong', 'A time-slip follows you out', 'The lost race demands someone stay behind as hostage'],
        ['A member refuses to leave', 'The relics start malfunctioning dangerously', 'The proof starts to decay, fade, or vanish', 'You\'re carrying a disease home', 'Nobody can remember the way out', 'The Black Sun is waiting at the last outpost'],
        ['A member is dependent on a local plant that won\'t travel', 'A member has changed into something that can\'t survive outside', 'You arrive home before you left', 'You\'ve sworn an oath of secrecy, on pain of death', 'The Meridian Club calls it a fraud', 'Governments take a dangerous interest'],
        ['The guardians have cursed the expedition', 'You can\'t leave until you complete a quest', 'The way in follows you home', 'A prophecy says one of you must stay forever', 'Something from home would wipe out the lost world if it spread', 'The way out won\'t open again for years'],
        ['The lost world will collapse if its keystone relic leaves', 'You must choose between saving the lost world and going home', 'What you found would overturn the powers back home', 'Customs confiscates everything', 'The Syndicate has already published a fake version of your story', 'You get home, and nobody remembers you left'],
      ]
    },
    the_truth_behind_it: {
      id: 'the_truth_behind_it',
      name: 'The Truth Behind It',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['The lost worlds were made on purpose, as gardens', 'An ancient people reached the stars and came back', 'Several human species lived side by side until very recently', 'Atlantis seeded every lost race you\'ve met', 'Someone has been meddling with time, and history shows the scars', 'Something from the sky guided life on Earth'],
        ['The dinosaurs had cities before they died out', 'The Earth really is hollow', 'The poles move, and take the lost worlds with them', 'The crystal networks are one vast, slow mind', 'An ancient war wiped out an earlier civilization', 'The lost race\'s long lives come from the time-slips'],
        ['The world has layers, and the lost worlds are where they touch', 'Something sleeping below dreams the lost worlds into being', 'Evolution has a direction, and someone set it', 'History goes in circles, and this has all happened before', 'Other histories run alongside ours', 'The prehistoric beasts were bred as tools'],
        ['The lost worlds are arks, built for the next catastrophe', 'The ancients predicted this very expedition', 'Civilization ends every few thousand years, and starts again', 'The underground cities are shelters, and the disaster is coming', 'Humanity came from somewhere else in time', 'The Earth is being watched and kept quiet'],
        ['The laws of nature really do differ in isolated places', 'Enough belief can change what is real', 'The lost worlds are fading, and will soon be gone', 'The old gods were people with machines', 'The prophecies are messages from the future', 'Ours is not the first civilization on Earth'],
        ['The Gatekeepers have known everything all along', 'The Meridian Club has known too, and buried it', 'Every lost world is connected to every other', 'Ancient knowledge has been hidden from humanity on purpose', 'The Black Sun\'s mythology is wrong, but something it worships is real', 'The truth is bigger than any human mind can hold'],
      ]
    },
    headlines: {
      id: 'headlines',
      name: 'Headlines',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['EXPLORER RETURNS WITH LIVING DINOSAUR!', 'EXPEDITION TRIUMPH MARRED BY TRAGEDY', '"A FRAUD," SAYS MERIDIAN CLUB', 'EVIDENCE LOST AT SEA', 'SURVIVORS "NOT THEMSELVES," SAY FAMILIES', 'WHAT ARE THEY HIDING?'],
        ['LOST VALLEY DESTROYED BY ERUPTION', 'EXPLORER CANNOT FIND VALLEY AGAIN', 'PARTY PRESUMED DEAD RETURNS DECADES LATER', 'EXPEDITION MEMBERS CHOOSE TO STAY BEHIND', 'GOVERNMENT SEIZES EXPEDITION FINDINGS', 'SCIENTISTS HAIL DISCOVERY OF THE CENTURY'],
        ['HERO OF THE PLATEAU WON\'T LEAVE HIS HOUSE', '"I SAW THINGS NO ONE SHOULD SEE"', 'EXPEDITION VANISHES WITHOUT TRACE', 'ESCAPED BEAST TERRORIZES THE CITY', 'CONSOLIDATED OPENS FIRST UNDERGROUND MINE', 'LOST VALLEY DECLARED PROTECTED'],
        ['EXPLORER\'S LECTURE TOUR SELLS OUT', 'RIVAL CLAIMS CREDIT FOR DISCOVERY', 'ENVOYS FROM BELOW ARRIVE IN LONDON', 'MIRACLE METAL REVOLUTIONIZES INDUSTRY', 'STRANGE EVENTS FOLLOW EXPEDITION\'S RETURN', '"THE BLACK SUN HAS IT," WARNS EXPLORER'],
        ['EXPEDITION SPLITS OVER WHAT TO REVEAL', 'SECOND EXPEDITION FINDS VALLEY CHANGED', 'ANCIENT PROPHECY FULFILLED, SAY MONKS', 'SOMETHING FOLLOWED THEM HOME', 'LOST RACE BEGS FOR HELP', 'TRADE TREATY SIGNED WITH UNDERGROUND CITY'],
        ['SYNDICATE NEWSREEL EXPOSED AS FAKE', 'EXPLORER JAILED FOR "SMUGGLING"', 'MUSEUM\'S PRIZE EXHIBIT ESCAPES', 'EXPLORERS SWORN TO SECRECY BY KING', 'ANCIENT MEDICINE SAVES DYING HEIRESS', 'NO HEADLINE AT ALL: THE STORY WAS KILLED'],
      ]
    }
  }
};
