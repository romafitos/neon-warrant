// dataRelics.js - 18 relics (run-long upgrades) and 12 rooftop events.
export const RELICS = [
  { id: "r01", icon: "🧲", name: "Warrant Magnet", text: "Every card earns +2 pending bounty.", kind: "bounty-plus", value: 2 },
  { id: "r02", icon: "🔋", name: "Spare Battery", text: "+1 energy every turn.", kind: "energy-plus", value: 1 },
  { id: "r03", icon: "🛡️", name: "Rooftop Aegis", text: "Start each battle with 10 shield.", kind: "start-shield", value: 10 },
  { id: "r04", icon: "❤️", name: "Second Heart", text: "+14 maximum health, heal 14 now.", kind: "max-hp", value: 14 },
  { id: "r05", icon: "🃏", name: "Sleeve Ace", text: "Draw 6 cards a turn instead of 5.", kind: "hand-plus", value: 1 },
  { id: "r06", icon: "⚡", name: "Copper Knuckles", text: "VOLT cards deal +3 damage.", kind: "suit-power", suit: "volt", value: 3 },
  { id: "r07", icon: "♥", name: "Borrowed Pulse", text: "BLOOD cards heal +3 more.", kind: "suit-heal", suit: "blood", value: 3 },
  { id: "r08", icon: "◆", name: "Golden Chip", text: "CHIP cards earn double bounty.", kind: "suit-bounty", suit: "chip", value: 2 },
  { id: "r09", icon: "♠", name: "Ghost Umbrella", text: "GHOST cards give +4 shield.", kind: "suit-shield", suit: "ghost", value: 4 },
  { id: "r10", icon: "🎰", name: "Loaded Multiplier", text: "Combos raise the multiplier by +1 extra.", kind: "combo-mult", value: 1 },
  { id: "r11", icon: "🏦", name: "Offshore Vault", text: "Banking also heals 6 health.", kind: "bank-heal", value: 6 },
  { id: "r12", icon: "🧨", name: "Bust Insurance", text: "A bust keeps half your pending bounty.", kind: "bust-keep", value: 0.5 },
  { id: "r13", icon: "👁️", name: "Intent Scanner", text: "Countering an intent deals 6 back.", kind: "counter-damage", value: 6 },
  { id: "r14", icon: "🗡️", name: "Warrant Edge", text: "Every card deals +1 damage.", kind: "power-plus", value: 1 },
  { id: "r15", icon: "🌧️", name: "Rain Blessing", text: "Heal 5 at the start of each battle.", kind: "battle-heal", value: 5 },
  { id: "r16", icon: "🎲", name: "Bajaj Dice", text: "Pushing the multiplier also draws 2.", kind: "push-draw", value: 2 },
  { id: "r17", icon: "💰", name: "Bounty Broker", text: "Boss bounties pay +40 percent.", kind: "boss-bounty", value: 1.4 },
  { id: "r18", icon: "👑", name: "Sultan's IOU", text: "Start each battle at multiplier x2.", kind: "start-mult", value: 2 },
];

export const EVENTS = [
  { id: "e01", icon: "🌧️", name: "Neon Rain", text: "Warm rain over the rooftop. The table steams, the cards hum." },
  { id: "e02", icon: "🚆", name: "Last Train", text: "The elevated line screams past. Every robot at the table looks up." },
  { id: "e03", icon: "🍜", name: "Midnight Warung", text: "A drone lowers noodles. Even bounty hunters eat." },
  { id: "e04", icon: "📻", name: "Pirate Radio", text: "An old dangdut signal hijacks the boss's speakers for one verse." },
  { id: "e05", icon: "🛵", name: "Ojek Swarm", text: "A hundred green jackets circle the block below, headlights up." },
  { id: "e06", icon: "🎆", name: "Harbour Fireworks", text: "Sunda Kelapa celebrates something. Nobody admits what." },
  { id: "e07", icon: "🔌", name: "Brownout", text: "The grid dips. Neon signs stutter like a guilty witness." },
  { id: "e08", icon: "🐈", name: "Rooftop Cat", text: "A cat crosses the table, unbothered by warrants. Respect." },
  { id: "e09", icon: "🛰️", name: "Satellite Pass", text: "Something blinks overhead, filing your duel under entertainment." },
  { id: "e10", icon: "🎺", name: "Street Trumpet", text: "A busker below plays the hunter's theme. Badly. With feeling." },
  { id: "e11", icon: "🧋", name: "Iced Tea Truce", text: "Both sides sip. The ice cubes sound like tiny dice." },
  { id: "e12", icon: "🌕", name: "Copper Moon", text: "The moon over Monas turns the colour of an old coin." },
];

export function relicById(id) {
  for (const relic of RELICS) {
    if (relic.id === id) return relic;
  }
  return RELICS[0];
}

export function offerRelics(rng, ownedIds, count) {
  const pool = RELICS.filter((relic) => !ownedIds.includes(relic.id));
  const offered = [];
  while (offered.length < count && pool.length > 0) {
    const index = Math.floor(rng() * pool.length);
    offered.push(pool.splice(index, 1)[0]);
  }
  return offered;
}

export function relicValue(relics, kind, fallback) {
  let total = fallback;
  for (const relic of relics) {
    if (relic.kind === kind) total += relic.value;
  }
  return total;
}

export function hasRelic(relics, kind) {
  return relics.some((relic) => relic.kind === kind);
}
