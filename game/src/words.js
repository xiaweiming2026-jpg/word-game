// The compound words Word Forge is built from, each with the parts it is forged
// from and a one-line hint. All words and hints are original writing for this
// game; they are common English compounds, listed here by hand.

/**
 * One forgeable word: `word` is the answer, `parts` are the tiles it is forged
 * from, in order, and `hint` is the clue the player sees.
 */
export const COMPOUNDS = [
  { word: 'SUNFLOWER', parts: ['SUN', 'FLOWER'], hint: 'a tall flower that turns to follow the sun' },
  { word: 'RAINBOW', parts: ['RAIN', 'BOW'], hint: 'a curve of colour in the sky after rain' },
  { word: 'SUNSHINE', parts: ['SUN', 'SHINE'], hint: 'bright light from the sun on a clear day' },
  { word: 'MOONLIGHT', parts: ['MOON', 'LIGHT'], hint: 'the soft light of the moon at night' },
  { word: 'STARFISH', parts: ['STAR', 'FISH'], hint: 'a five-armed sea creature shaped like a star' },
  { word: 'SEASHELL', parts: ['SEA', 'SHELL'], hint: 'the hard case a sea animal leaves on the beach' },
  { word: 'BUTTERFLY', parts: ['BUTTER', 'FLY'], hint: 'a bright insect with wide coloured wings' },
  { word: 'FIREFLY', parts: ['FIRE', 'FLY'], hint: 'a small beetle that glows in the dark' },
  { word: 'DRAGONFLY', parts: ['DRAGON', 'FLY'], hint: 'a long thin insect with clear wings that darts over water' },
  { word: 'LADYBUG', parts: ['LADY', 'BUG'], hint: 'a small red beetle with black spots' },
  { word: 'HONEYMOON', parts: ['HONEY', 'MOON'], hint: 'a holiday a couple take just after their wedding' },
  { word: 'HONEYCOMB', parts: ['HONEY', 'COMB'], hint: 'the wax cells where bees store honey' },
  { word: 'WATERMELON', parts: ['WATER', 'MELON'], hint: 'a big green fruit with juicy red flesh' },
  { word: 'PINEAPPLE', parts: ['PINE', 'APPLE'], hint: 'a spiky tropical fruit with sweet yellow flesh' },
  { word: 'STRAWBERRY', parts: ['STRAW', 'BERRY'], hint: 'a small red fruit with its seeds on the outside' },
  { word: 'BLACKBERRY', parts: ['BLACK', 'BERRY'], hint: 'a dark purple fruit from a thorny bush' },
  { word: 'BLUEBERRY', parts: ['BLUE', 'BERRY'], hint: 'a small round blue fruit' },
  { word: 'FOOTBALL', parts: ['FOOT', 'BALL'], hint: 'a game kicked around a field with a round ball' },
  { word: 'BASKETBALL', parts: ['BASKET', 'BALL'], hint: 'a game where you shoot a ball through a high hoop' },
  { word: 'BASEBALL', parts: ['BASE', 'BALL'], hint: 'a game of bat and ball played around four bases' },
  { word: 'SNOWMAN', parts: ['SNOW', 'MAN'], hint: 'a figure built from rolled snow with a carrot nose' },
  { word: 'SNOWFLAKE', parts: ['SNOW', 'FLAKE'], hint: 'a tiny crystal of ice that falls from the sky' },
  { word: 'SNOWBALL', parts: ['SNOW', 'BALL'], hint: 'a ball of packed snow, thrown in a fight' },
  { word: 'RAINCOAT', parts: ['RAIN', 'COAT'], hint: 'a waterproof coat for wet weather' },
  { word: 'RAINDROP', parts: ['RAIN', 'DROP'], hint: 'a single drop of rain' },
  { word: 'RAINSTORM', parts: ['RAIN', 'STORM'], hint: 'a heavy fall of rain with wind' },
  { word: 'WINDMILL', parts: ['WIND', 'MILL'], hint: 'a tall tower with sails that turn in the wind' },
  { word: 'FIREWORK', parts: ['FIRE', 'WORK'], hint: 'a rocket that bursts into coloured sparks' },
  { word: 'FIREPLACE', parts: ['FIRE', 'PLACE'], hint: 'the hearth where a fire burns in a house' },
  { word: 'CAMPFIRE', parts: ['CAMP', 'FIRE'], hint: 'an outdoor fire for cooking and warmth' },
  { word: 'BOOKCASE', parts: ['BOOK', 'CASE'], hint: 'a shelf where books are kept' },
  { word: 'BOOKMARK', parts: ['BOOK', 'MARK'], hint: 'a slip that saves your place in a book' },
  { word: 'NOTEBOOK', parts: ['NOTE', 'BOOK'], hint: 'a book of blank pages for writing notes' },
  { word: 'TEXTBOOK', parts: ['TEXT', 'BOOK'], hint: 'a book used for study in a class' },
  { word: 'KEYBOARD', parts: ['KEY', 'BOARD'], hint: 'the board of keys you type on' },
  { word: 'MAILBOX', parts: ['MAIL', 'BOX'], hint: 'a box where letters are delivered' },
  { word: 'TOOTHBRUSH', parts: ['TOOTH', 'BRUSH'], hint: 'a small brush for cleaning your teeth' },
  { word: 'PLAYGROUND', parts: ['PLAY', 'GROUND'], hint: 'an outdoor place with swings and slides' },
  { word: 'BACKPACK', parts: ['BACK', 'PACK'], hint: 'a bag carried on your back' },
  { word: 'BIRTHDAY', parts: ['BIRTH', 'DAY'], hint: 'the day each year you celebrate being born' },
  { word: 'ICE CREAM CONE', parts: ['ICE', 'CREAM', 'CONE'], hint: 'a crisp cone that holds scoops of ice cream' },
  { word: 'CHOCOLATE CHIP COOKIE', parts: ['CHOCOLATE', 'CHIP', 'COOKIE'], hint: 'a sweet biscuit studded with bits of chocolate' },
  { word: 'PEANUT BUTTER SANDWICH', parts: ['PEANUT', 'BUTTER', 'SANDWICH'], hint: 'bread spread with ground peanuts' },
  { word: 'PEANUT BUTTER CUP', parts: ['PEANUT', 'BUTTER', 'CUP'], hint: 'a chocolate cup filled with peanut butter' },
  { word: 'ICE CREAM SANDWICH', parts: ['ICE', 'CREAM', 'SANDWICH'], hint: 'ice cream pressed between two biscuits' },
  { word: 'ICE CREAM CAKE', parts: ['ICE', 'CREAM', 'CAKE'], hint: 'a cake made of frozen ice cream' },
  { word: 'HOT FUDGE SUNDAE', parts: ['HOT', 'FUDGE', 'SUNDAE'], hint: 'ice cream topped with warm chocolate sauce' },
  { word: 'ROOT BEER FLOAT', parts: ['ROOT', 'BEER', 'FLOAT'], hint: 'ice cream floating in fizzy root beer' },
];

