// dataSuits.js - the four warrant suits, told apart by colour AND shape.
export const SUITS = [
  {
    id: "volt",
    name: "VOLT",
    glyph: "⚡",
    shape: "lightning bolt",
    color: "#ffd23e",
    dark: "#d98a00",
    role: "burst damage",
    counters: "charge",
    counterText: "VOLT ⚡ grounds a CHARGE intent",
    blurb: "Yellow bolts. Raw rooftop lightning, best at cracking a charging boss.",
  },
  {
    id: "blood",
    name: "BLOOD",
    glyph: "♥",
    shape: "heart",
    color: "#ff3b57",
    dark: "#c40f2e",
    role: "drain and heal",
    counters: "drain",
    counterText: "BLOOD ♥ refuses a DRAIN intent",
    blurb: "Red hearts. Stolen coolant and second-hand courage, keeps you alive.",
  },
  {
    id: "chip",
    name: "CHIP",
    glyph: "◆",
    shape: "diamond chip",
    color: "#ff2ea6",
    dark: "#c4007d",
    role: "bounty and combos",
    counters: "jam",
    counterText: "CHIP ◆ outbids a JAM intent",
    blurb: "Magenta diamonds. Casino chips from Blok M, they multiply the warrant.",
  },
  {
    id: "ghost",
    name: "GHOST",
    glyph: "♠",
    shape: "spade ghost",
    color: "#22e6ff",
    dark: "#0090b8",
    role: "shield and draw",
    counters: "attack",
    counterText: "GHOST ♠ slips an ATTACK intent",
    blurb: "Cyan spades. Dead signals off the elevated line, hard to hit, easy to draw.",
  },
];

export function suitById(id) {
  for (const suit of SUITS) {
    if (suit.id === id) return suit;
  }
  return SUITS[0];
}

export function suitForIntent(intentKind) {
  for (const suit of SUITS) {
    if (suit.counters === intentKind) return suit;
  }
  return null;
}

export function suitCounts(cards) {
  const counts = { volt: 0, blood: 0, chip: 0, ghost: 0 };
  for (const card of cards) {
    if (counts[card.suit] !== undefined) counts[card.suit] += 1;
  }
  return counts;
}

export function dominantSuit(cards) {
  const counts = suitCounts(cards);
  let best = SUITS[0];
  for (const suit of SUITS) {
    if (counts[suit.id] > counts[best.id]) best = suit;
  }
  return best;
}
