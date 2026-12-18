// comboRules.js - 16 combo chains; one hand of played cards can fire
// several at once, which is where the multiplier really climbs.
import { suitCounts } from "./dataSuits.js";

export const COMBOS = [
  {
    id: "pair", short: "PAIR", name: "PAIR OF WARRANTS", icon: "👥",
    rule: "Two cards of the same rank",
    multBonus: 1, bountyBonus: 10,
    blurb: "Same number, double trouble.",
  },
  {
    id: "trips", short: "TRIPS", name: "TRIPLE STAMP", icon: "🔱",
    rule: "Three cards of the same rank",
    multBonus: 2, bountyBonus: 26,
    blurb: "The office stamps it three times. It must be true.",
  },
  {
    id: "flush", short: "FLUSH", name: "NEON FLUSH", icon: "🌈",
    rule: "Three cards of the same suit",
    multBonus: 1, bountyBonus: 16,
    blurb: "One colour, one shape, no mercy.",
  },
  {
    id: "run", short: "RUN x3", name: "ROOFTOP RUN", icon: "🪜",
    rule: "Three ranks in a row",
    multBonus: 1, bountyBonus: 16,
    blurb: "Across the rooftops without touching the street.",
  },
  {
    id: "full-circuit", short: "CIRCUIT", name: "FULL CIRCUIT", icon: "🔌",
    rule: "All four suits in one turn",
    multBonus: 2, bountyBonus: 30,
    blurb: "Volt, blood, chip and ghost: the whole grid lights up.",
  },
  {
    id: "overclock", short: "OVERCLOCK", name: "OVERCLOCK", icon: "🚀",
    rule: "Spend 6 or more energy in one turn",
    multBonus: 2, bountyBonus: 24,
    blurb: "Every fan in Jakarta spins a little faster.",
  },
  {
    id: "quad", short: "QUAD", name: "QUAD WARRANT", icon: "4️⃣",
    rule: "Four cards of the same rank",
    multBonus: 3, bountyBonus: 60,
    blurb: "Four stamps, four suits, one very nervous boss.",
  },
  {
    id: "two-pair", short: "2-PAIR", name: "TWO-PAIR TRAP", icon: "👯",
    rule: "Two different pairs in one turn",
    multBonus: 2, bountyBonus: 34,
    blurb: "Double trouble, twice over, no escape hatch.",
  },
  {
    id: "grand-run", short: "RUN x4", name: "GRAND RUN", icon: "🌉",
    rule: "Four ranks in a row",
    multBonus: 2, bountyBonus: 40,
    blurb: "Four rooftops, one leap, zero street contact.",
  },
  {
    id: "royal-court", short: "COURT", name: "ROYAL COURT", icon: "♟️",
    rule: "Jack, Queen and King in one turn",
    multBonus: 3, bountyBonus: 55,
    blurb: "The whole court signs your warrant in gold ink.",
  },
  {
    id: "full-house", short: "HOUSE", name: "FULL HOUSE", icon: "🏠",
    rule: "Three of a rank plus a pair in one turn",
    multBonus: 3, bountyBonus: 58,
    blurb: "Every room in the house is armed.",
  },
  {
    id: "low-run", short: "LOW RUN", name: "LOW RUN", icon: "🌧️",
    rule: "Ranks 2-3-4-5 in one turn",
    multBonus: 2, bountyBonus: 38,
    blurb: "Street cards, rooftop payoff.",
  },
  {
    id: "high-run", short: "HIGH RUN", name: "HIGH RUN", icon: "🏙️",
    rule: "Ranks 10-J-Q-K in one turn",
    multBonus: 3, bountyBonus: 62,
    blurb: "The court climbs the skyline in order.",
  },
  {
    id: "rainbow-run", short: "RAINBOW", name: "RAINBOW RUN", icon: "🌈",
    rule: "A run of three plus all four suits in one turn",
    multBonus: 3, bountyBonus: 66,
    blurb: "Every colour of neon, one staircase.",
  },
  {
    id: "grand-flush", short: "G-FLUSH", name: "GRAND FLUSH", icon: "🎴",
    rule: "Four cards of the same suit in one turn",
    multBonus: 3, bountyBonus: 60,
    blurb: "One suit floods the whole table.",
  },
  {
    id: "surge", short: "SURGE", name: "SURGE", icon: "🔋",
    rule: "Spend 9 or more energy in one turn",
    multBonus: 3, bountyBonus: 64,
    blurb: "The grid screams. The pot doubles down.",
  },
];

export function comboById(id) {
  for (const combo of COMBOS) {
    if (combo.id === id) return combo;
  }
  return COMBOS[0];
}

