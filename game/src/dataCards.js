// dataCards.js - all 96 warrant cards: 24 per suit (two sets of ranks
// 2..K), every one a real choice with a different effect mix.
// Fields: rank (combo value), cost (energy), power (damage), shield, draw,
// heal, bounty (pending points before the multiplier), text (shown on card).
export const CARDS = [
  // ---- VOLT: burst damage, counters CHARGE ----
  { id: "volt-2", suit: "volt", rank: 2, label: "2", cost: 0, power: 3, shield: 0, draw: 0, heal: 0, bounty: 2, name: "Static Kiss", text: "Deal 3. Free spark." },
  { id: "volt-3", suit: "volt", rank: 3, label: "3", cost: 1, power: 5, shield: 0, draw: 0, heal: 0, bounty: 3, name: "Kopaja Spark", text: "Deal 5." },
  { id: "volt-4", suit: "volt", rank: 4, label: "4", cost: 1, power: 4, shield: 0, draw: 1, heal: 0, bounty: 3, name: "Cable Whip", text: "Deal 4, draw 1." },
  { id: "volt-5", suit: "volt", rank: 5, label: "5", cost: 1, power: 6, shield: 0, draw: 0, heal: 0, bounty: 4, name: "Monas Arc", text: "Deal 6." },
  { id: "volt-6", suit: "volt", rank: 6, label: "6", cost: 2, power: 9, shield: 0, draw: 0, heal: 0, bounty: 5, name: "Substation Slam", text: "Deal 9." },
  { id: "volt-7", suit: "volt", rank: 7, label: "7", cost: 1, power: 5, shield: 3, draw: 0, heal: 0, bounty: 4, name: "Faraday Coat", text: "Deal 5, shield 3." },
  { id: "volt-8", suit: "volt", rank: 8, label: "8", cost: 2, power: 8, shield: 0, draw: 1, heal: 0, bounty: 6, name: "TransJakarta Surge", text: "Deal 8, draw 1." },
  { id: "volt-9", suit: "volt", rank: 9, label: "9", cost: 2, power: 11, shield: 0, draw: 0, heal: 0, bounty: 7, name: "Rooftop Thunder", text: "Deal 11." },
  { id: "volt-10", suit: "volt", rank: 10, label: "10", cost: 3, power: 15, shield: 0, draw: 0, heal: 0, bounty: 9, name: "Grid Reaper", text: "Deal 15." },
  { id: "volt-j", suit: "volt", rank: 11, label: "J", cost: 2, power: 7, shield: 0, draw: 2, heal: 0, bounty: 7, name: "Jack of Antennas", text: "Deal 7, draw 2." },
  { id: "volt-q", suit: "volt", rank: 12, label: "Q", cost: 2, power: 10, shield: 5, draw: 0, heal: 0, bounty: 8, name: "Queen of the Grid", text: "Deal 10, shield 5." },
  { id: "volt-k", suit: "volt", rank: 13, label: "K", cost: 3, power: 18, shield: 0, draw: 0, heal: 0, bounty: 12, name: "King Blackout", text: "Deal 18. City goes dark." },
  // ---- BLOOD: drain and heal, counters DRAIN ----
  { id: "blood-2", suit: "blood", rank: 2, label: "2", cost: 0, power: 2, shield: 0, draw: 0, heal: 2, bounty: 2, name: "Coolant Sip", text: "Deal 2, heal 2." },
  { id: "blood-3", suit: "blood", rank: 3, label: "3", cost: 1, power: 4, shield: 0, draw: 0, heal: 3, bounty: 3, name: "Warung Transfusion", text: "Deal 4, heal 3." },
  { id: "blood-4", suit: "blood", rank: 4, label: "4", cost: 1, power: 3, shield: 4, draw: 0, heal: 2, bounty: 3, name: "Bandage Protocol", text: "Deal 3, shield 4, heal 2." },
  { id: "blood-5", suit: "blood", rank: 5, label: "5", cost: 1, power: 5, shield: 0, draw: 0, heal: 4, bounty: 4, name: "Heart Siphon", text: "Deal 5, heal 4." },
  { id: "blood-6", suit: "blood", rank: 6, label: "6", cost: 2, power: 7, shield: 0, draw: 0, heal: 5, bounty: 5, name: "Red Line Pump", text: "Deal 7, heal 5." },
  { id: "blood-7", suit: "blood", rank: 7, label: "7", cost: 1, power: 4, shield: 0, draw: 1, heal: 3, bounty: 4, name: "Pulse Reader", text: "Deal 4, heal 3, draw 1." },
  { id: "blood-8", suit: "blood", rank: 8, label: "8", cost: 2, power: 8, shield: 4, draw: 0, heal: 4, bounty: 6, name: "Iron Lung", text: "Deal 8, shield 4, heal 4." },
  { id: "blood-9", suit: "blood", rank: 9, label: "9", cost: 2, power: 9, shield: 0, draw: 0, heal: 6, bounty: 7, name: "Vampire Router", text: "Deal 9, heal 6." },
  { id: "blood-10", suit: "blood", rank: 10, label: "10", cost: 3, power: 12, shield: 0, draw: 0, heal: 8, bounty: 9, name: "Pemuda Surge", text: "Deal 12, heal 8." },
  { id: "blood-j", suit: "blood", rank: 11, label: "J", cost: 2, power: 6, shield: 0, draw: 1, heal: 5, bounty: 7, name: "Jack of Clinics", text: "Deal 6, heal 5, draw 1." },
  { id: "blood-q", suit: "blood", rank: 12, label: "Q", cost: 2, power: 8, shield: 6, draw: 0, heal: 5, bounty: 8, name: "Queen of Coolant", text: "Deal 8, shield 6, heal 5." },
  { id: "blood-k", suit: "blood", rank: 13, label: "K", cost: 3, power: 14, shield: 0, draw: 0, heal: 10, bounty: 12, name: "Second Chance King", text: "Deal 14, heal 10." },
  // ---- CHIP: bounty and combos, counters JAM ----
  { id: "chip-2", suit: "chip", rank: 2, label: "2", cost: 0, power: 2, shield: 0, draw: 0, heal: 0, bounty: 6, name: "Loose Change", text: "Deal 2, bounty +6." },
  { id: "chip-3", suit: "chip", rank: 3, label: "3", cost: 1, power: 4, shield: 0, draw: 0, heal: 0, bounty: 7, name: "Blok M Token", text: "Deal 4, bounty +7." },
  { id: "chip-4", suit: "chip", rank: 4, label: "4", cost: 1, power: 3, shield: 0, draw: 1, heal: 0, bounty: 6, name: "Arcade Receipt", text: "Deal 3, draw 1, bounty +6." },
  { id: "chip-5", suit: "chip", rank: 5, label: "5", cost: 1, power: 5, shield: 0, draw: 0, heal: 0, bounty: 8, name: "Neon Stake", text: "Deal 5, bounty +8." },
  { id: "chip-6", suit: "chip", rank: 6, label: "6", cost: 2, power: 7, shield: 0, draw: 0, heal: 0, bounty: 11, name: "Casino Umbrella", text: "Deal 7, bounty +11." },
  { id: "chip-7", suit: "chip", rank: 7, label: "7", cost: 1, power: 4, shield: 4, draw: 0, heal: 0, bounty: 8, name: "Lucky Bajaj", text: "Deal 4, shield 4, bounty +8." },
  { id: "chip-8", suit: "chip", rank: 8, label: "8", cost: 2, power: 8, shield: 0, draw: 1, heal: 0, bounty: 12, name: "Double Shift", text: "Deal 8, draw 1, bounty +12." },
  { id: "chip-9", suit: "chip", rank: 9, label: "9", cost: 2, power: 9, shield: 0, draw: 0, heal: 0, bounty: 14, name: "Jackpot Wire", text: "Deal 9, bounty +14." },
  { id: "chip-10", suit: "chip", rank: 10, label: "10", cost: 3, power: 12, shield: 0, draw: 0, heal: 0, bounty: 18, name: "Vault of Senayan", text: "Deal 12, bounty +18." },
  { id: "chip-j", suit: "chip", rank: 11, label: "J", cost: 2, power: 6, shield: 0, draw: 2, heal: 0, bounty: 13, name: "Jack of Ledgers", text: "Deal 6, draw 2, bounty +13." },
  { id: "chip-q", suit: "chip", rank: 12, label: "Q", cost: 2, power: 9, shield: 5, draw: 0, heal: 0, bounty: 15, name: "Queen of Odds", text: "Deal 9, shield 5, bounty +15." },
  { id: "chip-k", suit: "chip", rank: 13, label: "K", cost: 3, power: 15, shield: 0, draw: 0, heal: 0, bounty: 24, name: "King of the Pot", text: "Deal 15, bounty +24." },
  // ---- GHOST: shield and draw, counters ATTACK ----
  { id: "ghost-2", suit: "ghost", rank: 2, label: "2", cost: 0, power: 1, shield: 4, draw: 0, heal: 0, bounty: 2, name: "Signal Fog", text: "Deal 1, shield 4." },
  { id: "ghost-3", suit: "ghost", rank: 3, label: "3", cost: 1, power: 3, shield: 5, draw: 0, heal: 0, bounty: 3, name: "Alley Mirage", text: "Deal 3, shield 5." },
  { id: "ghost-4", suit: "ghost", rank: 4, label: "4", cost: 1, power: 2, shield: 3, draw: 1, heal: 0, bounty: 3, name: "Dead Channel", text: "Deal 2, shield 3, draw 1." },
  { id: "ghost-5", suit: "ghost", rank: 5, label: "5", cost: 1, power: 4, shield: 6, draw: 0, heal: 0, bounty: 4, name: "Rain Curtain", text: "Deal 4, shield 6." },
  { id: "ghost-6", suit: "ghost", rank: 6, label: "6", cost: 2, power: 6, shield: 8, draw: 0, heal: 0, bounty: 5, name: "Elevated Shadow", text: "Deal 6, shield 8." },
  { id: "ghost-7", suit: "ghost", rank: 7, label: "7", cost: 1, power: 3, shield: 4, draw: 1, heal: 0, bounty: 4, name: "Ghost Frequency", text: "Deal 3, shield 4, draw 1." },
  { id: "ghost-8", suit: "ghost", rank: 8, label: "8", cost: 2, power: 7, shield: 7, draw: 1, heal: 0, bounty: 6, name: "Monorail Phantom", text: "Deal 7, shield 7, draw 1." },
  { id: "ghost-9", suit: "ghost", rank: 9, label: "9", cost: 2, power: 8, shield: 9, draw: 0, heal: 0, bounty: 7, name: "Kota Tua Wraith", text: "Deal 8, shield 9." },
  { id: "ghost-10", suit: "ghost", rank: 10, label: "10", cost: 3, power: 11, shield: 11, draw: 0, heal: 0, bounty: 9, name: "Harbour Mist", text: "Deal 11, shield 11." },
  { id: "ghost-j", suit: "ghost", rank: 11, label: "J", cost: 2, power: 5, shield: 5, draw: 2, heal: 0, bounty: 7, name: "Jack of Static", text: "Deal 5, shield 5, draw 2." },
  { id: "ghost-q", suit: "ghost", rank: 12, label: "Q", cost: 2, power: 7, shield: 10, draw: 1, heal: 0, bounty: 8, name: "Queen of Rooftops", text: "Deal 7, shield 10, draw 1." },
  { id: "ghost-k", suit: "ghost", rank: 13, label: "K", cost: 3, power: 13, shield: 13, draw: 0, heal: 0, bounty: 12, name: "King Nobody Sees", text: "Deal 13, shield 13." },
  // ---- VOLT second warrant set: burst with guard rails ----
  { id: "volt-b2", suit: "volt", rank: 2, label: "2", cost: 0, power: 2, shield: 2, draw: 0, heal: 0, bounty: 2, name: "Pocket Tesla", text: "Deal 2, shield 2." },
  { id: "volt-b3", suit: "volt", rank: 3, label: "3", cost: 1, power: 4, shield: 0, draw: 1, heal: 0, bounty: 3, name: "Angkot Arc", text: "Deal 4, draw 1." },
  { id: "volt-b4", suit: "volt", rank: 4, label: "4", cost: 1, power: 6, shield: 0, draw: 0, heal: 0, bounty: 3, name: "Fuse Runner", text: "Deal 6." },
  { id: "volt-b5", suit: "volt", rank: 5, label: "5", cost: 1, power: 4, shield: 4, draw: 0, heal: 0, bounty: 4, name: "Kite Lightning", text: "Deal 4, shield 4." },
  { id: "volt-b6", suit: "volt", rank: 6, label: "6", cost: 2, power: 10, shield: 0, draw: 0, heal: 0, bounty: 5, name: "Railgun Ronda", text: "Deal 10." },
  { id: "volt-b7", suit: "volt", rank: 7, label: "7", cost: 1, power: 6, shield: 0, draw: 1, heal: 0, bounty: 4, name: "Storm Lantern", text: "Deal 6, draw 1." },
  { id: "volt-b8", suit: "volt", rank: 8, label: "8", cost: 2, power: 9, shield: 3, draw: 0, heal: 0, bounty: 6, name: "Copper Cyclone", text: "Deal 9, shield 3." },
  { id: "volt-b9", suit: "volt", rank: 9, label: "9", cost: 2, power: 8, shield: 0, draw: 2, heal: 0, bounty: 7, name: "Thunder Ledger", text: "Deal 8, draw 2." },
  { id: "volt-b10", suit: "volt", rank: 10, label: "10", cost: 3, power: 14, shield: 4, draw: 0, heal: 0, bounty: 9, name: "Blackout Bloom", text: "Deal 14, shield 4." },
  { id: "volt-bj", suit: "volt", rank: 11, label: "J", cost: 2, power: 8, shield: 0, draw: 1, heal: 0, bounty: 7, name: "Jack of Wires", text: "Deal 8, draw 1." },
  { id: "volt-bq", suit: "volt", rank: 12, label: "Q", cost: 2, power: 11, shield: 0, draw: 1, heal: 0, bounty: 8, name: "Queen of Sparks", text: "Deal 11, draw 1." },
  { id: "volt-bk", suit: "volt", rank: 13, label: "K", cost: 3, power: 16, shield: 0, draw: 2, heal: 0, bounty: 12, name: "King of Storms", text: "Deal 16, draw 2." },
  // ---- BLOOD second warrant set: drain with armour ----
  { id: "blood-b2", suit: "blood", rank: 2, label: "2", cost: 0, power: 1, shield: 0, draw: 0, heal: 3, bounty: 2, name: "Bandage Byte", text: "Deal 1, heal 3." },
  { id: "blood-b3", suit: "blood", rank: 3, label: "3", cost: 1, power: 3, shield: 3, draw: 0, heal: 3, bounty: 3, name: "Clinic Runner", text: "Deal 3, shield 3, heal 3." },
  { id: "blood-b4", suit: "blood", rank: 4, label: "4", cost: 1, power: 4, shield: 0, draw: 1, heal: 2, bounty: 3, name: "Pulse Lantern", text: "Deal 4, heal 2, draw 1." },
  { id: "blood-b5", suit: "blood", rank: 5, label: "5", cost: 1, power: 6, shield: 0, draw: 0, heal: 3, bounty: 4, name: "Scarlet Socket", text: "Deal 6, heal 3." },
  { id: "blood-b6", suit: "blood", rank: 6, label: "6", cost: 2, power: 6, shield: 4, draw: 0, heal: 5, bounty: 5, name: "Transfusion Bus", text: "Deal 6, shield 4, heal 5." },
  { id: "blood-b7", suit: "blood", rank: 7, label: "7", cost: 1, power: 5, shield: 0, draw: 1, heal: 3, bounty: 4, name: "Heartbeat Hack", text: "Deal 5, heal 3, draw 1." },
  { id: "blood-b8", suit: "blood", rank: 8, label: "8", cost: 2, power: 7, shield: 0, draw: 1, heal: 5, bounty: 6, name: "Crimson Circuit", text: "Deal 7, heal 5, draw 1." },
  { id: "blood-b9", suit: "blood", rank: 9, label: "9", cost: 2, power: 10, shield: 0, draw: 0, heal: 5, bounty: 7, name: "Vampire Antenna", text: "Deal 10, heal 5." },
  { id: "blood-b10", suit: "blood", rank: 10, label: "10", cost: 3, power: 11, shield: 5, draw: 0, heal: 7, bounty: 9, name: "Second Pulse", text: "Deal 11, shield 5, heal 7." },
  { id: "blood-bj", suit: "blood", rank: 11, label: "J", cost: 2, power: 7, shield: 0, draw: 1, heal: 4, bounty: 7, name: "Jack of Veins", text: "Deal 7, heal 4, draw 1." },
  { id: "blood-bq", suit: "blood", rank: 12, label: "Q", cost: 2, power: 9, shield: 4, draw: 0, heal: 6, bounty: 8, name: "Queen of Mercy", text: "Deal 9, shield 4, heal 6." },
  { id: "blood-bk", suit: "blood", rank: 13, label: "K", cost: 3, power: 13, shield: 0, draw: 1, heal: 9, bounty: 12, name: "Lifeline King", text: "Deal 13, heal 9, draw 1." },
  // ---- CHIP second warrant set: bounty with teeth ----
  { id: "chip-b2", suit: "chip", rank: 2, label: "2", cost: 0, power: 2, shield: 0, draw: 0, heal: 0, bounty: 5, name: "Parking Ticket", text: "Deal 2, bounty +5." },
  { id: "chip-b3", suit: "chip", rank: 3, label: "3", cost: 1, power: 3, shield: 2, draw: 0, heal: 0, bounty: 7, name: "Toll Receipt", text: "Deal 3, shield 2, bounty +7." },
  { id: "chip-b4", suit: "chip", rank: 4, label: "4", cost: 1, power: 4, shield: 0, draw: 1, heal: 0, bounty: 6, name: "Arcade Jackpot", text: "Deal 4, draw 1, bounty +6." },
  { id: "chip-b5", suit: "chip", rank: 5, label: "5", cost: 1, power: 4, shield: 4, draw: 0, heal: 0, bounty: 8, name: "Golden Ronda", text: "Deal 4, shield 4, bounty +8." },
  { id: "chip-b6", suit: "chip", rank: 6, label: "6", cost: 2, power: 6, shield: 0, draw: 1, heal: 0, bounty: 11, name: "Casino Monsoon", text: "Deal 6, draw 1, bounty +11." },
  { id: "chip-b7", suit: "chip", rank: 7, label: "7", cost: 1, power: 5, shield: 3, draw: 0, heal: 0, bounty: 9, name: "Lucky Tollgate", text: "Deal 5, shield 3, bounty +9." },
  { id: "chip-b8", suit: "chip", rank: 8, label: "8", cost: 2, power: 7, shield: 4, draw: 0, heal: 0, bounty: 12, name: "Diamond Detour", text: "Deal 7, shield 4, bounty +12." },
  { id: "chip-b9", suit: "chip", rank: 9, label: "9", cost: 2, power: 8, shield: 0, draw: 1, heal: 0, bounty: 13, name: "Vault Runner", text: "Deal 8, draw 1, bounty +13." },
  { id: "chip-b10", suit: "chip", rank: 10, label: "10", cost: 3, power: 11, shield: 4, draw: 0, heal: 0, bounty: 17, name: "Senayan Vault", text: "Deal 11, shield 4, bounty +17." },
  { id: "chip-bj", suit: "chip", rank: 11, label: "J", cost: 2, power: 7, shield: 0, draw: 2, heal: 0, bounty: 12, name: "Jack of Chips", text: "Deal 7, draw 2, bounty +12." },
  { id: "chip-bq", suit: "chip", rank: 12, label: "Q", cost: 2, power: 8, shield: 5, draw: 1, heal: 0, bounty: 14, name: "Queen of Stakes", text: "Deal 8, shield 5, draw 1, bounty +14." },
  { id: "chip-bk", suit: "chip", rank: 13, label: "K", cost: 3, power: 14, shield: 0, draw: 1, heal: 0, bounty: 22, name: "King of Jackpots", text: "Deal 14, draw 1, bounty +22." },
  // ---- GHOST second warrant set: shield with bite ----
  { id: "ghost-b2", suit: "ghost", rank: 2, label: "2", cost: 0, power: 1, shield: 4, draw: 0, heal: 0, bounty: 2, name: "Rain Static", text: "Deal 1, shield 4." },
  { id: "ghost-b3", suit: "ghost", rank: 3, label: "3", cost: 1, power: 2, shield: 5, draw: 1, heal: 0, bounty: 3, name: "Fog Runner", text: "Deal 2, shield 5, draw 1." },
  { id: "ghost-b4", suit: "ghost", rank: 4, label: "4", cost: 1, power: 3, shield: 4, draw: 0, heal: 0, bounty: 3, name: "Silent Escalator", text: "Deal 3, shield 4." },
  { id: "ghost-b5", suit: "ghost", rank: 5, label: "5", cost: 1, power: 3, shield: 6, draw: 1, heal: 0, bounty: 4, name: "Moonlit Awning", text: "Deal 3, shield 6, draw 1." },
  { id: "ghost-b6", suit: "ghost", rank: 6, label: "6", cost: 2, power: 5, shield: 8, draw: 1, heal: 0, bounty: 5, name: "Phantom Platform", text: "Deal 5, shield 8, draw 1." },
  { id: "ghost-b7", suit: "ghost", rank: 7, label: "7", cost: 1, power: 4, shield: 4, draw: 1, heal: 0, bounty: 4, name: "Whisper Circuit", text: "Deal 4, shield 4, draw 1." },
  { id: "ghost-b8", suit: "ghost", rank: 8, label: "8", cost: 2, power: 6, shield: 8, draw: 1, heal: 0, bounty: 6, name: "Mist Monorail", text: "Deal 6, shield 8, draw 1." },
  { id: "ghost-b9", suit: "ghost", rank: 9, label: "9", cost: 2, power: 7, shield: 9, draw: 0, heal: 0, bounty: 7, name: "Shadow Tollbooth", text: "Deal 7, shield 9." },
  { id: "ghost-b10", suit: "ghost", rank: 10, label: "10", cost: 3, power: 10, shield: 10, draw: 1, heal: 0, bounty: 9, name: "Harbour Phantom", text: "Deal 10, shield 10, draw 1." },
  { id: "ghost-bj", suit: "ghost", rank: 11, label: "J", cost: 2, power: 6, shield: 6, draw: 2, heal: 0, bounty: 7, name: "Jack of Fog", text: "Deal 6, shield 6, draw 2." },
  { id: "ghost-bq", suit: "ghost", rank: 12, label: "Q", cost: 2, power: 8, shield: 9, draw: 1, heal: 0, bounty: 8, name: "Queen of Mist", text: "Deal 8, shield 9, draw 1." },
  { id: "ghost-bk", suit: "ghost", rank: 13, label: "K", cost: 3, power: 12, shield: 12, draw: 1, heal: 0, bounty: 12, name: "King of Silence", text: "Deal 12, shield 12, draw 1." },
];

export function cardById(id) {
  for (const card of CARDS) {
    if (card.id === id) return card;
  }
  return CARDS[0];
}

export function cardsOfSuit(suitId) {
  return CARDS.filter((card) => card.suit === suitId);
}

export function starterDeckIds() {
  // A balanced 20-card hunting deck: every suit, low ranks first.
  const ids = [];
  for (const suit of ["volt", "blood", "chip", "ghost"]) {
    for (const rank of [2, 3, 4, 5, 7]) {
      const found = CARDS.find((card) => card.suit === suit && card.rank === rank);
      if (found) ids.push(found.id);
    }
  }
  return ids;
}

export function rewardPoolIds(tier) {
  const minRank = tier >= 3 ? 8 : tier >= 2 ? 6 : 5;
  return CARDS.filter((card) => card.rank >= minRank).map((card) => card.id);
}