import { shuffled } from './random.js';
import { RACK_SIZE } from './config.js';

/**
 * Every unordered pair of parts that appears together in some compound. A rack
 * is fair only when no two of its tiles make a compound other than the target,
 * so decoys are picked against this set.
 */
function forbiddenPairs() {
  const pairs = new Set();
  for (const entry of COMPOUNDS) {
    for (let first = 0; first < entry.parts.length; first += 1) {
      for (let second = first + 1; second < entry.parts.length; second += 1) {
        const pair = [entry.parts[first], entry.parts[second]].sort().join('|');
        pairs.add(pair);
      }
    }
  }
  return pairs;
}

const FORBIDDEN = forbiddenPairs();

/** Whether two parts ever sit together in a compound. */
function pairsWith(first, second) {
  return FORBIDDEN.has([first, second].sort().join('|'));
}

/**
 * One round of play: the target compound, and a rack of RACK_SIZE tiles holding
 * the target's parts and decoys. Decoys are parts from other compounds, picked
 * so that no two tiles on the rack form any compound except the target itself.
 */
export function buildRound(target, random) {
  const rack = target.parts.slice();
  const decoyPool = shuffled(
    COMPOUNDS.flatMap((entry) => entry.parts).filter((part) => !target.parts.includes(part)),
    random,
  );
  for (const part of decoyPool) {
    if (rack.length >= RACK_SIZE) break;
    if (rack.includes(part)) continue;
    if (rack.some((held) => pairsWith(part, held))) continue;
    rack.push(part);
  }
  return { target, rack: shuffled(rack, random) };
}

/** The compounds for one game, in play order, with no word twice. */
export function pickGameWords(random, count) {
  return shuffled(COMPOUNDS, random).slice(0, count);
}
