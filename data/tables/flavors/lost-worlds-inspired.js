/**
 * Lost Worlds Inspiration
 * D66 random tables
 */

export default {
  supplement: {
    id: 'lost-worlds-inspired',
    name: 'Lost Worlds Inspiration',
    version: '1.0',
    enabled: true,
    flavorOf: 'get-inspired'
  },

  tables: {
    verbs: {
      id: 'verbs',
      name: 'Verbs',
      category: 'get-inspired',
      rollType: '2d6',
      entries: [
        ['Discover', 'Flee', 'Hunt', 'Navigate', 'Adapt', 'Survive'],
        ['Explore', 'Excavate', 'Decode', 'Resist', 'Trade', 'Preserve'],
        ['Track', 'Map', 'Illuminate', 'Hide', 'Escape', 'Defend'],
        ['Observe', 'Photograph', 'Capture', 'Confront', 'Negotiate', 'Protect'],
        ['Descend', 'Climb', 'Swim', 'Stampede', 'Evolve', 'Betray'],
        ['Awaken', 'Destroy', 'Build', 'Steal', 'Befriend', 'Prove'],
      ]
    },
    adjectives: {
      id: 'adjectives',
      name: 'Adjectives',
      category: 'get-inspired',
      rollType: '2d6',
      entries: [
        ['Ancient', 'Prehistoric', 'Impossible', 'Time-Lost', 'Colossal', 'Crystal'],
        ['Hidden', 'Forgotten', 'Forbidden', 'Lost', 'Sacred', 'Cursed'],
        ['Massive', 'Tiny', 'Luminous', 'Poisonous', 'Magnetic', 'Volcanic'],
        ['Evolved', 'Savage', 'Hybrid', 'Symbiotic', 'Parasitic', 'Predatory'],
        ['Silent', 'Chaotic', 'Shifting', 'Frozen', 'Flooded', 'Pulsing'],
        ['Golden', 'Rival', 'Stolen', 'Fraudulent', 'Glowing', 'Doomed'],
      ]
    },
    nouns: {
      id: 'nouns',
      name: 'Nouns',
      category: 'get-inspired',
      rollType: '2d6',
      entries: [
        ['Beast', 'Relic', 'Ruin', 'Valley', 'Cavern', 'Island'],
        ['Discovery', 'Machine', 'Lost Race', 'Herd', 'Phenomenon', 'Mystery'],
        ['Passage', 'Cliff', 'Chamber', 'Temple', 'Camp', 'Archive'],
        ['Predator', 'Guardian', 'Survivor', 'Guide', 'Rival', 'Backer'],
        ['Crystal', 'Radium', 'Time', 'Map', 'Photograph', 'Specimen'],
        ['Egg', 'Nest', 'Bone', 'Fire', 'River', 'Proof'],
      ]
    }
  }
};
