// dataCards.js - the 384-card warrant codex, built combinatorially:
// 12 archetypes x 8 suit-modifiers x 4 rarities = 384 playable cards,
// every one with a different effect mix. The archetype sets the rank
// (2..K) and the base job; the modifier picks the suit and twists the
// numbers; the rarity scales the whole card up. Nothing here is a
// reskin: change any axis and the card you play changes with it.

// ---- 12 archetypes: rank, job, base stats --------------------------
// power / shield / draw / heal / bounty are the street-rarity base.
export const ARCHETYPES = [
  { id: "spark-imp", rank: 2, label: "2", name: "Spark Imp",
    job: "free opening jab", cost: 0,
    power: 3, shield: 0, draw: 0, heal: 0, bounty: 2 },
  { id: "cable-rat", rank: 3, label: "3", name: "Cable Rat",
    job: "cheap card flow", cost: 1,
    power: 4, shield: 0, draw: 1, heal: 0, bounty: 3 },
  { id: "rain-sentry", rank: 4, label: "4", name: "Rain Sentry",
    job: "early guard", cost: 1,
    power: 3, shield: 4, draw: 0, heal: 0, bounty: 3 },
  { id: "duelist", rank: 5, label: "5", name: "Rooftop Duelist",
    job: "honest damage", cost: 1,
    power: 6, shield: 0, draw: 0, heal: 0, bounty: 4 },
  { id: "vault-runner", rank: 6, label: "6", name: "Vault Runner",
    job: "bounty with legs", cost: 2,
    power: 5, shield: 2, draw: 1, heal: 0, bounty: 7 },
  { id: "medic", rank: 7, label: "7", name: "Coolant Medic",
    job: "patch and poke", cost: 1,
    power: 4, shield: 3, draw: 0, heal: 4, bounty: 4 },
  { id: "bruiser", rank: 8, label: "8", name: "Grid Bruiser",
    job: "heavy swing", cost: 2,
    power: 9, shield: 3, draw: 0, heal: 0, bounty: 6 },
  { id: "phantom", rank: 9, label: "9", name: "Signal Phantom",
    job: "shield and slip", cost: 2,
    power: 6, shield: 6, draw: 1, heal: 0, bounty: 6 },
  { id: "herald", rank: 10, label: "10", name: "Jackpot Herald",
    job: "draw into greed", cost: 2,
    power: 8, shield: 0, draw: 2, heal: 0, bounty: 11 },
  { id: "jack", rank: 11, label: "J", name: "Jack of Antennas",
    job: "court card flow", cost: 2,
    power: 7, shield: 2, draw: 2, heal: 0, bounty: 7 },
  { id: "queen", rank: 12, label: "Q", name: "Queen of Odds",
    job: "court all-rounder", cost: 2,
    power: 9, shield: 5, draw: 1, heal: 3, bounty: 9 },
  { id: "king", rank: 13, label: "K", name: "King Blackout",
    job: "city goes dark", cost: 3,
    power: 15, shield: 4, draw: 0, heal: 4, bounty: 12 },
];

// ---- 8 suit-modifiers: two per suit, each a real twist -------------
// Deltas land on the archetype base before rarity scaling.
export const MODIFIERS = [
  { id: "overcharged", prefix: "Overcharged", suit: "volt",
    twist: "glass cannon: +3 power, -2 shield",
    power: 3, shield: -2, draw: 0, heal: 0, bounty: 0 },
  { id: "stormbound", prefix: "Stormbound", suit: "volt",
    twist: "armoured lightning: +2 power, +2 shield",
    power: 2, shield: 2, draw: 0, heal: 0, bounty: 1 },
  { id: "leeching", prefix: "Leeching", suit: "blood",
    twist: "drinks deep: +1 power, +4 heal",
    power: 1, shield: 0, draw: 0, heal: 4, bounty: 0 },
  { id: "crimson", prefix: "Crimson", suit: "blood",
    twist: "blood money: +3 heal, +3 bounty",
    power: 0, shield: 1, draw: 0, heal: 3, bounty: 3 },
  { id: "gilded", prefix: "Gilded", suit: "chip",
    twist: "pure payout: +6 bounty",
    power: 0, shield: 0, draw: 0, heal: 0, bounty: 6 },
  { id: "loaded", prefix: "Loaded", suit: "chip",
    twist: "rigged deck: +1 draw, +3 bounty, -1 power",
    power: -1, shield: 0, draw: 1, heal: 0, bounty: 3 },
  { id: "veiled", prefix: "Veiled", suit: "ghost",
    twist: "hard to hit: +4 shield, +1 draw",
    power: 0, shield: 4, draw: 1, heal: 0, bounty: 0 },
  { id: "phantom", prefix: "Phantom", suit: "ghost",
    twist: "strikes from fog: +2 power, +3 shield",
    power: 2, shield: 3, draw: 0, heal: 0, bounty: 1 },
];

