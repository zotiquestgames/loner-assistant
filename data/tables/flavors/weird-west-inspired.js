/**
 * Weird West Inspiration
 * D66 random tables
 */

export default {
  supplement: {
    id: 'weird-west-inspired',
    name: 'Weird West Inspiration',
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
        ['Track', 'Bury', 'Draw', 'Hex', 'Bind', 'Haunt'],
        ['Reckon', 'Ride', 'Owe', 'Unearth', 'Burn', 'Damn'],
        ['Consecrate', 'Bargain', 'Mark', 'Betray', 'Return', 'Hollow'],
        ['Wander', 'Curse', 'Summon', 'Reclaim', 'Shoot', 'Survive'],
        ['Dig', 'Flee', 'Witness', 'Hang', 'Follow', 'Lose'],
        ['Cross', 'Pay', 'Wake', 'Close', 'Break', 'Carry'],
      ]
    },
    adjectives: {
      id: 'adjectives',
      name: 'Adjectives',
      category: 'get-inspired',
      rollType: '2d6',
      entries: [
        ['Cursed', 'Hollow', 'Marked', 'Brimstone', 'Silver', 'Salt-White'],
        ['Restless', 'Infernal', 'Weathered', 'Sundered', 'Iron', 'Pale'],
        ['Scorched', 'Ancient', 'Rusted', 'Dry', 'Spectral', 'Blood-Soaked'],
        ['Bound', 'Twisted', 'Faithful', 'Unhallowed', 'Claimed', 'Lost'],
        ['Broken', 'Scarred', 'Blessed', 'Strange', 'Dark', 'Old'],
        ['Spent', 'True', 'Cold', 'Desperate', 'Forgotten', 'Wrong'],
      ]
    },
    nouns: {
      id: 'nouns',
      name: 'Nouns',
      category: 'get-inspired',
      rollType: '2d6',
      entries: [
        ['Gold', 'Rope', 'Revolver', 'Grave', 'Contract', 'Spirit'],
        ['Trail', 'Mine', 'Brand', 'Debt', 'Salt', 'Rail'],
        ['Cross', 'Dust', 'Bounty', 'Campfire', 'Gallows', 'Horse'],
        ['Badge', 'Compass', 'Hex', 'Wound', 'Canyon', 'Saloon'],
        ['Church', 'Lantern', 'Blood', 'River', 'Frontier', 'Shadow'],
        ['Oath', 'Bullet', 'Hand', 'Bone', 'Map', 'Door'],
      ]
    }
  }
};
