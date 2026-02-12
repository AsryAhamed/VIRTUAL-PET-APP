export const PET_TYPES = {
  dog: {
    name: 'Dog',
    emoji: '🐕',
    sounds: ['Woof!', 'Bark!', 'Arf!'],
    evolutionStages: ['Puppy', 'Dog', 'Big Dog'],
    color: 'bg-amber-500'
  },
  cat: {
    name: 'Cat',
    emoji: '🐱',
    sounds: ['Meow!', 'Purr~', 'Mrow!'],
    evolutionStages: ['Kitten', 'Cat', 'Big Cat'],
    color: 'bg-orange-500'
  },
  rabbit: {
    name: 'Rabbit',
    emoji: '🐰',
    sounds: ['Squeak!', 'Hop!', '*sniff*'],
    evolutionStages: ['Bunny', 'Rabbit', 'Big Rabbit'],
    color: 'bg-pink-500'
  },
  bird: {
    name: 'Bird',
    emoji: '🐦',
    sounds: ['Tweet!', 'Chirp!', 'Sing~'],
    evolutionStages: ['Chick', 'Bird', 'Big Bird'],
    color: 'bg-blue-500'
  }
};

export const INITIAL_STATS = {
  hunger: 100,
  energy: 100,
  happiness: 100,
  health: 100
};

export const STAT_DECREASE_RATE = {
  hunger: 0.5,
  energy: 0.3,
  happiness: 0.4
};

export const ACTION_EFFECTS = {
  feed: { hunger: 30, happiness: 5, energy: -5 },
  play: { happiness: 25, energy: -15, hunger: -10 },
  sleep: { energy: 40, happiness: 5, hunger: -10 },
  clean: { happiness: 20, health: 10 }
};

export const EVOLUTION_THRESHOLDS = {
  stage1: 0,    // Days 0-2
  stage2: 3,    // Days 3-6
  stage3: 7     // Days 7+
};

export const PET_MOODS = {
  happy: { emoji: '😊', message: 'I\'m so happy!' },
  hungry: { emoji: '😋', message: 'I\'m hungry!' },
  tired: { emoji: '😴', message: 'I\'m sleepy...' },
  sad: { emoji: '😢', message: 'I need attention...' },
  sick: { emoji: '🤒', message: 'I don\'t feel well...' },
  energetic: { emoji: '🤗', message: 'Let\'s play!' }
};