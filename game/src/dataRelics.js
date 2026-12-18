// dataRelics.js - 40 relics (run-long upgrades) and 28 rooftop events.
export const RELICS = [
  { id: "r01", icon: "🧲", name: "Warrant Magnet", text: "Every card earns +2 pending bounty.",
    kind: "bounty-plus", value: 2 },
  { id: "r02", icon: "🔋", name: "Spare Battery", text: "+1 energy every turn.",
    kind: "energy-plus", value: 1 },
  { id: "r03", icon: "🛡️", name: "Rooftop Aegis", text: "Start each battle with 10 shield.",
    kind: "start-shield", value: 10 },
  { id: "r04", icon: "❤️", name: "Second Heart", text: "+14 maximum health, heal 14 now.",
    kind: "max-hp", value: 14 },
  { id: "r05", icon: "🃏", name: "Sleeve Ace", text: "Draw 6 cards a turn instead of 5.",
    kind: "hand-plus", value: 1 },
  { id: "r06", icon: "⚡", name: "Copper Knuckles", text: "VOLT cards deal +3 damage.",
    kind: "suit-power", suit: "volt", value: 3 },
  { id: "r07", icon: "♥", name: "Borrowed Pulse", text: "BLOOD cards heal +3 more.",
    kind: "suit-heal", suit: "blood", value: 3 },
  { id: "r08", icon: "◆", name: "Golden Chip", text: "CHIP cards earn double bounty.",
    kind: "suit-bounty", suit: "chip", value: 2 },
  { id: "r09", icon: "♠", name: "Ghost Umbrella", text: "GHOST cards give +4 shield.",
    kind: "suit-shield", suit: "ghost", value: 4 },
  { id: "r10", icon: "🎰", name: "Loaded Multiplier", text: "Combos raise the multiplier by +1 extra.",
    kind: "combo-mult", value: 1 },
  { id: "r11", icon: "🏦", name: "Offshore Vault", text: "Banking also heals 6 health.",
    kind: "bank-heal", value: 6 },
  { id: "r12", icon: "🧨", name: "Bust Insurance", text: "A bust keeps half your pending bounty.",
    kind: "bust-keep", value: 0.5 },
  { id: "r13", icon: "👁️", name: "Intent Scanner", text: "Countering an intent deals 6 back.",
    kind: "counter-damage", value: 6 },
  { id: "r14", icon: "🗡️", name: "Warrant Edge", text: "Every card deals +1 damage.",
    kind: "power-plus", value: 1 },
  { id: "r15", icon: "🌧️", name: "Rain Blessing", text: "Heal 5 at the start of each battle.",
    kind: "battle-heal", value: 5 },
  { id: "r16", icon: "🎲", name: "Bajaj Dice", text: "Pushing the multiplier also draws 2.",
    kind: "push-draw", value: 2 },
  { id: "r17", icon: "💰", name: "Bounty Broker", text: "Boss bounties pay +40 percent.",
    kind: "boss-bounty", value: 1.4 },
  { id: "r18", icon: "👑", name: "Sultan's IOU", text: "Start each battle at multiplier x2.",
    kind: "start-mult", value: 2 },
  { id: "r19", icon: "🪫", name: "Twin Battery", text: "+1 energy every turn.",
    kind: "energy-plus", value: 1 },
  { id: "r20", icon: "📒", name: "Warrant Ledger", text: "Every card earns +3 pending bounty.",
    kind: "bounty-plus", value: 3 },
  { id: "r21", icon: "☂️", name: "Monsoon Aegis", text: "Start each battle with 16 shield.",
    kind: "start-shield", value: 16 },
  { id: "r22", icon: "🦾", name: "Chrome Ribcage", text: "+20 maximum health, heal 20 now.",
    kind: "max-hp", value: 20 },
  { id: "r23", icon: "🩸", name: "Siphon Fangs", text: "BLOOD cards deal +3 damage.",
    kind: "suit-power", suit: "blood", value: 3 },
  { id: "r24", icon: "🌩️", name: "Static Armour", text: "VOLT cards give +3 shield.",
    kind: "suit-shield", suit: "volt", value: 3 },
  { id: "r25", icon: "👻", name: "Phantom Broker", text: "GHOST cards earn 1.5x bounty.",
    kind: "suit-bounty", suit: "ghost", value: 1.5 },
  { id: "r26", icon: "🎇", name: "Jackpot Fuse", text: "Combos raise the multiplier by +1 extra.",
    kind: "combo-mult", value: 1 },
  { id: "r27", icon: "🍜", name: "Warung Credit", text: "Banking also heals 9 health.",
    kind: "bank-heal", value: 9 },
  { id: "r28", icon: "📡", name: "Trap Antenna", text: "Countering an intent deals 10 back.",
    kind: "counter-damage", value: 10 },
  { id: "r29", icon: "🌅", name: "Dawn Patch", text: "Heal 9 at the start of each battle.",
    kind: "battle-heal", value: 9 },
  { id: "r30", icon: "✒️", name: "Sultan's Signature", text: "Start each battle at multiplier x3.",
    kind: "start-mult", value: 3 },
  { id: "r31", icon: "🧾", name: "Codex Index", text: "Every card earns +4 pending bounty.",
    kind: "bounty-plus", value: 4 },
  { id: "r32", icon: "⚙️", name: "Overclock Core", text: "+1 energy every turn.",
    kind: "energy-plus", value: 1 },
  { id: "r33", icon: "🏯", name: "Skybridge Aegis", text: "Start each battle with 22 shield.",
    kind: "start-shield", value: 22 },
  { id: "r34", icon: "🫀", name: "Third Heart", text: "+26 maximum health, heal 26 now.",
    kind: "max-hp", value: 26 },
  { id: "r35", icon: "🎴", name: "Codex Sleeve", text: "Draw 6 cards a turn instead of 5.",
    kind: "hand-plus", value: 1 },
  { id: "r36", icon: "🌩️", name: "Sultan's Lightning", text: "VOLT cards deal +5 damage.",
    kind: "suit-power", suit: "volt", value: 5 },
  { id: "r37", icon: "🩸", name: "Crimson Reservoir", text: "BLOOD cards heal +5 more.",
    kind: "suit-heal", suit: "blood", value: 5 },
  { id: "r38", icon: "💎", name: "Diamond Chip", text: "CHIP cards earn double bounty.",
    kind: "suit-bounty", suit: "chip", value: 2 },
  { id: "r39", icon: "👻", name: "Phantom Aegis", text: "GHOST cards give +6 shield.",
    kind: "suit-shield", suit: "ghost", value: 6 },
  { id: "r40", icon: "👑", name: "Sultan's Crown", text: "Start each battle at multiplier x4.",
    kind: "start-mult", value: 4 },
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
  { id: "e13", icon: "🌊", name: "Ancol Tide", text: "The harbour slaps the seawall in time with the dealing." },
  { id: "e14", icon: "🦏", name: "Ragunan Roar", text: "Something huge objects to the score from across the river." },
  { id: "e15", icon: "🏮", name: "Glodok Lanterns", text: "Paper lanterns sway over the electronics stalls below." },
  { id: "e16", icon: "☕", name: "Menteng Espresso", text: "A courier drone drops coffee strong enough to file a warrant." },
  { id: "e17", icon: "🛍️", name: "Kemang Night Market", text: "Bargain hunters circle below, hunting smaller prey." },
  { id: "e18", icon: "🏙️", name: "SCBD Skybridge", text: "Glass bridges hum between towers that never sleep." },
  { id: "e19", icon: "🚦", name: "Traffic Oracle", text: "Every light on the avenue turns green for exactly one card." },
  { id: "e20", icon: "🎤", name: "Karaoke Truce", text: "A rooftop karaoke machine declares both sides winners. Briefly." },
  { id: "e21", icon: "🛵", name: "Ojek Convoy", text: "Green jackets stream under the flyover like a second river." },
  { id: "e22", icon: "🌆", name: "Golden Hour", text: "The whole skyline turns the colour of a banked pot." },
  { id: "e23", icon: "🦇", name: "Fruit Bats", text: "A squadron of bats crosses the moon over Ragunan." },
  { id: "e24", icon: "📦", name: "Courier Drone", text: "A drone drops a parcel on the table. Nobody ordered courage." },
  { id: "e25", icon: "🎆", name: "New Year Rehearsal", text: "Someone tests fireworks over Ancol. The boss flinches." },
  { id: "e26", icon: "🍧", name: "Es Campur Stand", text: "Shaved ice, syrup, neon. The hunter's second wind." },
  { id: "e27", icon: "🚁", name: "News Chopper", text: "A camera circles the rooftop. Smile for the warrant." },
  { id: "e28", icon: "🌌", name: "Clear Sky", text: "For one minute Jakarta shows its stars. The table goes quiet." },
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