function rankCounts(cards) {
  const counts = new Map();
  for (const card of cards) {
    counts.set(card.rank, (counts.get(card.rank) || 0) + 1);
  }
  return counts;
}

function hasPair(cards) {
  for (const count of rankCounts(cards).values()) {
    if (count >= 2) return true;
  }
  return false;
}

function hasTrips(cards) {
  for (const count of rankCounts(cards).values()) {
    if (count >= 3) return true;
  }
  return false;
}

function hasFlush(cards) {
  const counts = suitCounts(cards);
  return Object.values(counts).some((count) => count >= 3);
}

function hasRun(cards) {
  const ranks = new Set(cards.map((card) => card.rank));
  for (const rank of ranks) {
    if (ranks.has(rank + 1) && ranks.has(rank + 2)) return true;
  }
  return false;
}

function hasFullCircuit(cards) {
  const counts = suitCounts(cards);
  return Object.values(counts).every((count) => count >= 1);
}

function hasOverclock(cards) {
  const spent = cards.reduce((sum, card) => sum + card.cost, 0);
  return spent >= 6;
}

function hasQuad(cards) {
  for (const count of rankCounts(cards).values()) {
    if (count >= 4) return true;
  }
  return false;
}

function hasTwoPair(cards) {
  let pairs = 0;
  for (const count of rankCounts(cards).values()) {
    if (count >= 2) pairs += 1;
  }
  return pairs >= 2;
}

function hasGrandRun(cards) {
  const ranks = new Set(cards.map((card) => card.rank));
  for (const rank of ranks) {
    if (ranks.has(rank + 1) && ranks.has(rank + 2) && ranks.has(rank + 3)) {
      return true;
    }
  }
  return false;
}

function hasRoyalCourt(cards) {
  const ranks = new Set(cards.map((card) => card.rank));
  return ranks.has(11) && ranks.has(12) && ranks.has(13);
}

function hasFullHouse(cards) {
  const counts = [...rankCounts(cards).values()];
  return counts.some((count) => count >= 3)
    && counts.filter((count) => count >= 2).length >= 2;
}

function hasLowRun(cards) {
  const ranks = new Set(cards.map((card) => card.rank));
  return [2, 3, 4, 5].every((rank) => ranks.has(rank));
}

function hasHighRun(cards) {
  const ranks = new Set(cards.map((card) => card.rank));
  return [10, 11, 12, 13].every((rank) => ranks.has(rank));
}

function hasRainbowRun(cards) {
  return hasRun(cards) && hasFullCircuit(cards);
}

function hasGrandFlush(cards) {
  const counts = suitCounts(cards);
  return Object.values(counts).some((count) => count >= 4);
}

function hasSurge(cards) {
  const spent = cards.reduce((sum, card) => sum + card.cost, 0);
  return spent >= 9;
}

const DETECTORS = {
  pair: hasPair,
  trips: hasTrips,
  flush: hasFlush,
  run: hasRun,
  "full-circuit": hasFullCircuit,
  overclock: hasOverclock,
  quad: hasQuad,
  "two-pair": hasTwoPair,
  "grand-run": hasGrandRun,
  "royal-court": hasRoyalCourt,
  "full-house": hasFullHouse,
  "low-run": hasLowRun,
  "high-run": hasHighRun,
  "rainbow-run": hasRainbowRun,
  "grand-flush": hasGrandFlush,
  surge: hasSurge,
};

// Returns the combos that newly complete when `playedThisTurn` is the set.
// The caller passes the already-announced ids so each combo fires once.
export function detectNewCombos(playedThisTurn, alreadyAnnounced) {
  const fresh = [];
  for (const combo of COMBOS) {
    if (alreadyAnnounced.includes(combo.id)) continue;
    if (DETECTORS[combo.id](playedThisTurn)) fresh.push(combo);
  }
  return fresh;
}

export function comboHints(handCards, playedThisTurn) {
  // Friendly hints: what the cards still in hand could complete this turn.
  const hints = [];
  const combined = playedThisTurn.concat(handCards);
  for (const combo of COMBOS) {
    if (DETECTORS[combo.id](playedThisTurn)) continue;
    if (DETECTORS[combo.id](combined)) {
      hints.push(`the ${combo.name} is in reach`);
    }
    if (hints.length >= 3) break;
  }
  return hints;
}

export function previewComboScore(playedThisTurn) {
  let multBonus = 0;
  let bountyBonus = 0;
  for (const combo of COMBOS) {
    if (DETECTORS[combo.id](playedThisTurn)) {
      multBonus += combo.multBonus;
      bountyBonus += combo.bountyBonus;
    }
  }
  return { multBonus, bountyBonus };
}
