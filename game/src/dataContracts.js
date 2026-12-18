// dataContracts.js - 6 modes and 60 contracts that bend a run's rules.
export const MODES = [
  {
    id: "bounty-hunt", icon: "🎯", name: "BOUNTY HUNT",
    blurb: "Six robot bosses up the neon ladder. Bank the bounty or push the multiplier and risk the bust.",
    rule: "6 bosses · standard banking",
    bosses: 6, playerHp: 64, energy: 3, bankHeal: 4, multCap: 8, scoreScale: 1,
  },
  {
    id: "neon-duel", icon: "⚔️", name: "NEON DUEL",
    blurb: "Four bosses, thinner armour, combo bounty pays double, Sultan comes early.",
    rule: "4 bosses · double combo bounty",
    bosses: 4, playerHp: 54, energy: 3, bankHeal: 3, multCap: 10, scoreScale: 2,
  },
  {
    id: "jackpot-run", icon: "💎", name: "JACKPOT RUN",
    blurb: "Eight bosses, four energy a turn, multiplier to the moon. One bust and the pot remembers nothing.",
    rule: "8 bosses · 4 energy · mult cap x12",
    bosses: 8, playerHp: 72, energy: 4, bankHeal: 5, multCap: 12, scoreScale: 1,
  },
  {
    id: "sudden-death", icon: "☠️", name: "SUDDEN DEATH",
    blurb: "Five bosses, glass jaw, triple combo bounty. Every turn a coin flip with teeth.",
    rule: "5 bosses · 44 health · triple combo bounty",
    bosses: 5, playerHp: 44, energy: 3, bankHeal: 2, multCap: 9, scoreScale: 3,
  },
  {
    id: "marathon-rain", icon: "🌧️", name: "MARATHON RAIN",
    blurb: "Ten bosses through one endless monsoon. Deep health, four energy, long wet road.",
    rule: "10 bosses · 4 energy · deep health",
    bosses: 10, playerHp: 84, energy: 4, bankHeal: 6, multCap: 10, scoreScale: 1,
  },
  {
    id: "high-roller", icon: "🎰", name: "HIGH ROLLER",
    blurb: "Seven bosses at the Sultan's table. Multiplier to x14, combo bounty double, bust threshold never blinks.",
    rule: "7 bosses · mult cap x14 · double combo bounty",
    bosses: 7, playerHp: 68, energy: 3, bankHeal: 4, multCap: 14, scoreScale: 2,
  },
];

