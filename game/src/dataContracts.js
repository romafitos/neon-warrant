// dataContracts.js - 3 modes and 24 contracts that bend a run's rules.
export const MODES = [
  {
    id: "bounty-hunt", icon: "🎯", name: "BOUNTY HUNT",
    blurb: "The classic warrant run. Six robot bosses up the neon ladder, bank your bounty or push the multiplier and risk the bust.",
    rule: "6 bosses · standard banking",
    bosses: 6, playerHp: 64, energy: 3, bankHeal: 4, multCap: 8, scoreScale: 1,
  },
  {
    id: "neon-duel", icon: "⚔️", name: "NEON DUEL",
    blurb: "Short and vicious. Four bosses, thinner armour, but every combo pays double bounty and the Sultan comes early.",
    rule: "4 bosses · double combo bounty",
    bosses: 4, playerHp: 54, energy: 3, bankHeal: 3, multCap: 10, scoreScale: 2,
  },
  {
    id: "jackpot-run", icon: "💎", name: "JACKPOT RUN",
    blurb: "Eight bosses, four energy a turn, a multiplier that climbs to the moon. One bust and the pot remembers nothing.",
    rule: "8 bosses · 4 energy · mult cap x12",
    bosses: 8, playerHp: 72, energy: 4, bankHeal: 5, multCap: 12, scoreScale: 1,
  },
];

export const CONTRACTS = [
  { id: "c01", name: "Rooftop Receipt", district: "Blok M", danger: 1, text: "Bank at x3 or higher once.", reward: 120, kind: "bank-mult", target: 3 },
  { id: "c02", name: "Rain Check", district: "Tebet", danger: 1, text: "Win a battle above half health.", reward: 100, kind: "healthy-win", target: 1 },
  { id: "c03", name: "Bolt Collector", district: "Cawang", danger: 1, text: "Play 6 VOLT cards in one run.", reward: 110, kind: "suit-plays", suit: "volt", target: 6 },
  { id: "c04", name: "Heart Ledger", district: "Kuningan", danger: 1, text: "Heal 25 health with BLOOD cards.", reward: 110, kind: "heal-total", target: 25 },
  { id: "c05", name: "Chip Stack", district: "Senayan", danger: 2, text: "Hold 80 pending bounty at once.", reward: 160, kind: "pending-peak", target: 80 },
  { id: "c06", name: "Ghost Protocol", district: "Kota Tua", danger: 2, text: "Counter 4 intents in one run.", reward: 170, kind: "counters", target: 4 },
  { id: "c07", name: "Full Circuit", district: "Sudirman", danger: 2, text: "Land the four-suit combo once.", reward: 200, kind: "combo-kind", combo: "full-circuit", target: 1 },
  { id: "c08", name: "Pair of Jacks", district: "Depok Edge", danger: 2, text: "Land 3 pair combos in one run.", reward: 150, kind: "combo-kind", combo: "pair", target: 3 },
  { id: "c09", name: "Neon Flush", district: "Merdeka Square", danger: 2, text: "Land 2 flush combos in one run.", reward: 180, kind: "combo-kind", combo: "flush", target: 2 },
  { id: "c10", name: "The Long Run", district: "Inner Ring Road", danger: 2, text: "Land a run of three ranks twice.", reward: 170, kind: "combo-kind", combo: "run", target: 2 },
  { id: "c11", name: "Overclocked", district: "Sunda Kelapa", danger: 3, text: "Spend 7 energy in a single turn.", reward: 220, kind: "energy-turn", target: 7 },
  { id: "c12", name: "Bust or Glory", district: "Rooftop of Rooftops", danger: 3, text: "Bank at x6 or higher once.", reward: 320, kind: "bank-mult", target: 6 },
  { id: "c13", name: "Untouchable", district: "Sudirman", danger: 3, text: "Take no damage in a whole battle.", reward: 300, kind: "flawless", target: 1 },
  { id: "c14", name: "Sultan's Shadow", district: "Rooftop of Rooftops", danger: 3, text: "Reach the final boss.", reward: 250, kind: "reach-final", target: 1 },
  { id: "c15", name: "Quick Draw", district: "Blok M", danger: 1, text: "Win a battle in 4 turns or fewer.", reward: 130, kind: "fast-win", target: 4 },
  { id: "c16", name: "Iron Umbrella", district: "Tebet", danger: 1, text: "Gain 40 shield in one run.", reward: 120, kind: "shield-total", target: 40 },
  { id: "c17", name: "Card Shark", district: "Senayan", danger: 2, text: "Play 40 cards in one run.", reward: 180, kind: "cards-played", target: 40 },
  { id: "c18", name: "High Roller", district: "Kuningan", danger: 2, text: "Bank 500 total bounty in one run.", reward: 210, kind: "bank-total", target: 500 },
  { id: "c19", name: "Voltage Saint", district: "Cawang", danger: 2, text: "Deal 60 damage with VOLT cards.", reward: 190, kind: "suit-damage", suit: "volt", target: 60 },
  { id: "c20", name: "Silent Partner", district: "Kota Tua", danger: 2, text: "Gain 60 shield with GHOST cards.", reward: 190, kind: "suit-shield", suit: "ghost", target: 60 },
  { id: "c21", name: "Blood Money", district: "Sunda Kelapa", danger: 3, text: "Heal 60 health in one run.", reward: 260, kind: "heal-total", target: 60 },
  { id: "c22", name: "The Gambler", district: "Depok Edge", danger: 3, text: "Push the multiplier 5 times.", reward: 240, kind: "pushes", target: 5 },
  { id: "c23", name: "No Fear", district: "Merdeka Square", danger: 3, text: "Win a battle below 15 health.", reward: 280, kind: "close-win", target: 1 },
  { id: "c24", name: "Warrant of Warrants", district: "Rooftop of Rooftops", danger: 3, text: "Defeat the Neon Sultan.", reward: 500, kind: "win-run", target: 1 },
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