// ---- 4 rarities: the same card, four power levels ------------------
// Bonuses are flat so a street card stays honest and a legendary
// King really does black out the city.
export const RARITIES = [
  { id: "street", name: "Street", mark: "", tier: 1,
    power: 0, shield: 0, draw: 0, heal: 0, bounty: 0 },
  { id: "rare", name: "Rare", mark: "◆", tier: 1,
    power: 2, shield: 1, draw: 0, heal: 1, bounty: 2 },
  { id: "epic", name: "Epic", mark: "◆◆", tier: 2,
    power: 4, shield: 3, draw: 0, heal: 2, bounty: 5 },
  { id: "legendary", name: "Legendary", mark: "★", tier: 3,
    power: 7, shield: 5, draw: 1, heal: 4, bounty: 9 },
];

function stat(base, modifierDelta, rarityBonus) {
  return Math.max(0, base + modifierDelta + rarityBonus);
}

function effectText(card) {
  const parts = [`Deal ${card.power}`];
  if (card.shield > 0) parts.push(`shield ${card.shield}`);
  if (card.heal > 0) parts.push(`heal ${card.heal}`);
  if (card.draw > 0) parts.push(`draw ${card.draw}`);
  parts.push(`bounty +${card.bounty}`);
  return `${parts.join(", ")}.`;
}

function buildCard(archetype, modifier, rarity) {
  const card = {
    id: `${modifier.id}-${archetype.id}-${rarity.id}`,
    suit: modifier.suit,
    rank: archetype.rank,
    label: archetype.label,
    cost: archetype.cost,
    archetype: archetype.id,
    archetypeName: archetype.name,
    modifier: modifier.id,
    modifierName: modifier.prefix,
    rarity: rarity.id,
    rarityName: rarity.name,
    rarityMark: rarity.mark,
    power: stat(archetype.power, modifier.power, rarity.power),
    shield: stat(archetype.shield, modifier.shield, rarity.shield),
    draw: stat(archetype.draw, modifier.draw, rarity.draw),
    heal: stat(archetype.heal, modifier.heal, rarity.heal),
    bounty: stat(archetype.bounty, modifier.bounty, rarity.bounty),
    name: `${modifier.prefix} ${archetype.name}`,
  };
  if (rarity.id === "legendary") card.name += " ★";
  card.text = effectText(card);
  return card;
}

// The full codex: 12 x 8 x 4 = 384 cards, generated once at load.
export const CARDS = [];
for (const archetype of ARCHETYPES) {
  for (const modifier of MODIFIERS) {
    for (const rarity of RARITIES) {
      CARDS.push(buildCard(archetype, modifier, rarity));
    }
  }
}

export function cardById(id) {
  for (const card of CARDS) {
    if (card.id === id) return card;
  }
  return CARDS[0];
}

export function cardsOfSuit(suitId) {
  return CARDS.filter((card) => card.suit === suitId);
}

export function cardsOfArchetype(archetypeId) {
  return CARDS.filter((card) => card.archetype === archetypeId);
}

export function cardsOfRarity(rarityId) {
  return CARDS.filter((card) => card.rarity === rarityId);
}

// A balanced 20-card hunting deck: the street printing of four
// signature modifiers across the low archetypes, every suit twice.
export function starterDeckIds() {
  const modifiers = ["overcharged", "leeching", "gilded", "veiled"];
  const ranks = [2, 3, 4, 5, 7];
  const ids = [];
  for (const modifier of modifiers) {
    for (const rank of ranks) {
      const found = CARDS.find((card) => card.modifier === modifier
        && card.rank === rank && card.rarity === "street");
      if (found) ids.push(found.id);
    }
  }
  return ids;
}

// Rewards climb the rarity ladder with the boss tier: street and
// rare printings early, epics mid-ladder, legendaries at the top.
export function rewardPoolIds(tier) {
  const wanted = tier >= 3
    ? ["epic", "legendary"]
    : tier >= 2 ? ["rare", "epic"] : ["street", "rare"];
  const minRank = tier >= 3 ? 7 : tier >= 2 ? 5 : 4;
  return CARDS
    .filter((card) => wanted.includes(card.rarity) && card.rank >= minRank)
    .map((card) => card.id);
}