export const CONTRACTS = [
  { id: "c01", name: "Rooftop Receipt", district: "Blok M", danger: 1, text: "Bank at x3 or higher once.", reward: 120,
    kind: "bank-mult", target: 3 },
  { id: "c02", name: "Rain Check", district: "Tebet", danger: 1, text: "Win a battle above half health.", reward: 100,
    kind: "healthy-win", target: 1 },
  { id: "c03", name: "Bolt Collector", district: "Cawang", danger: 1, text: "Play 6 VOLT cards in one run.", reward: 110,
    kind: "suit-plays", suit: "volt", target: 6 },
  { id: "c04", name: "Heart Ledger", district: "Kuningan", danger: 1, text: "Heal 25 health with BLOOD cards.", reward: 110,
    kind: "heal-total", target: 25 },
  { id: "c05", name: "Chip Stack", district: "Senayan", danger: 2, text: "Hold 80 pending bounty at once.", reward: 160,
    kind: "pending-peak", target: 80 },
  { id: "c06", name: "Ghost Protocol", district: "Kota Tua", danger: 2, text: "Counter 4 intents in one run.", reward: 170,
    kind: "counters", target: 4 },
  { id: "c07", name: "Full Circuit", district: "Sudirman", danger: 2, text: "Land the four-suit combo once.", reward: 200,
    kind: "combo-kind", combo: "full-circuit", target: 1 },
  { id: "c08", name: "Pair of Jacks", district: "Depok Edge", danger: 2, text: "Land 3 pair combos in one run.", reward: 150,
    kind: "combo-kind", combo: "pair", target: 3 },
  { id: "c09", name: "Neon Flush", district: "Merdeka Square", danger: 2, text: "Land 2 flush combos in one run.", reward: 180,
    kind: "combo-kind", combo: "flush", target: 2 },
  { id: "c10", name: "The Long Run", district: "Inner Ring Road", danger: 2, text: "Land a run of three ranks twice.", reward: 170,
    kind: "combo-kind", combo: "run", target: 2 },
  { id: "c11", name: "Overclocked", district: "Sunda Kelapa", danger: 3, text: "Spend 7 energy in a single turn.", reward: 220,
    kind: "energy-turn", target: 7 },
  { id: "c12", name: "Bust or Glory", district: "Rooftop of Rooftops", danger: 3, text: "Bank at x6 or higher once.", reward: 320,
    kind: "bank-mult", target: 6 },
  { id: "c13", name: "Untouchable", district: "Sudirman", danger: 3, text: "Take no damage in a whole battle.", reward: 300,
    kind: "flawless", target: 1 },
  { id: "c14", name: "Sultan's Shadow", district: "Rooftop of Rooftops", danger: 3, text: "Reach the final boss.", reward: 250,
    kind: "reach-final", target: 1 },
  { id: "c15", name: "Quick Draw", district: "Blok M", danger: 1, text: "Win a battle in 4 turns or fewer.", reward: 130,
    kind: "fast-win", target: 4 },
  { id: "c16", name: "Iron Umbrella", district: "Tebet", danger: 1, text: "Gain 40 shield in one run.", reward: 120,
    kind: "shield-total", target: 40 },
  { id: "c17", name: "Card Shark", district: "Senayan", danger: 2, text: "Play 40 cards in one run.", reward: 180,
    kind: "cards-played", target: 40 },
  { id: "c18", name: "High Roller", district: "Kuningan", danger: 2, text: "Bank 500 total bounty in one run.", reward: 210,
    kind: "bank-total", target: 500 },
  { id: "c19", name: "Voltage Saint", district: "Cawang", danger: 2, text: "Deal 60 damage with VOLT cards.", reward: 190,
    kind: "suit-damage", suit: "volt", target: 60 },
  { id: "c20", name: "Silent Partner", district: "Kota Tua", danger: 2, text: "Gain 60 shield with GHOST cards.", reward: 190,
    kind: "suit-shield", suit: "ghost", target: 60 },
  { id: "c21", name: "Blood Money", district: "Sunda Kelapa", danger: 3, text: "Heal 60 health in one run.", reward: 260,
    kind: "heal-total", target: 60 },
  { id: "c22", name: "The Gambler", district: "Depok Edge", danger: 3, text: "Push the multiplier 5 times.", reward: 240,
    kind: "pushes", target: 5 },
  { id: "c23", name: "No Fear", district: "Merdeka Square", danger: 3, text: "Win a battle below 15 health.", reward: 280,
    kind: "close-win", target: 1 },
  { id: "c24", name: "Warrant of Warrants", district: "Rooftop of Rooftops", danger: 3, text: "Defeat the Neon Sultan.", reward: 500,
    kind: "win-run", target: 1 },
  { id: "c25", name: "Blood Trail", district: "Tebet", danger: 1, text: "Play 8 BLOOD cards in one run.", reward: 130,
    kind: "suit-plays", suit: "blood", target: 8 },
  { id: "c26", name: "Chip Trail", district: "Senayan", danger: 1, text: "Play 8 CHIP cards in one run.", reward: 130,
    kind: "suit-plays", suit: "chip", target: 8 },
  { id: "c27", name: "Ghost Trail", district: "Kota Tua", danger: 1, text: "Play 8 GHOST cards in one run.", reward: 130,
    kind: "suit-plays", suit: "ghost", target: 8 },
  { id: "c28", name: "Four of a Kind", district: "SCBD", danger: 3, text: "Land the QUAD WARRANT combo once.", reward: 340,
    kind: "combo-kind", combo: "quad", target: 1 },
  { id: "c29", name: "Double Trouble", district: "Kemang", danger: 2, text: "Land 2 TWO-PAIR combos in one run.", reward: 210,
    kind: "combo-kind", combo: "two-pair", target: 2 },
  { id: "c30", name: "Grand Rooftop Run", district: "Menteng", danger: 3, text: "Land the GRAND RUN combo once.", reward: 300,
    kind: "combo-kind", combo: "grand-run", target: 1 },
  { id: "c31", name: "Royal Court", district: "Glodok", danger: 3, text: "Land the ROYAL COURT combo once.", reward: 360,
    kind: "combo-kind", combo: "royal-court", target: 1 },
  { id: "c32", name: "Triple Stamped", district: "Ancol", danger: 2, text: "Land 2 TRIPLE STAMP combos in one run.", reward: 200,
    kind: "combo-kind", combo: "trips", target: 2 },
  { id: "c33", name: "Scrap Dealer", district: "Ragunan", danger: 2, text: "Deal 500 total damage in one run.", reward: 220,
    kind: "damage-total", target: 500 },
  { id: "c34", name: "Ladder Climber", district: "Sudirman", danger: 2, text: "Defeat 4 bosses in one run.", reward: 240,
    kind: "bosses-won", target: 4 },
  { id: "c35", name: "Bolted Together", district: "Cawang", danger: 2, text: "Carry 3 relics at once.", reward: 200,
    kind: "relics-owned", target: 3 },
  { id: "c36", name: "Vault Whale", district: "Senayan", danger: 3, text: "Reach 3,000 total score in one run.", reward: 400,
    kind: "score-total", target: 3000 },
  { id: "c37", name: "City Blackout", district: "Inner Ring Road", danger: 3, text: "Deal 120 damage with VOLT cards.", reward: 300,
    kind: "suit-damage", suit: "volt", target: 120 },
  { id: "c38", name: "Rain Armour", district: "Sunda Kelapa", danger: 3, text: "Gain 120 shield with GHOST cards.", reward: 300,
    kind: "suit-shield", suit: "ghost", target: 120 },
  { id: "c39", name: "Moonshot", district: "Rooftop of Rooftops", danger: 3, text: "Bank at x8 or higher once.", reward: 450,
    kind: "bank-mult", target: 8 },
  { id: "c40", name: "Fat Pot", district: "Blok M", danger: 3, text: "Hold 140 pending bounty at once.", reward: 380,
    kind: "pending-peak", target: 140 },
  { id: "c41", name: "Full House Party", district: "Kemang", danger: 3, text: "Land the FULL HOUSE combo once.", reward: 340,
    kind: "combo-kind", combo: "full-house", target: 1 },
  { id: "c42", name: "Low Rooftops", district: "Cawang", danger: 2, text: "Land the LOW RUN combo once.", reward: 220,
    kind: "combo-kind", combo: "low-run", target: 1 },
  { id: "c43", name: "High Rooftops", district: "SCBD", danger: 3, text: "Land the HIGH RUN combo once.", reward: 320,
    kind: "combo-kind", combo: "high-run", target: 1 },
  { id: "c44", name: "Rainbow Circuit", district: "Merdeka Square", danger: 3, text: "Land the RAINBOW RUN combo once.", reward: 380,
    kind: "combo-kind", combo: "rainbow-run", target: 1 },
  { id: "c45", name: "Grand Flush", district: "Glodok", danger: 2, text: "Land the GRAND FLUSH combo once.", reward: 260,
    kind: "combo-kind", combo: "grand-flush", target: 1 },
  { id: "c46", name: "Surge Protector", district: "Inner Ring Road", danger: 3, text: "Land the SURGE combo once.", reward: 300,
    kind: "combo-kind", combo: "surge", target: 1 },
  { id: "c47", name: "Codex Collector", district: "Menteng", danger: 2, text: "Play 55 cards in one run.", reward: 230,
    kind: "cards-played", target: 55 },
  { id: "c48", name: "Rival Hunter", district: "Sudirman", danger: 3, text: "Defeat 6 bosses in one run.", reward: 420,
    kind: "bosses-won", target: 6 },
  { id: "c49", name: "Intent Oracle", district: "Kuningan", danger: 3, text: "Counter 12 intents in one run.", reward: 360,
    kind: "counters", target: 12 },
  { id: "c50", name: "Greed Engine", district: "Senayan", danger: 2, text: "Push the multiplier 6 times.", reward: 240,
    kind: "pushes", target: 6 },
  { id: "c51", name: "Blood Bank", district: "Tebet", danger: 2, text: "Heal 60 health with BLOOD cards.", reward: 240,
    kind: "heal-total", target: 60 },
  { id: "c52", name: "Storm Ledger", district: "Sunda Kelapa", danger: 3, text: "Deal 200 damage with VOLT cards.", reward: 380,
    kind: "suit-damage", suit: "volt", target: 200 },
  { id: "c53", name: "Fog Bank", district: "Kota Tua", danger: 3, text: "Gain 180 shield with GHOST cards.", reward: 380,
    kind: "suit-shield", suit: "ghost", target: 180 },
  { id: "c54", name: "Chip Mountain", district: "Blok M", danger: 2, text: "Play 14 CHIP cards in one run.", reward: 220,
    kind: "suit-plays", suit: "chip", target: 14 },
  { id: "c55", name: "Volt Mountain", district: "Depok Edge", danger: 2, text: "Play 14 VOLT cards in one run.", reward: 220,
    kind: "suit-plays", suit: "volt", target: 14 },
  { id: "c56", name: "Relic Vault", district: "Ragunan", danger: 3, text: "Carry 5 relics at once.", reward: 400,
    kind: "relics-owned", target: 5 },
  { id: "c57", name: "Sultan's Table", district: "Rooftop of Rooftops", danger: 3, text: "Bank at x10 or higher once.", reward: 550,
    kind: "bank-mult", target: 10 },
  { id: "c58", name: "Deep Pockets", district: "Ancol", danger: 3, text: "Bank 4,000 total bounty in one run.", reward: 450,
    kind: "bank-total", target: 4000 },
  { id: "c59", name: "Scrap King", district: "Cawang", danger: 3, text: "Deal 900 total damage in one run.", reward: 430,
    kind: "damage-total", target: 900 },
  { id: "c60", name: "Legendary Ledger", district: "Rooftop of Rooftops", danger: 3, text: "Reach 5,500 total score in one run.", reward: 600,
    kind: "score-total", target: 5500 },
];

export function modeById(id) {
  for (const mode of MODES) {
    if (mode.id === id) return mode;
  }
  return MODES[0];
}

export function contractById(id) {
  for (const contract of CONTRACTS) {
    if (contract.id === id) return contract;
  }
  return CONTRACTS[0];
}

export function offerContracts(rng, count) {
  const pool = CONTRACTS.slice();
  const offered = [];
  while (offered.length < count && pool.length > 0) {
    const index = Math.floor(rng() * pool.length);
    offered.push(pool.splice(index, 1)[0]);
  }
  return offered;
}

export function dangerPips(danger) {
  return "◆".repeat(danger) + "◇".repeat(Math.max(0, 3 - danger));
}
