/**
 * Loner: Magic
 * Words (verb and noun) by genre, Traditions, Prices and Links
 */

export default {
  supplement: {
    id: 'magic',
    name: 'Magic',
    version: '1.0',
    enabled: true
  },

  tables: {
    high_fantasy_verb: {
      id: 'high_fantasy_verb',
      name: 'Words, High Fantasy (default): Verb',
      description: 'The verb of an Art. Roll it with the matching noun table.',
      category: 'random-tables',
      rollType: '1d6',
      entries: ['Bind', 'Reveal', 'Mend', 'Unmake', 'Shape', 'Call']
    },
    high_fantasy_noun: {
      id: 'high_fantasy_noun',
      name: 'Words, High Fantasy (default): Noun',
      description: 'The noun of an Art. Roll it with the matching verb table.',
      category: 'random-tables',
      rollType: '1d6',
      entries: ['Flesh', 'Mind', 'Spirit', 'Wild', 'Element', 'Works']
    },
    sword_and_sorcery_verb: {
      id: 'sword_and_sorcery_verb',
      name: 'Words, Sword and Sorcery: Verb',
      description: 'The verb of an Art. Roll it with the matching noun table.',
      category: 'random-tables',
      rollType: '1d6',
      entries: ['Summon', 'Bind', 'Blight', 'Beguile', 'Scry', 'Transform']
    },
    sword_and_sorcery_noun: {
      id: 'sword_and_sorcery_noun',
      name: 'Words, Sword and Sorcery: Noun',
      description: 'The noun of an Art. Roll it with the matching verb table.',
      category: 'random-tables',
      rollType: '1d6',
      entries: ['Demon', 'Blood', 'Serpent', 'Shadow', 'Flesh', 'Fate']
    },
    folk_horror_verb: {
      id: 'folk_horror_verb',
      name: 'Words, Folk Horror: Verb',
      description: 'The verb of an Art. Roll it with the matching noun table.',
      category: 'random-tables',
      rollType: '1d6',
      entries: ['Curse', 'Ward', 'Scry', 'Bargain', 'Wither', 'Quicken']
    },
    folk_horror_noun: {
      id: 'folk_horror_noun',
      name: 'Words, Folk Horror: Noun',
      description: 'The noun of an Art. Roll it with the matching verb table.',
      category: 'random-tables',
      rollType: '1d6',
      entries: ['Blood', 'Hearth', 'Harvest', 'Dead', 'Weather', 'Names']
    },
    urban_fantasy_verb: {
      id: 'urban_fantasy_verb',
      name: 'Words, Urban Fantasy: Verb',
      description: 'The verb of an Art. Roll it with the matching noun table.',
      category: 'random-tables',
      rollType: '1d6',
      entries: ['Veil', 'Find', 'Ward', 'Charm', 'Break', 'Cross']
    },
    urban_fantasy_noun: {
      id: 'urban_fantasy_noun',
      name: 'Words, Urban Fantasy: Noun',
      description: 'The noun of an Art. Roll it with the matching verb table.',
      category: 'random-tables',
      rollType: '1d6',
      entries: ['Thresholds', 'Crowds', 'Names', 'Debts', 'Glass', 'The Dead']
    },
    occult_cyberpunk_verb: {
      id: 'occult_cyberpunk_verb',
      name: 'Words, Occult Cyberpunk: Verb',
      description: 'The verb of an Art. Roll it with the matching noun table.',
      category: 'random-tables',
      rollType: '1d6',
      entries: ['Trace', 'Jam', 'Possess', 'Forge', 'Wake', 'Erase']
    },
    occult_cyberpunk_noun: {
      id: 'occult_cyberpunk_noun',
      name: 'Words, Occult Cyberpunk: Noun',
      description: 'The noun of an Art. Roll it with the matching verb table.',
      category: 'random-tables',
      rollType: '1d6',
      entries: ['Signal', 'Machine', 'Memory', 'Ghost', 'Identity', 'Debt']
    },
    mythic_antiquity_verb: {
      id: 'mythic_antiquity_verb',
      name: 'Words, Mythic Antiquity: Verb',
      description: 'The verb of an Art. Roll it with the matching noun table.',
      category: 'random-tables',
      rollType: '1d6',
      entries: ['Beseech', 'Purify', 'Curse', 'Divine', 'Bless', 'Bind by Oath']
    },
    mythic_antiquity_noun: {
      id: 'mythic_antiquity_noun',
      name: 'Words, Mythic Antiquity: Noun',
      description: 'The noun of an Art. Roll it with the matching verb table.',
      category: 'random-tables',
      rollType: '1d6',
      entries: ['Kin', 'Field', 'Journey', 'War', 'Sea', 'Threshold']
    },
    science_fantasy_verb: {
      id: 'science_fantasy_verb',
      name: 'Words, Science Fantasy: Verb',
      description: 'The verb of an Art. Roll it with the matching noun table.',
      category: 'random-tables',
      rollType: '1d6',
      entries: ['Sense', 'Push', 'Shield', 'Link', 'Fold', 'Still']
    },
    science_fantasy_noun: {
      id: 'science_fantasy_noun',
      name: 'Words, Science Fantasy: Noun',
      description: 'The noun of an Art. Roll it with the matching verb table.',
      category: 'random-tables',
      rollType: '1d6',
      entries: ['Thought', 'Matter', 'Distance', 'Emotion', 'Time', 'Pattern']
    },
    traditions: {
      id: 'traditions',
      name: 'Traditions',
      description: 'What does this caster believe about why magic works?',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['The dead remember what the living forget', 'Every true thing has a number', 'The river is owed', 'Nothing is made, only moved', 'A name is a handle', 'Whatever is given comes back threefold'],
        ['The land is awake and listening', 'All magic is borrowed', 'What is written cannot be unwritten', 'Iron ends every bargain', 'The stars keep the accounts', 'Blood knows its own'],
        ['A thing wants to be whole again', 'Sleep is a door', 'Nothing online is deleted, only forgotten', 'The oldest law is hospitality', 'Every lock was once a promise', 'Fire is a guest and must be fed'],
        ['The gods trade and never give', 'Like calls to like', 'A circle keeps what a wall cannot', 'Speech makes things so', 'What is owed will be collected', 'The moon holds the leash'],
        ['Music was the first magic', 'Salt remembers the sea', 'Every house has someone who was there first', 'Pain is the only honest coin', 'Mirrors are the same room twice', 'A debt outlives the debtor'],
        ['Knowledge is a kind of theft', 'The body is a map of the world', 'Silence is a working too', 'Machines dream when nobody watches', 'Luck is a finite substance', 'The world was sung and can be resung'],
      ]
    },
    prices: {
      id: 'prices',
      name: 'Prices',
      description: 'What does a Yes, but... take? Rows 1 and 2 are Strain, rows 3 and 4 are Notice, rows 5 and 6 are Drift.',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['Drained', 'Hands Still Shaking', 'Voice Gone', 'Cold to the Bone', 'Nosebleed That Won\'t Stop', 'Cannot Sleep'],
        ['Hollow', 'A Year Older', 'Lost the Taste of Food', 'Forgot a Face', 'Hears It Still', 'Shadow Lags Behind'],
        ['A neighbor saw', 'A child saw, and will tell', 'An animal reacted, loudly', 'The authorities will hear by morning', 'A rival caster felt it', 'Someone grateful, who will talk'],
        ['The target knows who did it', 'The dead noticed', 'Something old woke and looked', 'It left a visible mark on the place', 'It was recorded', 'The patron\'s enemies took note'],
        ['It lasts half as long', 'It lasts far too long', 'It lands on the nearest wrong target', 'It works only while the caster watches', 'One detail is reversed', 'It works on everyone present'],
        ['It asks for a second working to end it', 'It answers a different question', 'It takes a shape the caster did not choose', 'It is louder than intended', 'It leaves a twin effect somewhere else', 'It works exactly as worded'],
      ]
    },
    links: {
      id: 'links',
      name: 'Links',
      description: 'What might tie this working to its target? Rows 1 and 2 are Likeness, rows 3 and 4 are Touch, rows 5 and 6 are things worth being a Cost.',
      category: 'random-tables',
      rollType: '2d6',
      entries: [
        ['A knot pulled tight', 'A candle pinched out', 'A key turned in empty air', 'A doll or a drawing', 'A mirror turned to the wall', 'A broken twig'],
        ['A circle of chalk or salt', 'A cup poured out', 'A thread cut', 'A coin placed on the tongue', 'A door opened to the night', 'A song sung backwards'],
        ['Hair or nail parings', 'A garment worn daily', 'A signature', 'A footprint lifted whole', 'A tool worn smooth by use', 'A tooth'],
        ['A letter in their hand', 'Earth from their threshold', 'A recording of their voice', 'Something they lost', 'Something they gave away', 'Water they washed in'],
        ['A wedding ring', 'The only map', 'A parent\'s keepsake', 'A weapon with a history', 'A letter never sent', 'The deed to the house'],
        ['A promise, broken aloud', 'A trophy won at great cost', 'A memory, given up', 'A friendship, betrayed', 'A name, surrendered', 'Years of one\'s life'],
      ]
    }
  }
};
