/**
 * Dungeoneer Adventure Tables
 * D66 random tables
 */

export default {
  supplement: {
    id: 'dungeoneer-adventure',
    name: 'Dungeoneer Adventure Tables',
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
        ['Relic Hunter', 'Lost Scout', 'Dungeon Scholar', 'Cavern Nomad', 'Trapspringer', 'Shadow Seeker'],
        ['Forsaken Knight', 'Arcane Cartographer', 'Ruin Stalker', 'Vault Breaker', 'Silent Wanderer', 'Beast Whisperer'],
        ['Wandering Scribe', 'Fallen Noble', 'Cursed Explorer', 'Exiled Scout', 'Depth Walker', 'Relic Purifier'],
        ['Stone Speaker', 'Obsidian Thief', 'Rune Carver', 'Lightbearer', 'Forgotten Hero', 'Grave Robber'],
        ['Torch Warden', 'Lorekeeper', 'Gloom Warden', 'Runebound Mage', 'Shadow Delver', 'Whispering Soul'],
        ['Ironbound Scout', 'Tomb Raider', 'Chasm Leaper', 'Map Weaver', 'Trap Disabler', 'Ancient Seeker'],
      ]
    },
    skills: {
      id: 'skills',
      name: 'Skills',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Keen Observer', 'Quick Reflexes', 'Silent Step', 'Puzzle Solver', 'Trap Disarmer', 'Torch Handler'],
        ['Ancient Decoder', 'Path Finder', 'Stone Reader', 'Chalk-Mark Mapper', 'Beast Tracker', 'Rope Master'],
        ['Relic Identifier', 'Treasure Sniffer', 'Light Bringer', 'Shadow Blending', 'Tunnel Scout', 'Lever Finder'],
        ['Sheer-Wall Climber', 'Echo Listener', 'Map Forger', 'Mechanism Reader', 'Whisper Reader', 'Dust Survivor'],
        ['Vault Unlocker', 'Focused Delver', 'Breath Holder', 'Trap Spotter', 'Rune Decipherer', 'Quick Thinker'],
        ['Supply Tracker', 'Draft Sniffer', 'Old Tongue Speaker', 'Pack Mule', 'Direction Sense', 'Ward Breaker'],
      ]
    },
    frailties: {
      id: 'frailties',
      name: 'Frailties',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Weak Grip', 'Torch Dependent', 'Fear of Heights', 'Claustrophobic', 'Haunted Mind', 'Short Tempered'],
        ['Echo Phobia', 'Distracted', 'Worn Equipment', 'Slow Recovery', 'Over-Curiosity', 'Persistent Cold'],
        ['Curse-Bound', 'Superstitious', 'Obsession Driven', 'Mistrustful', 'Faint-hearted', 'Ill Omened'],
        ['Fragile Bones', 'Old Injuries', 'Weak Ankles', 'Light Sensitive', 'Paranoid', 'Stiff Muscles'],
        ['Low Stamina', 'Slow Reflexes', 'Hasty Decisions', 'No Sense of Direction', 'Overconfident', 'Can\'t Swim'],
        ['Unsteady Hands', 'Wanted on the Surface', 'Greedy', 'Ghostly Hallucinations', 'Owes the Charterhouse', 'Heavy-Footed'],
      ]
    },
    gear: {
      id: 'gear',
      name: 'Gear',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Torch', 'Healing Herbs', 'Silent Oil', 'Rope Bundle', 'Grappling Hook', 'Rune Compass'],
        ['Rations', 'Rusted Blade', 'Enchanted Glowstone', 'Canteen', 'Lockpicks', 'Flint and Steel'],
        ['Lantern', 'Bone Carvings', 'Sturdy Boots', 'Magic Chalk', 'Mirror (Polished Metal)', 'Explorer\'s Cloak'],
        ['Warding Charms', 'Spare Oil', 'Pitons and Hammer', 'Bandages', 'Beast Trap', 'Weighted Net'],
        ['Iron Spikes', 'Crystal Lens', 'Map Case', 'Spellbook Fragment', 'Ancient Map Fragment', 'Chalk Sticks'],
        ['Climbing Gear', 'Whetstone', 'Delving Pack', 'Ward Sigil', 'Hooded Lantern', 'Signal Whistle'],
      ]
    },
    female_names: {
      id: 'female_names',
      name: 'Female Names',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Elara', 'Miren', 'Kaela', 'Solis', 'Yvanna', 'Dorrin'],
        ['Thalia', 'Irina', 'Nerys', 'Caris', 'Sylvie', 'Enwen'],
        ['Leora', 'Vanya', 'Aris', 'Thea', 'Kaeris', 'Lorin'],
        ['Selene', 'Alara', 'Evina', 'Morwen', 'Lilith', 'Brina'],
        ['Aeris', 'Rhea', 'Valla', 'Taryn', 'Erynn', 'Nessa'],
        ['Fenna', 'Myra', 'Drina', 'Illa', 'Seris', 'Brenna'],
      ]
    },
    male_names: {
      id: 'male_names',
      name: 'Male Names',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Kieran', 'Alric', 'Sorin', 'Toren', 'Malrik', 'Evron'],
        ['Riven', 'Doran', 'Balen', 'Faelan', 'Corwin', 'Varek'],
        ['Erynd', 'Halric', 'Kael', 'Therin', 'Volen', 'Draven'],
        ['Morric', 'Varis', 'Talric', 'Sten', 'Brael', 'Oryn'],
        ['Rurik', 'Lorian', 'Eran', 'Varnak', 'Theros', 'Cyric'],
        ['Soren', 'Brynn', 'Valen', 'Erren', 'Oren', 'Padrik'],
      ]
    },
    surnames: {
      id: 'surnames',
      name: 'Surnames',
      category: 'character',
      rollType: '2d6',
      entries: [
        ['Duskbane', 'Hollowstep', 'Lightforge', 'Shadowveil', 'Greystone', 'Wraithfall'],
        ['Windthorn', 'Ironshade', 'Brightmore', 'Ravenmoor', 'Firebrand', 'Ashenwood'],
        ['Coldglen', 'Stonehollow', 'Ironspike', 'Moonglow', 'Daggerfall', 'Redthorn'],
        ['Grimrock', 'Nightstone', 'Windrake', 'Hollowforge', 'Wraithwood', 'Frosthelm'],
        ['Stonereach', 'Thornblade', 'Shadowcrest', 'Greythorn', 'Emberholt', 'Deepwell'],
        ['Duskhollow', 'Blackbranch', 'Hollowmere', 'Darkmoor', 'Silverhelm', 'Stormwatch'],
      ]
    },
    nicknames: {
      id: 'nicknames',
      name: 'Nicknames',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['The Silent', 'Stonefoot', 'Shadowblade', 'Quickfang', 'Deepwalker', 'Lightbearer'],
        ['Swiftfinger', 'Bloodrune', 'Holloweye', 'Lost One', 'Darkstalker', 'Ghoststep'],
        ['Skullcarver', 'Spellbound', 'Runechaser', 'Ashborn', 'Veilwalker', 'Tombwhisper'],
        ['Relicbane', 'Lightstep', 'Wraithcall', 'Mistseeker', 'Daggerhand', 'Whisperfang'],
        ['Gravefinder', 'Vault Rat', 'Shroud', 'Frostburn', 'Ironjaw', 'Lorewarden'],
        ['Tombrat', 'Nightcaller', 'Flicker', 'Rusteye', 'Coldshadow', 'Lifebringer'],
      ]
    },
    flavor_tags: {
      id: 'flavor_tags',
      name: 'Flavor Tags',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Heavy Limbs', 'Sore Muscles', 'Aching Back', 'Blurred Vision', 'Stiff Joints', 'Slow Reactions'],
        ['Weary Steps', 'Trembling Hands', 'Labored Breathing', 'Frayed Nerves', 'Light-Headed', 'Weak Grip'],
        ['Dull Reflexes', 'Dragging Feet', 'Racing Heart', 'Muscle Cramps', 'Haunted Mind', 'Sluggish Speech'],
        ['Fading Stamina', 'Trembling Knees', 'Burning Lungs', 'Paranoid Thoughts', 'Shaky Steps', 'Cold Shivers'],
        ['Nodding Off', 'Cracked Lips', 'Dry Throat', 'Overwhelming Fear', 'Stumbling Stride', 'Foggy Awareness'],
        ['Shallow Breaths', 'Dead Weight', 'Strained Eyes', 'Panic Attack', 'Drained Energy', 'Overwhelmed Body'],
      ]
    },
    sample_spell_tags: {
      id: 'sample_spell_tags',
      name: 'Sample Spell Tags',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Firebolt', 'Healing Touch', 'Shadow Cloak', 'Levitate', 'Magic Shield', 'Illusory Form'],
        ['Flame Burst', 'Wind Step', 'Earth Bind', 'Lightning Arc', 'Dispel Magic', 'Charm Person'],
        ['Freeze', 'Invisibility', 'Summon Familiar', 'Entangle', 'Flare', 'Mirror Image'],
        ['Teleport', 'Fire Wall', 'Slow Time', 'Mend', 'Night Vision', 'Detect Magic'],
        ['Iron Skin', 'Confuse', 'Summon Weapon', 'Water Breathing', 'Force Push', 'Gust of Wind'],
        ['Barrier', 'Poison Dart', 'Detect Traps', 'Feather Fall', 'Arcane Lock', 'Scrying Eye'],
      ]
    },
    minor_treasures: {
      id: 'minor_treasures',
      name: 'Minor Treasures',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Small pouch of ancient coins (tarnished silver).', 'Jeweled hairpin set with a tiny ruby.', 'Ornate dagger with a decorative hilt.', 'Bronze figurine of a forgotten deity.', 'Map fragment hinting at a deeper dungeon level.', 'Silver-plated goblet etched with runes.'],
        ['A single flawless sapphire wrapped in cloth.', 'Intricate clockwork trinket that still moves faintly.', 'Tiny vial of scented, ancient perfume.', 'Delicate golden necklace missing a gem.', 'A carved ivory chess piece (king).', 'Rusted but ornate key; unknown purpose.'],
        ['Enchanted feather that glows faintly in the dark.', 'Small silver mirror with etched borders.', 'Crystal shard with swirling colors inside.', 'Leather pouch filled with odd dice or tokens.', 'Engraved bronze locket (empty).', 'Wooden box containing fine charcoal sticks.'],
        ['Rolled-up scroll of forgotten poetry.', 'A glass orb filled with glowing liquid.', 'Tiny music box that plays a haunting tune.', 'A small idol carved from obsidian.', 'Silver ring with faded inscriptions.', 'A handful of polished amber stones.'],
        ['An old, beautifully bound journal (mostly empty).', 'Broken medallion, depicting an ancient sigil.', 'Small, delicate hourglass with black sand.', 'A bundle of preserved herbs in fine cloth.', 'Copper-plated mask with exaggerated features.', 'Wax-sealed bottle containing a strange liquid.'],
        ['Rolled tapestry fragment showing faded art.', 'Gem-inlaid comb made of fine bone.', 'A tarnished brass pocket watch (broken).', 'Small pouch of gold-painted pebbles.', 'Crystal lens in a brass casing.', 'Ornate belt buckle with swirling designs.'],
      ]
    },
    major_treasures: {
      id: 'major_treasures',
      name: 'Major Treasures',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Ornate longsword with a blade of black steel, faintly humming with power.', 'A golden chalice etched with ancient runes; faint light glows inside.', 'Enchanted shield that deflects blows ("Mirror Ward").', 'Amulet of shifting colors that warms when danger is near.', 'Ornate battleaxe carved with scenes of forgotten battles.', 'Ancient spellbook bound in dark leather, its pages whisper faintly.'],
        ['Crown of silver thorns; grants cryptic visions of the past.', 'A ruby-encrusted scepter that pulses faintly when held.', 'Warding staff carved from a single obsidian shard.', 'Enchanted lantern that burns with eternal light.', 'Gilded music box that plays an eerie melody; the air shimmers around it.', 'A map of the dungeon drawn in blood that reveals hidden chambers.'],
        ['Ring of frost, surrounded by a cold aura ("Frostbite Ring").', 'Cloak woven from shadows, blending the wearer into darkness.', 'A silvered mirror that reveals illusions and hidden doors.', 'Ornate tome bound with dragon hide; pages describe ancient magic.', 'Crystal orb containing swirling stars ("Navigator\'s Sphere").', 'Dagger carved from bone, etched with curses ("Blade of the Forsaken").'],
        ['Gilded mask of a forgotten king, warm to the touch.', 'A pendant housing a drop of eternal flame.', 'Jeweled belt that adjusts perfectly to its wearer.', 'Enchanted arrows that glow with a faint blue light.', 'A bracer with inlaid emeralds, humming with protective magic.', 'An obsidian key that fits no known lock, yet.'],
        ['Golden statuette of a dragon with ruby eyes.', 'Ancient armor adorned with silver sigils ("Warden\'s Plate").', 'A sword forged from starlight, impossibly light ("Celestial Blade").', 'Enchanted book that teaches a forgotten language.', 'Crystal vial holding a glowing, shifting liquid ("Essence of Change").', 'Staff crowned with a living crystal that glows with energy.'],
        ['A gilded horn that, when blown, echoes through the dungeon.', 'Ring of echoes; lets the wearer hear distant sounds.', 'A polished onyx box that seals something faintly humming within.', 'Chainmail of light; flexible and barely visible.', 'A reliquary holding a saint\'s petrified finger, glowing faintly.', 'A legendary weapon: a gleaming greatsword engraved with "The End of Kings."'],
      ]
    },
    rumors_and_hooks: {
      id: 'rumors_and_hooks',
      name: 'Rumors & Hooks',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A drunk delver swears he saw a door of solid gold on the third level, then was found dead the next morning.', 'The Charterhouse is paying triple for a rescue: a noble\'s heir went down a week ago.', 'A Velvet Auction agent wants a specific skull, and knows exactly which tomb it lies in.', 'Fresh water is running out of the dungeon\'s mouth. Something below has broken.', 'An old map surfaces at the fence\'s stall, marking a room no other map shows.', 'The Order has bricked up the main entrance. Everyone is looking for another way in.'],
        ['A child from the mouth-town wandered in through a wild entrance and hasn\'t come out.', 'The Black Ledger Company is hiring guides, and none of its last guides came back.', 'A scholar will pay for a rubbing of a single inscription on the lowest known level.', 'Lights have been seen moving in the upper levels at night, where no crew is registered.', 'A dying delver whispers the location of a cache she never got to empty.', 'The Undercourt sends a message: they want to trade, and only with the Protagonist.'],
        ['A quake has opened a new shaft on the hillside. The Charterhouse hasn\'t claimed it yet.', 'Someone is selling Builders\' coins that are still warm to the touch.', 'The Protagonist\'s old crewmate is alive, trapped below, and has sent word by a hired rat.', 'A Pale Congregation shrine was found and looted; the looters are sick and getting worse.', 'A statue hauled up from the depths has started turning its head.', 'The healer needs a moss that grows only near the underground lake.'],
        ['A bounty is posted for a creature that has been coming up at night to take livestock.', 'A rival crew claims to have found the Sleeper\'s door, and is gathering hands to open it.', 'An heir to the Builders\' line has arrived, claiming the dungeon as her property.', 'The Charterhouse registry shows a delver who entered forty years ago and was checked out yesterday.', 'A fence offers a fortune for a key that fits the Obsidian Door on level five.', 'The Order wants a delver to carry sealing chalk to a ward that is failing.'],
        ['A crew returned with half its members and refuses to say what happened.', 'Someone is forging Charterhouse licenses, and the Protagonist\'s name is on one.', 'A mapmaker offers to pay for accurate notes on a level everyone thought was flooded.', 'The Undercourt has closed its paths. Something is hunting them.', 'A merchant\'s caravan of supplies was lost on the way to the mouth-town; the town is running short of oil.', 'A prophet in the square says the dungeon will open fully at the next new moon.'],
        ['A crate of Company powder has gone missing, and so has a disgruntled Company sapper.', 'Bells ring beneath the town at midnight. The dungeon has no bells on any map.', 'An antiquarian wants a delver to return an artifact to where it was taken from, quickly.', 'The inn\'s cellar has broken through into an unmapped corridor.', 'A Velvet Auction buyer is offering to trade a cure for the Protagonist\'s curse, for a price.', 'Everyone in town has had the same dream: a door opening in the dark, and a voice saying "at last."'],
      ]
    },
    dungeon_origins: {
      id: 'dungeon_origins',
      name: 'Dungeon Origins',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Tomb of a forgotten king, built to keep his court with him forever.', 'Prison for a single, nameless inmate.', 'Temple to a god no one remembers the name of.', 'Dwarven-style mine that dug too deep.', 'Treasury of a vanished empire.', 'Wizard\'s laboratory and library.'],
        ['Fortress built to hold a mountain pass from below.', 'Ossuary where a city stacked its dead for a thousand years.', 'Refuge for a people fleeing a war on the surface.', 'Menagerie of captured monsters.', 'Observatory built beneath the earth to watch something other than stars.', 'Aqueduct and cistern network for a lost city.'],
        ['Monastery of an order sworn to silence.', 'Arena where prisoners fought for the Builders\' amusement.', 'Forge where weapons for a war against the deep were made.', 'Hall of records holding a civilization\'s laws and histories.', 'Nursery where something was raised, and outgrew its keepers.', 'Seed vault storing plants that no longer grow on the surface.'],
        ['Mausoleum for a family that murdered one another.', 'Oracle\'s cave, carved outward from a single crack in the rock.', 'Smuggler\'s warren built on top of something much older.', 'Quarantine hall for a plague with no cure.', 'Great seal: nothing was built here except the door.', 'Palace of an underground kingdom that fell in a single night.'],
        ['Clockwork workshop, still ticking somewhere.', 'Shrine built around a fallen star.', 'Garrison for the soldiers who performed the Sealing.', 'Pilgrim route to a sacred place at the bottom of the world.', 'Madman\'s folly with no purpose anyone can discover.', 'Salt mine worked by slaves who rebelled and never left.'],
        ['Barrow-field sunk into the earth by a curse.', 'Vault of forbidden books, guarded by their own authors.', 'Gateway to somewhere else, deliberately broken.', 'School for a tradition of magic now outlawed.', 'Bridge between two dungeons, older than both.', 'The Sleeper\'s own chamber, or so the Order believes.'],
      ]
    },
    dungeon_names: {
      id: 'dungeon_names',
      name: 'Dungeon Names',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['The Hollow Crown', 'Greywater Deep', 'The Nine Stairs', 'Mourner\'s Mouth', 'The Ashen Vault', 'Kell\'s Folly'],
        ['The Weeping Halls', 'Blackroot Barrow', 'The Drowned Chapel', 'Saltfang Mine', 'The Silent Cloister', 'The Iron Tongue'],
        ['Candlemere', 'The Sunken Throne', 'Widow\'s Gate', 'The Long Dark', 'Ossuary of the Thousand', 'The Coiled Stair'],
        ['Duskhollow Warrens', 'The Bellmaker\'s Tomb', 'The Glass Labyrinth', 'Gutter King\'s Refuge', 'The Starfall Pit', 'Hanging Deep'],
        ['The Maw of Orrun', 'Lanternless Keep', 'The Ninefold Seal', 'Coldwell Catacombs', 'The Whispering Stacks', 'Redstone Delve'],
        ['The Mirror Crypt', 'The Last Garrison', 'Hollowbone Pits', 'The Undying Forge', 'Thornmouth', 'The Bottom of the World'],
      ]
    },
    rival_delvers: {
      id: 'rival_delvers',
      name: 'Rival Delvers',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A Black Ledger foreman with a crew of ten and a grudge against solo delvers.', 'A scholar in spotless robes, hopelessly lost, with a very expensive map.', 'Two siblings who fight constantly and never split up.', 'An old delver on her last trip, who wants to die down here and not in bed.', 'A Charterhouse inspector checking licenses, far deeper than he should be.', 'A Pale Congregation cultist disguised as a porter.'],
        ['A disgraced knight searching for the sword she lost on her last expedition.', 'A child scavenger from the mouth-town who knows the upper levels better than anyone.', 'A Velvet Auction agent who hires locals and never gets his hands dirty.', 'A hedge wizard who talks to the walls, and sometimes the walls answer.', 'A former crewmate of the Protagonist who left them for dead once.', 'A cheerful grave robber who shares everything except the loot.'],
        ['A crew of three who each think the others are about to betray them.', 'An Undercourt guide who charges in light, not coin.', 'A bounty hunter tracking someone who fled into the dungeon.', 'An Order priest with a pack full of sealing chalk and a hammer.', 'A cartographer who will trade maps for maps and nothing else.', 'A delver who died a week ago and hasn\'t noticed.'],
        ['A pair of Company deserters hiding from their former employers.', 'A noble heir on a dare, with six bodyguards and no idea what he\'s doing.', 'A treasure hunter who has found the Protagonist\'s target first.', 'A silent woman who leaves chalk marks that lead into traps.', 'A dwarf-sized automaton carrying a delver\'s pack and following old orders.', 'A healer who comes down to treat the wounded, for a fee paid on the spot.'],
        ['A rival from the Protagonist\'s home town, the one everyone always compared them to.', 'A crew that has been below so long they\'ve started to worship something.', 'A fence who comes down personally when the stakes are high enough.', 'A poet recording delvers\' last words for a book.', 'A beast-tamer with a cave bear on a chain.', 'A young Charterhouse clerk who ran away from the ledgers to see the dark.'],
        ['A professional trap-setter hired to protect a rival\'s claim.', 'An exiled Undercourt noble who wants to go back and can\'t.', 'Three strangers who all claim to be the same famous delver.', 'A dying delver offering his map in exchange for being carried out.', 'A Company scout who has decided to sell out the Company.', 'The Protagonist\'s own Nemesis, closer than expected.'],
      ]
    },
    complications: {
      id: 'complications',
      name: 'Complications',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['The light source sputters. It has one scene left, at most.', 'A strap breaks and a Gear tag tumbles into a crevice.', 'The way back is sealed by a collapse.', 'A rival crew arrives at the same time, with the same goal.', 'The floor ahead is flooded to the waist, and something moves in the water.', 'An old injury flares up at the worst moment.'],
        ['The chalk marks on the walls have been changed.', 'A creature follows at a distance, just outside the light.', 'Bad air: the torch burns blue and breathing gets hard.', 'The map is wrong here, and has been for a while.', 'A companion or NPC wants to turn back, now.', 'Something the Protagonist carries starts to whisper.'],
        ['A noise echoes far louder than it should. Everything nearby is now awake.', 'The treasure is bolted, chained, or far too heavy.', 'A door locks behind the Protagonist.', 'The supplies are spoiled, soaked, or eaten by vermin.', 'A ward flares, marking the Protagonist as an intruder.', 'A trap has already been triggered, by someone else, and they need help.'],
        ['The rope won\'t reach.', 'A familiar voice calls from a side passage. It shouldn\'t be here.', 'Tremors shake dust from the ceiling; the level is unstable.', 'An ally\'s tags change: they have been bitten, cursed, or bought.', 'The Protagonist is being watched through a crack in the wall.', 'A second exit is revealed, and it leads down, not out.'],
        ['Someone left a warning in blood. It names the Protagonist.', 'The corridor loops back to a room already explored, but it has changed.', 'A creature\'s lair is right beside the only safe path.', 'Water is rising.', 'The Charterhouse enforcers are waiting at the exit.', 'An item from the Protagonist\'s past lies in the dust, where it can\'t possibly be.'],
        ['The Protagonist loses track of time. More time has passed than they thought.', 'A shrine demands an offering before anyone may pass.', 'The sound of the Black Ledger Company\'s picks grows closer.', 'Heat rises from below; metal gear grows too hot to hold.', 'The dead in this room are not staying down.', 'The dungeon itself seems to shift, and a corridor that was there is gone.'],
      ]
    },
    remains_of_previous_delvers: {
      id: 'remains_of_previous_delvers',
      name: 'Remains of Previous Delvers',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A skeleton still clutching a lantern with oil in it.', 'A journal whose last page reads "it isn\'t a door."', 'A camp with cold ashes, bedrolls, and no bodies.', 'A Charterhouse license belonging to someone famous.', 'A broken sword and a hundred scratch marks on the wall.', 'A crew\'s chalk marks, ending abruptly at a blank wall.'],
        ['A body wrapped in webbing, still holding a full coin purse.', 'A map scratched into a shield.', 'A rope anchored to a piton, leading down into darkness.', 'A pile of bones with no skulls.', 'A letter home, sealed and never sent.', 'Boots, neatly paired, with nothing in them.'],
        ['A torch-scorched wall covered in tallies.', 'A Black Ledger Company ledger listing everything taken from this level.', 'A child\'s toy, far deeper than any child should go.', 'A spellbook fragment pinned under a fallen stone.', 'A crushed lockbox with a single key inside.', 'A delver turned to stone in mid-stride.'],
        ['A shrine built by delvers from their own gear, with offerings still fresh.', 'A barricade, broken from the far side.', 'A wounded delver, barely alive, who won\'t say who did this.', 'A pack full of stolen Order relics.', 'A healer\'s kit, half used, and a trail of bandages.', 'A bottle of good wine and two cups. One is poisoned.'],
        ['A signal whistle and a note: "blow three times, they\'ll come."', 'Bloody handprints leading up the wall and across the ceiling.', 'An Undercourt fungus lamp, still glowing.', 'A crew portrait painted on the wall, with one face scratched out.', 'A grave, dug by hand, with a name on it.', 'A cache of rations and oil, trapped.'],
        ['Chains bolted to the floor, and their occupant gone.', 'A Pale Congregation bone mask.', 'A skeleton with the Protagonist\'s own gear on it.', 'A burned-out camp and the smell of powder.', 'A delver\'s coin, left on a skeleton, that keeps coming back when taken.', 'Nothing but footprints, all heading deeper, none coming back.'],
      ]
    },
    sounds_in_the_dark: {
      id: 'sounds_in_the_dark',
      name: 'Sounds in the Dark',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Dripping water, too regular to be natural.', 'A distant scream, cut short.', 'Stone grinding on stone.', 'Laughter, far away.', 'Footsteps matching the Protagonist\'s, one step behind.', 'A bell, rung once.'],
        ['Claws skittering on stone.', 'Someone humming a lullaby.', 'Wind where there should be no wind.', 'Pickaxes, many of them.', 'A heavy door slamming shut.', 'Wet breathing, very close.'],
        ['Chains being dragged.', 'A voice calling the Protagonist\'s name.', 'Rushing water behind a wall.', 'Clockwork ticking.', 'A crowd chanting in an unknown tongue.', 'Crying.'],
        ['Wings, many of them.', 'Bones rattling.', 'A crack in the ceiling, widening.', 'Distant music from a stringed instrument.', 'Silence: every other sound stops at once.', 'Scratching from inside a sarcophagus.'],
        ['An explosion, far above.', 'Something enormous shifting in its sleep.', 'Whispering in the walls.', 'A creature\'s call, answered by another.', 'A rival crew arguing.', 'Coins falling and scattering.'],
        ['A heartbeat, too slow and too loud.', 'Hammering on metal.', 'The Protagonist\'s own voice, from a side passage.', 'Gravel pouring down a shaft.', 'A horn call, echoing from the depths.', 'A door opening that has not opened in a thousand years.'],
      ]
    },
    inscriptions: {
      id: 'inscriptions',
      name: 'Inscriptions',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['"Here lies the one who went before. Do not follow."', 'A list of names, the last one freshly carved.', '"The third step is false."', 'A prayer asking the god to keep the door shut.', 'Directions to a treasury, in a language only the dead speak.', '"We sealed it for your sake."'],
        ['A king\'s decree banishing someone below forever.', 'A warning in many languages, each one different.', 'A recipe for a potion, missing one ingredient.', 'A mason\'s joke, crude and very old.', '"Light will not save you here."', 'A map of the stars as they were a thousand years ago.'],
        ['A name the Protagonist recognizes.', '"Speak the word and the way opens." The word is worn away.', 'A tally of days, ending at nine hundred.', 'A curse on anyone who reads it aloud.', '"The water remembers."', 'A lullaby.'],
        ['The account of a battle fought in this room.', 'A riddle whose answer opens a nearby lock.', 'An apology, signed by a Builder.', 'A spell, dangerous and incomplete.', '"Turn back at the red door."', 'A merchant\'s price list for things no one should sell.'],
        ['Instructions for resealing a ward.', 'A love letter carved into stone.', '"He is only sleeping."', 'A prophecy that matches the present too closely.', 'A list of what the Builders stored here, with one line scratched out.', 'A warning to the Pale Congregation, from the Builders themselves.'],
        ['"The deeper, the truer."', 'The rules of a game, and the stakes.', 'A single word repeated a thousand times.', 'A plea for rescue, dated centuries ago.', 'The genealogy of a family the Protagonist belongs to.', '"You have been here before."'],
      ]
    },
    curses: {
      id: 'curses',
      name: 'Curses',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Torches burn half as long in the bearer\'s hands.', 'The dead whisper to the bearer, and never stop.', 'Gold rusts at the bearer\'s touch.', 'The bearer casts no shadow.', 'Animals flee or attack the bearer on sight.', 'The bearer cannot speak the name of the place they\'re cursed in.'],
        ['Every mirror shows the bearer as a corpse.', 'The bearer is always cold, even by the fire.', 'The bearer\'s reflection moves a moment late.', 'Wards treat the bearer as something that belongs below.', 'The bearer dreams of the dungeon every night, and wakes with dirt under their nails.', 'Water turns bitter in the bearer\'s mouth.'],
        ['The bearer\'s name slips from everyone\'s memory.', 'The bearer must return to the dungeon within a month, or sicken.', 'Locks refuse to open for the bearer.', 'Creatures of the deep can smell the bearer from far away.', 'The bearer speaks only in the Builders\' tongue when frightened.', 'Coins given by the bearer return to them.'],
        ['The bearer\'s wounds heal, but leave stone where flesh should be.', 'The bearer hears a countdown, one number each night.', 'Friends of the bearer suffer the bearer\'s bad luck.', 'Fire refuses to warm the bearer.', 'The bearer cannot leave the dungeon by the way they came in.', 'The bearer\'s shadow wanders off when they sleep.'],
        ['Every door the bearer closes locks.', 'The bearer ages a year for every treasure they carry out.', 'The bearer cannot lie below ground.', 'Holy relics burn the bearer\'s skin.', 'The bearer\'s footsteps echo twice.', 'The bearer is compelled to leave a coin on every skeleton, or suffer.'],
        ['The Sleeper knows the bearer\'s name.', 'The bearer\'s light draws moths, and worse.', 'The bearer forgets the way out as soon as they find it.', 'Anything the bearer writes down fades by morning.', 'The bearer cannot refuse a direct challenge.', 'The curse passes to whoever kills the bearer.'],
      ]
    },
    mouth_town_happenings: {
      id: 'mouth_town_happenings',
      name: 'Mouth-Town Happenings',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A funeral procession for a whole crew.', 'The Charterhouse raises the tithe.', 'An Order preacher draws a crowd in the square.', 'A fight breaks out between delvers and Company men.', 'A Velvet Auction agent arrives in a closed carriage.', 'The healer runs out of bandages.'],
        ['A fire burns down the inn\'s stables.', 'A new crew arrives, loud, green, and rich.', 'Someone is selling fake maps in the market.', 'A delver comes up after months below, and nobody recognizes her.', 'Guards from the capital arrive to inspect the Charterhouse\'s books.', 'The gravedigger asks for help: a grave has been opened from inside.'],
        ['An Undercourt trader appears at dawn, cloaked against the light.', 'Oil prices double overnight.', 'A wedding, and everyone is invited.', 'A beast from below is caught and displayed in a cage.', 'Someone the Protagonist rescued comes to repay the debt.', 'Wanted posters with the Protagonist\'s face on them.'],
        ['A plague of rats pours up from the dungeon.', 'The Company buys the inn.', 'A duel is scheduled for sunset.', 'A traveling scholar gives a public lecture on the Builders.', 'The town well tastes of metal.', 'A child claims to have spoken to the Last Delver.'],
        ['The Order blesses the entrance, and the Charterhouse protests.', 'A fence is found dead, and his ledger is missing.', 'A caravan brings news from home.', 'The Pale Congregation leaves spiral marks on doors overnight.', 'A quake cracks the Charterhouse walls.', 'A festival for the dead: coins and candles left at the entrance.'],
        ['A bard sings a song about the Protagonist, badly and inaccurately.', 'A recruiter offers a place on a big, well-funded expedition.', 'Someone steals from the Protagonist\'s room.', 'The dungeon breathes: a gust of warm air from the mouth at midnight.', 'Half the town wants to leave; the other half is getting rich.', 'A stranger arrives asking for the Protagonist by name.'],
      ]
    },
    faction_agendas: {
      id: 'faction_agendas',
      name: 'Faction Agendas',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Charterhouse: Hiring enforcers to sweep the wild entrances.', 'Charterhouse: Auditing every delver\'s declared finds.', 'Charterhouse: Selling exclusive rights to a newly found level.', 'Charterhouse: Covering up a disaster that killed a licensed crew.', 'Charterhouse: Negotiating secretly with the Undercourt.', 'Charterhouse: Posting a bounty on a trespasser.'],
        ['Order of the Sealed Door: Carrying sealing chalk to a failing ward.', 'Order of the Sealed Door: Preaching against a specific delver by name.', 'Order of the Sealed Door: Bricking up a wild entrance, with or without anyone inside.', 'Order of the Sealed Door: Hunting a Pale Congregation cell.', 'Order of the Sealed Door: Buying up relics in order to destroy them.', 'Order of the Sealed Door: Petitioning the crown to revoke the Charter.'],
        ['Velvet Auction: Commissioning a specific artifact from the deep.', 'Velvet Auction: Paying a rival crew to beat the Protagonist to a prize.', 'Velvet Auction: Holding a secret sale in the mouth-town.', 'Velvet Auction: Buying Charterhouse clerks.', 'Velvet Auction: Looking for someone who can read the Builders\' tongue.', 'Velvet Auction: Recovering an item a client regrets buying.'],
        ['Black Ledger Company: Blasting a new shaft to reach the lower levels.', 'Black Ledger Company: Driving the Undercourt from a hall they want.', 'Black Ledger Company: Recruiting desperate delvers on bad terms.', 'Black Ledger Company: Searching for a deserter who stole their maps.', 'Black Ledger Company: Setting traps along a rival\'s route.', 'Black Ledger Company: Paying off a debt with a single huge haul.'],
        ['Pale Congregation: Breaking a ward on the lowest known level.', 'Pale Congregation: Recruiting from among wounded delvers.', 'Pale Congregation: Leaving chalk trails to lure crews deeper.', 'Pale Congregation: Performing a rite that needs a living witness.', 'Pale Congregation: Infiltrating the Order.', 'Pale Congregation: Carrying something up from the deep, very carefully.'],
        ['Undercourt: Retreating from a threat in the Middle Depths.', 'Undercourt: Trading secret paths for oil and medicine.', 'Undercourt: Sending an envoy to the surface for the first time.', 'Undercourt: Ambushing a Company crew.', 'Undercourt: Choosing a new leader by trial in the dark.', 'Undercourt: Guarding something they refuse to name.'],
      ]
    },
    the_dungeons_heart: {
      id: 'the_dungeons_heart',
      name: 'The Dungeon\'s Heart',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A sleeping giant, bound in chains the size of bridges.', 'An empty throne, and a crown waiting for a head.', 'A door with no handle on this side.', 'A treasury so vast it would ruin every economy above.', 'A Builder, still alive, still waiting.', 'A spring whose water cures any wound.'],
        ['A library holding the true history of the Sealing.', 'A heart of stone that beats once an hour.', 'A city, intact and silent.', 'The Sleeper\'s dream, taking shape in the dark.', 'A mirror that shows the surface as it will be in a hundred years.', 'The source of all the dungeon\'s monsters: a womb of stone.'],
        ['A forge still burning with the first fire.', 'A prison cell, open, with its prisoner gone.', 'A map of every dungeon in the world.', 'A garden of crystal flowers, humming.', 'A dragon\'s hoard, and the dragon.', 'The body of a god, and the knife that killed it.'],
        ['A single torch, never lit.', 'A staircase going further down, farther than anyone can see.', 'The tomb of the first delver.', 'A machine that holds the seals together.', 'A lake of black water with a boat and a ferryman.', 'The Undercourt\'s true home, and its true ruler.'],
        ['A choir of statues singing a note that holds the ceiling up.', 'An egg the size of a house.', 'A window onto the sky of another world.', 'The Protagonist\'s own name carved on a sarcophagus.', 'Nothing: a hollow chamber and an echo. The treasure was taken long ago.', 'An army in stone, waiting for a command.'],
        ['The last Builder\'s confession.', 'A Pale Congregation altar, ready and waiting.', 'A seal already broken from below.', 'The way out onto a different surface.', 'Every treasure ever lost in the dungeon, sorted and catalogued.', 'The Sleeper, waking.'],
      ]
    }
  }
};
