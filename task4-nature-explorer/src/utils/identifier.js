/**
 * Nature Object Identifier
 * 
 * In production, this would use:
 * - Google Cloud Vision API for image labeling
 * - TensorFlow Lite with a custom nature model
 * 
 * For the demo/MVP, we use a local mock classifier that
 * simulates AI identification with realistic responses.
 * 
 * Architecture supports easy swap to real API:
 *   identifyObject(imageUri) → { name, emoji, funFact, category, confidence }
 */

// Knowledge base of nature objects with fun facts
const NATURE_OBJECTS = [
  {
    name: 'Sunflower',
    emoji: '🌻',
    category: 'plant',
    funFact: 'Sunflowers can grow up to 12 feet tall! They always face the sun.',
    coins: 10,
  },
  {
    name: 'Butterfly',
    emoji: '🦋',
    category: 'insect',
    funFact: 'Butterflies taste with their feet! They have 12,000 eyes.',
    coins: 15,
  },
  {
    name: 'Oak Tree',
    emoji: '🌳',
    category: 'plant',
    funFact: 'An oak tree can live for over 1,000 years and make 70,000 acorns each year!',
    coins: 10,
  },
  {
    name: 'Ladybug',
    emoji: '🐞',
    category: 'insect',
    funFact: 'A ladybug can eat 5,000 insects in its lifetime! Their spots scare predators.',
    coins: 15,
  },
  {
    name: 'Robin',
    emoji: '🐦',
    category: 'bird',
    funFact: 'Robins can hear worms moving underground! They eat 14 feet of worms a day.',
    coins: 15,
  },
  {
    name: 'Mushroom',
    emoji: '🍄',
    category: 'fungi',
    funFact: 'The largest living thing on Earth is a mushroom! It covers 2,385 acres in Oregon.',
    coins: 12,
  },
  {
    name: 'Frog',
    emoji: '🐸',
    category: 'animal',
    funFact: 'Some frogs can freeze solid in winter and come back to life in spring!',
    coins: 15,
  },
  {
    name: 'Pine Cone',
    emoji: '🌲',
    category: 'plant',
    funFact: 'Pine cones open and close depending on the weather! They predict rain.',
    coins: 10,
  },
  {
    name: 'Snail',
    emoji: '🐌',
    category: 'animal',
    funFact: 'Snails have 14,000 teeth! They can sleep for 3 years without eating.',
    coins: 12,
  },
  {
    name: 'Daisy',
    emoji: '🌼',
    category: 'plant',
    funFact: 'A daisy is actually two flowers in one! The petals are one flower and the center is another.',
    coins: 10,
  },
  {
    name: 'Caterpillar',
    emoji: '🐛',
    category: 'insect',
    funFact: 'Caterpillars have 12 eyes but still have bad eyesight! They turn into butterflies.',
    coins: 12,
  },
  {
    name: 'Squirrel',
    emoji: '🐿️',
    category: 'animal',
    funFact: 'Squirrels plant thousands of trees each year because they forget where they buried their nuts!',
    coins: 15,
  },
  {
    name: 'Rose',
    emoji: '🌹',
    category: 'plant',
    funFact: 'The oldest rose bush is over 1,000 years old! It grows on a wall in Germany.',
    coins: 10,
  },
  {
    name: 'Dragonfly',
    emoji: '🪰',
    category: 'insect',
    funFact: 'Dragonflies can fly backwards! They have been around for 300 million years.',
    coins: 15,
  },
  {
    name: 'Turtle',
    emoji: '🐢',
    category: 'animal',
    funFact: 'Some turtles can breathe through their bottom! They can live for 150 years.',
    coins: 15,
  },
  {
    name: 'Cloud',
    emoji: '☁️',
    category: 'weather',
    funFact: 'A cloud can weigh more than a million pounds! They float because they spread out.',
    coins: 8,
  },
  {
    name: 'Rock',
    emoji: '🪨',
    category: 'geology',
    funFact: 'Some rocks are older than dinosaurs! The oldest rock on Earth is 4 billion years old.',
    coins: 8,
  },
  {
    name: 'Bee',
    emoji: '🐝',
    category: 'insect',
    funFact: 'Bees do a special dance to tell other bees where flowers are! Honey never goes bad.',
    coins: 15,
  },
];

// Badge definitions based on discovery milestones
const BADGE_DEFINITIONS = [
  { id: 'first_discovery', name: 'First Discovery', emoji: '🔰', requirement: 1 },
  { id: 'nature_curious', name: 'Nature Curious', emoji: '🔍', requirement: 3 },
  { id: 'explorer', name: 'Explorer', emoji: '🧭', requirement: 5 },
  { id: 'nature_expert', name: 'Nature Expert', emoji: '🎓', requirement: 10 },
  { id: 'master_naturalist', name: 'Master Naturalist', emoji: '🏆', requirement: 15 },
  { id: 'bug_hunter', name: 'Bug Hunter', emoji: '🐛', requirement: 3, category: 'insect' },
  { id: 'plant_lover', name: 'Plant Lover', emoji: '🌱', requirement: 3, category: 'plant' },
  { id: 'animal_friend', name: 'Animal Friend', emoji: '🐾', requirement: 3, category: 'animal' },
];

/**
 * Identify a nature object from an image
 * 
 * @param {string} imageUri - URI of the captured image
 * @returns {Promise<Object>} Identified object with name, emoji, funFact, coins
 * 
 * PRODUCTION NOTE:
 * Replace this function body with actual API call:
 * 
 * // Google Vision API:
 * const response = await fetch('https://vision.googleapis.com/v1/images:annotate', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({
 *     requests: [{
 *       image: { content: base64Image },
 *       features: [{ type: 'LABEL_DETECTION', maxResults: 5 }]
 *     }]
 *   })
 * });
 * 
 * // TensorFlow Lite:
 * const model = await tf.loadGraphModel('nature_model.tflite');
 * const predictions = model.predict(imageTensor);
 */
export async function identifyObject(imageUri) {
  // Simulate API delay (300-800ms — realistic for Vision API)
  await new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 500));

  // Randomly select a nature object (in production, this comes from the AI model)
  const randomIndex = Math.floor(Math.random() * NATURE_OBJECTS.length);
  const identified = NATURE_OBJECTS[randomIndex];

  return {
    ...identified,
    confidence: 0.85 + Math.random() * 0.14, // 85-99% confidence
    imageUri,
  };
}

/**
 * Check if any new badges are earned
 * 
 * @param {Array} discoveries - All discovered items
 * @returns {Array} Newly earned badges
 */
export function checkBadges(discoveries) {
  const earnedBadges = [];

  BADGE_DEFINITIONS.forEach((badge) => {
    let count;
    if (badge.category) {
      count = discoveries.filter((d) => d.category === badge.category).length;
    } else {
      count = discoveries.length;
    }

    if (count >= badge.requirement) {
      earnedBadges.push(badge);
    }
  });

  return earnedBadges;
}

/**
 * Get all available badges with progress
 */
export function getBadgesWithProgress(discoveries) {
  return BADGE_DEFINITIONS.map((badge) => {
    let count;
    if (badge.category) {
      count = discoveries.filter((d) => d.category === badge.category).length;
    } else {
      count = discoveries.length;
    }

    return {
      ...badge,
      progress: count,
      earned: count >= badge.requirement,
    };
  });
}
